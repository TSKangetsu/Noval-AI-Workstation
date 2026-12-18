---
name: nai-swarm-workflow
description: >-
  Runbook and architecture contract for launching and operating the persistent
  11-worker NovelAI Studio 2.0 & Local ComfyUI (E:\SDCXX) dual-engine swarm
  across 3 outcome threads (creator, art-creator, physics-reviewer,
  prompt-auditor, after-reviewer, skill-optimizer, frontend-dev, mcp-optimizer,
  server-mantainer, comfy-creator, comfy-tester). Use when starting /swarm for
  this workspace, dispatching NovelAI or ComfyUI pipelines, running live 17890
  or 8188 QA, recovering after server restarts, or deploying to remote 18080.
---

# NovelAI Studio 2.0 & ComfyUI Persistent 11-Worker Swarm Contract

Use this skill whenever launching `/swarm` in this workspace or orchestrating prompt/style creation, physical review, real-compiler auditing, workbench UI/engine integration, live `17890` QA, local ComfyUI (`E:\SDCXX` / `8188`) workflows & conversion testing, and remote deployment.

---

## 1. Standing 11-Worker Roster, 3 Outcome Threads & Lifecycle Invariants

### Hard Lifecycle Guardrails
- **Never `kill` any of the 11 standing workers** — they stay alive (`waiting` costs zero tokens).
- **Never spawn temporary sub-swarms** — do not add extra/one-off workers (including `monitor` or `narrator`), and explicitly instruct every worker in its brief to never call `swarm{action:"add"}`.
- **Fallback ownership** — if a task does not fit any of the 11 standing workers, the Coordinator handles it directly instead of spawning a new worker.
- **Workspace mode** — all 11 workers use `workspace: "inherit"` with strict file-ownership isolation below.
- **Post-Restart Model Recovery** — if a standing worker fails to wake after a server update with `unknown model key MODEL_PLACEHOLDER_*: model not found`, switch it in-place via `swarm{action:"model", name:"<worker>"}` (re-pinning its designated model below, or omitting `model` for `inherit` workers, while preserving conversation history; never `kill` and re-`add`). If the saved `browser` subagent hits `model not found`, invoke a fresh `browser` subagent (`Model: "flash"`) on `http://127.0.0.1:17890/`.

### Standing Roster Table (Grouped by the 3 `plan.json` Outcome Threads)

| Thread | Worker Name | Model | Exclusive Scope / Ownership | Hard Boundaries |
| :--- | :--- | :--- | :--- | :--- |
| **1. NAI Content, Audit, QA & Skills** | `creator` | `gemini-4-carbon-low` | User-facing NAI scene/pose creation, live `17890` test renders, handoff JSON + `walkthrough.md` | Never edits repo code or `SKILL.md`; MCP-only rendering |
| **1. NAI Content, Audit, QA & Skills** | `art-creator` | `gemini-4-carbon-low` | NAI V4.5/V5 art-style crafting (`STYLE_PRESETS`), lighting/counterweight tuning, cold-character & V5 RGBA sprite R&D via `17890` | Never edits repo code or `SKILL.md`; MCP-only rendering |
| **1. NAI Content, Audit, QA & Skills** | `physics-reviewer` | inherit | Visual/physical plausibility review (`read_file` on renders), spatial optimization (`v2_physics.json`), post-audit zero-regression sign-off | Read-only on `web/src/` and `.agents/skills/` |
| **1. NAI Content, Audit, QA & Skills** | `prompt-auditor` | inherit | Real-compiler T5 & UC ceiling audit (`storyEngine.ts` + `verify_engine.ts` across `M6-Tune2` **and** `M2 3-Vibe + Slim-Tender + heavy UC <= 512`), `<=7`-word tag split (`v3_audited.json`) | Read-only on `web/src/`; **never over-trim spatial/POV/style anchors when budget already fits** |
| **1. NAI Content, Audit, QA & Skills** | `after-reviewer` | inherit | Post-integration live render QA on `http://127.0.0.1:17890/api/rpc`, diffing `v1 -> v2 -> v3 -> live get_state` & visual parity vs previews | Read-only on `web/src/`; MCP-only rendering |
| **1. NAI Content, Audit, QA & Skills** | `skill-optimizer` | inherit | Exclusively owns `.agents/skills/*/SKILL.md` (pure craft guides with zero SKU/code leaks; plus user-approved operational runbooks) | Never edits `web/src/` or `NovelAI_Workbench.html` |
| **2. NAI Workbench, MCP & Deploy** | `frontend-dev` | inherit | Owns `web/src/` (UI, engine, data, services except MCP files), `web/scripts/verify_engine.ts`, and root `NovelAI_Workbench.html` sync | **Never self-trims audited prompt JSON**; bounces `verify` overflows to `@coordinator` |
| **2. NAI Workbench, MCP & Deploy** | `mcp-optimizer` | inherit | Owns `web/src/mcp/naiStudioMcpServer.ts`, `web/src/services/mcpBridgeClient.ts`, `.agents/plugins/nai-studio-bridge/` | Coordinates UI/engine changes with `@frontend-dev` and restarts with `@server-mantainer` |
| **2. NAI Workbench, MCP & Deploy** | `server-mantainer` | inherit | Local `0.0.0.0:17890` MCP bridge refresh & health checks; remote atomic release (`tskg@kangetsu.online -p 9097`, port `18080` / HTTPS `9061`) | Never edits `web/src/`; **uploads `NovelAI_Workbench.html` ONLY (never `nai_api_config.json` or tokens)** |
| **3. ComfyUI Creation & Conversion** | `comfy-creator` | `gemini-4-carbon-low` | Native local ComfyUI (`E:\SDCXX` / `127.0.0.1:8188`, `NoobAI-XL` / `Illustrious-XL`) prompt & ControlNet/LoRA/Regional/RGBA workflow authoring (`sdcxx-comfy-bridge`) | Read-only on `web/src/` & `SKILL.md`; 0-Anlas read-only on `17890`; inspects `_agent_preview/*.jpg` |
| **3. ComfyUI Creation & Conversion** | `comfy-tester` | `gemini-4-neon-medium` | Systematic 0-Anlas `17890` RPC extraction -> `E:\SDCXX\nai_adapter.py` & `sd_ctl.py` (`8188`) library conversion & visual parity benchmarking | Read-only on `web/src/` & `SKILL.md` (routes approved skill updates to `@skill-optimizer`); 0-Anlas on `17890` |

### Startup Checklist
1. Load `native_swarm` and `swarm_pane`.
2. Name the swarm: `swarm{action:"title", title:"NovelAI Studio 2.0 & ComfyUI 双引擎常驻基线"}`.
3. Add all 11 workers in parallel (pin `creator`, `art-creator`, and `comfy-creator` to `gemini-4-carbon-low`; pin `comfy-tester` to `gemini-4-neon-medium`; omit `model` for the other 7; include no-`swarm add`, file-ownership, and `17890`/`8188` rules in every brief).
4. Write `<appData>/brain/<conversation-id>/.system_generated/swarm/plan.json` with the **3 outcome threads**:
   - `t-prompt-qa-skills`: `["creator", "art-creator", "physics-reviewer", "prompt-auditor", "after-reviewer", "skill-optimizer"]`
   - `t-workbench-mcp-deploy`: `["frontend-dev", "mcp-optimizer", "server-mantainer"]`
   - `t-comfy-pipeline`: `["comfy-creator", "comfy-tester"]`
5. End the startup reply with the exact `open_board` link on its own line.

---

## 2. Delivery Pipelines & Quality Gates

### Track A — Full 5-Stage Scene / Pose Pack Pipeline (`creator` -> Remote `18080`)
1. **Stage 1 (`physics-reviewer`)**: Inspect all preview JPGs (`read_file`) + handoff JSON; fix spatial/POV/limb/garment physics -> output `v2_physics.json`.
2. **Stage 2 (`prompt-auditor` -> `physics-reviewer`)**: Audit `v2_physics.json` against real `storyEngine.ts` + `verify_engine.ts` overhead across **both** `M6-Tune2` (`maxPos <= 500` Single / `<= 490` Multi, `TRIMMED_PROMPTS_COUNT = 0`) **and** `M2 3-Vibe + Slim-Tender + small breasts + heavy UC` (`maxNeg <= 512`), `0` unweighted `>=8`-word tags, `0` nested `::` or pos/neg collisions, **zero over-trimming** -> `v3_audited.json` -> `@physics-reviewer` zero-regression dual sign-off.
3. **Stage 3 (`frontend-dev` ∥ `skill-optimizer`)**: `frontend-dev` integrates `v3_audited.json` verbatim, runs `verify` -> `build` -> syncs `NovelAI_Workbench.html` (SHA-256), hands off to `@server-mantainer` for local `17890` refresh only; `skill-optimizer` distills pure craft rules into `.agents/skills/<scene>/SKILL.md` (zero SKU IDs/code leaks).
4. **Stage 4 (`server-mantainer` -> Coordinator Browser Reload)**: Restart local `17890`, verify SHA-256 + `/health` + `nai_list_options`, then Coordinator reloads the built-in browser tab (`http://127.0.0.1:17890/`).
5. **Stage 5 (`after-reviewer` -> Remote `18080`)**: Diff `v1 -> v2 -> v3 -> live get_state` and run live `17890` comparison renders; once PASS, dispatch `server-mantainer` to deploy `NovelAI_Workbench.html` to remote `18080` and verify `https://kangetsu.online:9061/` SHA-256.

### Track B — Style Preset Fast-Track (`art-creator` -> Remote `18080`)
- For user-approved pure `STYLE_PRESETS` entries: `art-creator` -> `prompt-auditor` (verify full-catalog token ceilings + non-daylight `sunlight` stripping) -> `frontend-dev` (verbatim) -> `server-mantainer` (local `17890`) -> browser reload -> `after-reviewer` (live style parity render) -> `server-mantainer` (remote `18080`).

### Track C — Workbench UI / UX Feature Gate (`frontend-dev` -> Remote `18080`)
- `frontend-dev` (`verify` + `build` + sync) -> `server-mantainer` (local `17890` refresh) -> Coordinator runs interactive DOM, keyboard, viewport-clamping, and network QA in the built-in `browser` subagent on `http://127.0.0.1:17890/` (restoring clean UI state afterward) -> once PASS, `server-mantainer` deploys to remote `18080`.

### Track D — ComfyUI Creation & NAI-to-Comfy Conversion (`comfy-creator` ⇄ `comfy-tester`)
- Follow `.agents/skills/sdcxx-comfy-bridge/SKILL.md`: extract live compiled NAI prompts via `127.0.0.1:17890/api/rpc` at **0 Anlas** (restoring active scene in `finally`), convert/render on `127.0.0.1:8188` via `E:\SDCXX\nai_adapter.py` & `sd_ctl.py`, and inspect compressed `E:\SDCXX\outputs\_agent_preview\*_preview.jpg` via `read_file`.

---

## 3. Agent-Managed Bridges (`17890` NAI & `8188` ComfyUI) & Remote `18080` Contract

- **MANDATORY `17890` MCP-Only NAI Rendering**: Strictly forbidden to write `.ts`/`.mjs`/`tsx` scripts calling `image.novelai.net` or `naiApiClient.ts` directly. All NAI renders go through `POST http://127.0.0.1:17890/api/rpc` and inspect **only** `outputs/_mcp_live_preview/*.jpg` (`local_preview_path`).
- **`17890` Bridge Health & Local vs. Remote Connection**:
  - Check `GET http://127.0.0.1:17890/health` first and verify `connected_clients > 0`.
  - **Local `17890` vs. Remote `9061` Distinction**: If the browser is opened on remote `https://kangetsu.online:9061/` without manually pointing its bridge to `127.0.0.1:17890`, local `17890` reports `connected_clients: 0`. Always open `http://127.0.0.1:17890/` for local live control (`localStorage` API Token persists on `127.0.0.1:17890`); if `connected_clients: 0`, stop and report to `@coordinator` to revive `http://127.0.0.1:17890/` in the built-in browser.
- **`POST http://127.0.0.1:17890/api/rpc` Request Format & Method Mapping**:
  - JSON body: `{"method": "<method_name>", "params": {...}}`
  - **Browser-dispatched RPC methods**: `get_state`, `update_config`, `set_manual_prompt`, `manage_presets`, `manage_vibes`, `list_files`, `manage_files`, `trigger_generate`, `get_latest_image`.
  - **Server-direct method**: `list_options` (resolved locally by the bridge without forwarding to the browser).
  - **`nai_*` alias compatibility**: Legacy MCP tool names (`nai_get_state`, `nai_update_config`, `nai_set_manual_prompt`, `nai_manage_presets`, `nai_manage_vibes`, `nai_list_files`, `nai_manage_files`, `nai_generate` -> `trigger_generate`, `nai_get_latest_image`, `nai_list_options`) are automatically normalized to the canonical methods above.
  - **Payload & PowerShell Pitfall Guards**:
    - `update_config`: Nest character fields under `params.character_config` and API/canvas/model fields under `params.api_settings` (`/api/rpc` also auto-folds misplaced top-level fields as a fallback).
    - `set_manual_prompt`: **Never pass `unlock: true` together with `positive` / `negative` / `replace_target`**; only send `{"unlock": true}` alone when restoring auto-compilation.
    - PowerShell HTTP calls: Use `@' ... '@` single-quoted here-string + `-ContentType "application/json; charset=utf-8"` and pipe responses through `| ConvertTo-Json -Depth 6` so nested fields (e.g., `result.latest_image.local_preview_path`) are not truncated.
- **Remote `18080` Security & Verification**: Target `ssh tskg@kangetsu.online -p 9097` (`/home/tskg/novelai-workbench/`, port `18080`, public `https://kangetsu.online:9061/`). Upload **only** `NovelAI_Workbench.html` (`server.py` daemon via `server.pid`), verify `http://127.0.0.1:18080/health` (`200`) and strict TLS `https://kangetsu.online:9061/` (`200 OK`, 100% SHA-256 match).
