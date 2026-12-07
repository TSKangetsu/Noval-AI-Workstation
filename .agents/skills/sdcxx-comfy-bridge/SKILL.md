---
name: sdcxx-comfy-bridge
description: >-
  Local ComfyUI (NoobAI-XL / Illustrious-XL) generation runbook, CLI/JSON bridge
  (E:\SDCXX\sd_ctl.py & nai_adapter.py), and NovelAI V4.5/V5-to-SDXL conversion
  physics guide. Activate whenever driving local ComfyUI on 127.0.0.1:8188,
  replicating or benchmarking NovelAI Studio 2.0 prompts locally at 0 Anlas,
  configuring V-Pred Zero-SNR / 8GB Tiled VAE / SDCXXAttentionCouple / BiRefNet
  RGBA / IP-Adapter / ControlNet-Union, or troubleshooting SDXL CLIP chunking,
  weight scaling, and posture fidelity.
---

# SDCXX Local ComfyUI (`NoobAI-XL` / `Illustrious-XL`) & NAI Conversion Guide

Use this skill whenever generating images on the local `E:\SDCXX` ComfyUI stack (`127.0.0.1:8188`) or translating NovelAI Studio 2.0 (`V4.5` / `V5`) prompts into local `NoobAI-XL` / `Illustrious-XL` workflows.

---

## 1. `E:\SDCXX` Topology & 8GB Hardware Guardrails

- **Zero C-Drive Leak**: Keep all models, inputs, outputs, temp files, and caches inside `E:\SDCXX\` (`sd_ctl.py` automatically redirects `HF_HOME`, `TORCH_HOME`, `YOLO_CONFIG_DIR`, `TEMP/TMP`, and sets `NO_PROXY=127.0.0.1,localhost`).
- **Core Entrypoints**:
  - `E:\SDCXX\sd_ctl.bat` / `sd_ctl.py` — Headless ComfyUI server manager (`server status|start|stop`, `models`, `generate`) and JSON workflow compiler.
  - `E:\SDCXX\nai_adapter.bat` / `nai_adapter.py` — NovelAI V4/V4.5/V5 multi-box & `17890` RPC-to-`sd_ctl` spec compiler.
  - `E:\SDCXX\outputs\` — Lossless PNGs (with embedded `sd_ctl_spec` & workflow metadata).
  - `E:\SDCXX\outputs\_agent_preview\*_preview.jpg` — Compressed JPEG previews (`<=1024px`, quality 85; RGBA composited onto `#3B4252` slate gray). **Always inspect `_agent_preview/*.jpg` via `read_file` rather than raw multi-MB PNGs.**
- **V-Prediction & 8GB Ampere Protocol (Auto-Detected by `sd_ctl.py`)**:
  - Inspects `.safetensors` header keys (`v_pred` / `ztsnr`) automatically: applies `ModelSamplingDiscrete(sampling="v_prediction", zsnr=True)` + `RescaleCFG(0.70)`, `sampler="euler"`, `scheduler="normal"`, **`CFG = 5.0 ~ 5.2`** (never feed raw NAI V5 `CFG 6.5~7.0` without `RescaleCFG`), and mandatory **`VAEDecodeTiled`** (`tile_size=512`) on 8GB GPUs (~24s/img, ~7.8GB peak VRAM, zero WDDM thrashing).

---

## 2. Zero-Anlas Live Extraction from NovelAI Studio (`17890`)

1. Verify `GET http://127.0.0.1:17890/health` (`connected_clients >= 1`) and `GET http://127.0.0.1:8188/system_stats`.
2. Pull live compiled NovelAI prompts at **0 Anlas** via `POST http://127.0.0.1:17890/api/rpc`:
   - Read current state first (`{"method":"get_state","params":{}}`) and record `active_scene_id`, `checked_position_ids`, and `perspective_mode`.
   - Switch scenes via `update_config` + `get_state` to capture exact compiled `positive` and `scene_negative` strings (**never** call `trigger_generate` on `17890` unless explicitly asked to spend NovelAI Anlas).
   - Restore the workbench's original `active_scene_id` and `perspective_mode` in a `finally` block immediately after extraction.

---

## 3. Six Verified NAI V4.5/V5 → SDXL (`NoobAI-XL`) Conversion Laws

1. **Escape Literal Danbooru Parentheses (`\(...\)`)**:
   - NovelAI writes parentheses unescaped inside `w::...::`. Before passing tags into ComfyUI `CLIPTextEncode`, escape literal tag parentheses (`javelin \(azur lane\)`, `artist:hori \(hori no su\)`, `oil painting \(medium\)`, `watercolor \(medium\)`) so `sd1_clip.py` does not strip `()` and apply accidental `1.1x` emphasis.
2. **Asymmetric Weight Curve & Trace `chibi` Guard**:
   - **Sub-1.0 (`0 < w < 1.0`)**: Preserve exact fractional weights (`round(w, 2)`, e.g., `(artist:mikozin:0.52)`). **Never** apply `(w - 1) * dampen + 1` to sub-1.0 tags—doing so inflates `0.25` to `0.66` and overburns multi-artist stacks.
   - **Trace `chibi <= 0.30`**: Drop NovelAI's `0.25::chibi::` mini-lady blend tag in SDXL CLIP (prevents Nendoroid/SD doll deformation); rely on `short female, petite, round face, slender` instead.
   - **Super-1.0 (`w >= 1.0`)**: Dampen smoothly via `round(min(1.42, 1.0 + (w - 1.0) * 0.52), 2)` (`1.35::tag::` → `(tag:1.18)`, `1.45::tag::` → `(tag:1.23)`).
3. **Positive Counterweight Hygiene (`w < 0`)**:
   - Never pass negative weights into SDXL positive CLIP.
   - Drop gentle positive-space proportion counterweights (`|w| < 0.85`, e.g., `-0.45::wide hips::, -0.45::thick thighs::`) from Positive without promoting them to full `-1.0` Negative suppression.
   - Route strong inline suppressions (`|w| >= 0.85`, e.g., `-0.95::nose bridge, nostrils, thick lips, philtrum::`) into Negative conditioning.
4. **SDXL Chunk-0 (`first_pooled`) Priority Reordering**:
   - ComfyUI SDXL computes the global 1280-dim UNet `pooled` vector **exclusively from Chunk 0 (the first 75 tokens)** (`first_pooled = pooled[0:1]`), and T5 English prose sentences dilute 77-token chunks.
   - Strip trailing English T5 prose sentences and order merged prompts strictly as:
     1. **Quality Prefix**: `masterpiece, best quality, newest, absurdres, highres, very aesthetic`
     2. **Headcount, Character Identity & Outfit State**: `1girl, 1boy, javelin \(azur lane\), <stature>, clothed, <garments>, (skirt lift:1.22), panties aside`
     3. **Camera Angle & Core Posture Geometry** (must sit inside tokens 1–75!)
     4. **Explicit Contact & Stage Fluids**
     5. **Facial Expression & Somatic Cues**
     6. **Artist Pyramid, Lineart/Shading & Environment Lighting**
5. **Multi-Box Routing (`SDCXXAttentionCouple` vs. Chunk-0 Merge)**:
   - Strip NovelAI-only `source#`, `target#`, and `mutual#` prefixes across all boxes.
   - **Spatially Separated Multi-Character (`[Character N (A1..E5)]`, `2girls`, `2boys`, `futanari` duo, `2koma` split)**: Route to `SDCXXAttentionCouple` (`regions` array in `sd_ctl` spec, `region_base_weight: 0.36~0.38`, sub-region `1girl`/`1boy` normalized to `girl`/`boy`, `solo` stripped).
   - **Overlapping 2-Person Postures Without Grid Coords**: Merge into a single Chunk-0-ordered prompt rather than forcing left/right rectangular masks over intertwined limbs.
6. **Optical & Garment Anti-Drift Locks on `NoobAI-XL`**:
   - **Two-Piece Skirt-Lift Discipline**: Replace generic `clothes lift` with `(skirt lift:1.22), panties aside, covered breasts` (+ `topless, bare breasts, nipples` in Negative when no chest contact is intended) so two-piece sailor/school blouses do not lift over the chest.
   - **Anti-Shadow-Silhouette Partner**: Pair `faceless male` with `normal skin male` and add `shadow man, black silhouette, dark grey skin, monochrome male` to Negative UC.
   - **Supine Boundary Orientation Locks**:
     - *Top-Down Folded Press (`P03`)*: Anchor `(pov:1.28), (pov crotch:1.26)` entering from the bottom border and block `man behind head, man at top, male legs, 69, sixty-nine` so the partner never flips behind the heroine's head.
     - *Low-Angle Edge Reclining (`P06`)*: Anchor `reclining on back alone, propped up on both elbows` + bottom-center `pov crotch` and block `man behind her, held from behind, sitting on lap, male chest, male torso` to prevent drifting into a seated rear-lap hold (`P15`).
     - *Two-Hand Conservation (`P02`)*: Assign ankle/calf holding to **either** the heroine's hands **or** `pov hands` (blocking the unused pair in Negative) to prevent 4-hand leg tangles.

---

## 4. Custom Node & CLI Quick Reference

```powershell
# 1. Check server & models
E:\SDCXX\sd_ctl.bat server status
E:\SDCXX\sd_ctl.bat models

# 2. Adapt live 17890 workbench prompt to sd_ctl JSON spec & run
E:\SDCXX\nai_adapter.bat --from-rpc --out "E:\SDCXX\specs\live_adapted.json" --run

# 3. Run a structured spec directly (supports regions, reference, controlnet, transparent_bg, face_detailer)
E:\SDCXX\sd_ctl.bat generate --spec "E:\SDCXX\specs\p01_p07_audit\P01.json"
```

- **IP-Adapter Style/Vibe (`reference`)**: Uses `weight_type="style transfer"` (`weight: 0.35~0.45, end_at: 0.80`) instead of `PreciseStyleTransfer` to avoid V-Pred Zero-SNR mean-luminance shift.
- **True 32-bit RGBA (`transparent_bg: true`)**: Appends `simple background, white background` during sampling, then runs native `BiRefNet` + `SDCXXAlphaCleanRGBA` edge decontamination (`alpha_cutoff=0.03`).
- **ControlNet-Union (`controlnet`)**: Supports `openpose | depth | lineart` (`strength: 0.85~0.95, end_percent: 0.85~0.92`); avoid applying 1-person solo OpenPose skeletons onto 2-person interactive prompts.
