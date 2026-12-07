import type { NaiModelId } from "../engine/types";
import {
  applyTagSuggestionToValue,
  extractTagSegmentAtCursor,
  fetchNaiTagSuggestions,
  isTagQueryEligible,
  type NaiTagSuggestion,
} from "../services/naiApiClient";

export type TagEditableElement = HTMLInputElement | HTMLTextAreaElement;

export interface NaiTagAutocompleteOptions {
  getToken: () => string;
  getModel: () => NaiModelId;
}

/**
 * Floating NovelAI Tag Autocomplete controller shared across all tag inputs/textareas.
 * Uses a single fixed-position popover attached to `document.body` so suggestions are never
 * clipped by scroll containers, accordion cards, or the bottom prompt drawer.
 */
export class NaiTagAutocompleteController {
  private readonly opts: NaiTagAutocompleteOptions;
  private readonly popover: HTMLDivElement;
  private readonly titleEl: HTMLSpanElement;
  private readonly pillsWrap: HTMLDivElement;

  private activeEl: TagEditableElement | null = null;
  private suggestions: NaiTagSuggestion[] = [];
  private activeIdx = 0;
  private dismissed = false;
  private debounceTimer: number | null = null;
  private abortCtrl: AbortController | null = null;
  private lastQueryKey = "";
  private suppressLineBreakUntil = 0;
  private readonly attached = new WeakSet<TagEditableElement>();

  constructor(opts: NaiTagAutocompleteOptions) {
    this.opts = opts;

    this.popover = document.createElement("div");
    this.popover.className = "nai-tag-suggest-popover";
    this.popover.setAttribute("role", "listbox");
    this.popover.style.display = "none";

    const head = document.createElement("div");
    head.className = "nai-tag-suggest-head";

    this.titleEl = document.createElement("span");
    this.titleEl.className = "nai-tag-suggest-title";
    this.titleEl.textContent = "✨ Tag 建议 (Tab / Enter 采纳 · Esc 关闭)";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "nai-tag-suggest-close";
    closeBtn.textContent = "×";
    closeBtn.title = "关闭提示词建议 (Esc)";
    closeBtn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      this.dismiss();
    });

    head.append(this.titleEl, closeBtn);

    this.pillsWrap = document.createElement("div");
    this.pillsWrap.className = "nai-tag-suggest-pills";

    this.popover.append(head, this.pillsWrap);
    document.body.appendChild(this.popover);

    const repositionIfOpen = () => {
      if (this.activeEl && this.popover.style.display !== "none") {
        this.positionPopover(this.activeEl);
      }
    };
    window.addEventListener("resize", repositionIfOpen, { passive: true });
    window.addEventListener("scroll", repositionIfOpen, { passive: true, capture: true });
  }

  public attach(el: TagEditableElement): void {
    if (this.attached.has(el)) return;
    this.attached.add(el);
    el.dataset.naiTagSuggest = "1";
    el.setAttribute("autocomplete", "off");

    const scheduleFromEl = (resetDismissed: boolean) => {
      if (resetDismissed) this.dismissed = false;
      this.activeEl = el;
      this.scheduleFetch(el);
    };

    el.addEventListener("focus", () => {
      scheduleFromEl(true);
    });

    el.addEventListener("input", () => {
      scheduleFromEl(true);
    });

    el.addEventListener("click", () => {
      if (document.activeElement === el) {
        scheduleFromEl(false);
      }
    });

    el.addEventListener("keyup", (ev) => {
      const e = ev as KeyboardEvent;
      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === "Escape" ||
        e.key === "Tab" ||
        e.key === "Enter"
      ) {
        return;
      }
      if (document.activeElement === el) {
        scheduleFromEl(false);
      }
    });

    el.addEventListener("blur", () => {
      if (this.activeEl === el) {
        this.hide();
        this.activeEl = null;
      }
    });

    el.addEventListener(
      "beforeinput",
      (ev) => {
        const ie = ev as InputEvent;
        if (
          Date.now() < this.suppressLineBreakUntil &&
          (ie.inputType === "insertLineBreak" || ie.data === "\n")
        ) {
          ie.preventDefault();
          ie.stopPropagation();
        }
      },
      { capture: true }
    );

    el.addEventListener(
      "keydown",
      (ev) => {
        const e = ev as KeyboardEvent;
        if (this.activeEl !== el || this.dismissed || this.suggestions.length === 0) return;

        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          e.stopPropagation();
          this.activeIdx = (this.activeIdx + 1) % this.suggestions.length;
          this.renderPills();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          e.stopPropagation();
          this.activeIdx = (this.activeIdx - 1 + this.suggestions.length) % this.suggestions.length;
          this.renderPills();
        } else if (e.key === "Tab" || (e.key === "Enter" && !e.shiftKey)) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          if (e.key === "Enter") {
            this.suppressLineBreakUntil = Date.now() + 120;
          }
          const picked = this.suggestions[Math.min(this.activeIdx, this.suggestions.length - 1)];
          if (picked) {
            this.applySuggestion(el, picked.tag);
          }
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          this.dismiss();
        }
      },
      { capture: true }
    );
  }

  private scheduleFetch(el: TagEditableElement): void {
    if (this.debounceTimer !== null) {
      window.clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    if (this.abortCtrl) {
      this.abortCtrl.abort();
      this.abortCtrl = null;
    }

    if (this.dismissed) {
      this.hide();
      return;
    }

    const cursor = el.selectionStart ?? el.value.length;
    const seg = extractTagSegmentAtCursor(el.value, cursor);
    const query = seg.query;

    if (!isTagQueryEligible(query)) {
      this.lastQueryKey = "";
      this.hide();
      return;
    }

    const queryKey = `${query.toLowerCase()}|${this.opts.getModel()}`;
    if (queryKey === this.lastQueryKey && this.suggestions.length > 0) {
      this.show(el);
      return;
    }

    this.debounceTimer = window.setTimeout(() => {
      this.debounceTimer = null;
      if (this.activeEl !== el || document.activeElement !== el || this.dismissed) return;

      const ctrl = new AbortController();
      this.abortCtrl = ctrl;
      void fetchNaiTagSuggestions({
        token: this.opts.getToken(),
        query,
        model: this.opts.getModel(),
        signal: ctrl.signal,
      }).then((list) => {
        if (ctrl.signal.aborted || this.activeEl !== el || document.activeElement !== el || this.dismissed) {
          return;
        }
        this.lastQueryKey = queryKey;
        this.suggestions = list.slice(0, 14);
        this.activeIdx = 0;
        if (this.suggestions.length === 0) {
          this.hide();
        } else {
          this.show(el);
        }
      });
    }, 180);
  }

  private applySuggestion(el: TagEditableElement, tag: string): void {
    const cursor = el.selectionStart ?? el.value.length;
    const { nextValue, nextCursor } = applyTagSuggestionToValue(el.value, cursor, tag);
    el.value = nextValue;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    this.lastQueryKey = "";
    this.suggestions = [];
    this.dismissed = false;
    this.hide();
    requestAnimationFrame(() => {
      el.focus();
      try {
        el.setSelectionRange(nextCursor, nextCursor);
      } catch {
        // Ignore non-selectable input types
      }
    });
  }

  private dismiss(): void {
    this.dismissed = true;
    this.hide();
  }

  private hide(): void {
    if (this.debounceTimer !== null) {
      window.clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    if (this.abortCtrl) {
      this.abortCtrl.abort();
      this.abortCtrl = null;
    }
    this.suggestions = [];
    this.popover.style.display = "none";
  }

  private show(el: TagEditableElement): void {
    this.renderPills();
    this.popover.style.visibility = "hidden";
    this.popover.style.display = "flex";
    this.positionPopover(el);
    this.popover.style.visibility = "visible";
    requestAnimationFrame(() => {
      if (this.activeEl === el && this.popover.style.display !== "none") {
        this.positionPopover(el);
      }
    });
  }

  private renderPills(): void {
    this.pillsWrap.innerHTML = "";
    this.suggestions.forEach((s, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `nai-tag-suggest-pill${idx === this.activeIdx ? " active" : ""}`;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", idx === this.activeIdx ? "true" : "false");
      const countText = s.count ? ` · ${s.count.toLocaleString()} posts` : "";
      btn.title = `${s.tag} (${Math.round(s.confidence * 100)}%${countText})`;

      const txt = document.createElement("span");
      txt.textContent = s.tag;

      const dot = document.createElement("span");
      const dotTier = s.confidence >= 0.7 ? "high" : s.confidence >= 0.35 ? "mid" : "low";
      dot.className = `nai-tag-suggest-dot ${dotTier}`;
      dot.style.opacity = String(Math.max(0.25, Math.min(1, 0.25 + 0.75 * s.confidence)));

      btn.append(txt, dot);
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        if (this.activeEl) {
          this.applySuggestion(this.activeEl, s.tag);
        }
      });
      btn.addEventListener("mouseenter", () => {
        if (this.activeIdx !== idx) {
          this.activeIdx = idx;
          this.updateActivePillHighlight();
        }
      });

      this.pillsWrap.appendChild(btn);
    });
  }

  private updateActivePillHighlight(): void {
    const children = this.pillsWrap.children;
    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement;
      const isAct = i === this.activeIdx;
      child.classList.toggle("active", isAct);
      child.setAttribute("aria-selected", isAct ? "true" : "false");
    }
  }

  private positionPopover(el: TagEditableElement): void {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      this.popover.style.display = "none";
      return;
    }

    const margin = 8;
    const gap = 6;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const desiredWidth = Math.min(Math.max(rect.width, 280), Math.min(520, vw - margin * 2));
    this.popover.style.width = `${Math.round(desiredWidth)}px`;
    this.popover.style.maxHeight = `${Math.min(220, Math.max(96, vh - margin * 2))}px`;

    const measuredH = Math.ceil(this.popover.offsetHeight || this.popover.getBoundingClientRect().height || 84);
    const spaceBelow = vh - rect.bottom - margin;
    const spaceAbove = rect.top - margin;
    const openAbove = rect.bottom + measuredH + gap + margin > vh && spaceAbove > spaceBelow;

    const availMaxH = openAbove
      ? Math.max(84, Math.min(220, spaceAbove - gap))
      : Math.max(84, Math.min(220, spaceBelow - gap));
    this.popover.style.maxHeight = `${Math.round(availMaxH)}px`;

    const finalH = Math.min(
      measuredH,
      Math.ceil(this.popover.offsetHeight || availMaxH)
    );
    const rawTop = openAbove ? rect.top - finalH - gap : rect.bottom + gap;
    const top = Math.max(margin, Math.min(vh - finalH - margin, rawTop));
    const left = Math.max(margin, Math.min(rect.left, vw - desiredWidth - margin));

    this.popover.style.top = `${Math.round(top)}px`;
    this.popover.style.left = `${Math.round(left)}px`;
  }
}
