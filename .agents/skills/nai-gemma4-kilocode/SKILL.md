---
name: nai-gemma4-kilocode
description: >-
  Gemma 4 专用工作流 Skill（适配 Kilo Code / 外部 HTTP Agent）。通过本地
  http://127.0.0.1:17890/api/rpc、D:\Sp\danbooru_fts.py 实词检索与
  outputs/_mcp_live_preview/*.jpg 读图闭环，安全稳定地驱动 NovelAI Studio 2.0
  实时创作与迭代，规避 PowerShell 转义、嵌套参数与 unlock 误用等常见踩坑。
---

# NovelAI Studio 2.0 — Gemma 4 / Kilo Code 创作工作流指南

> **【Gemma 4 专用工作流 Skill】适用于 Kilo Code + Gemma 4（如 31B）直连本工作区。**
> 本文档专为无内置 MCP 工具、通过终端 HTTP (`127.0.0.1:17890/api/rpc`) 操控 NovelAI Studio 2.0 的 Gemma 4 会话设计，提供零踩坑的 PowerShell 5.1 模板与闭环步骤。

---

## 第一步：必读文档 / Step 1: Required Reading

在开始任何创作或修改提示词前，请先阅读以下两份基础文档：
1. `AGENTS.md`：掌握 **Workflow A（感性与内容生成）** 原则、NovelAI V4.5 / V5 **512 T5 Token 上限**，以及 **`w::...::` 权重块严禁嵌套** 的硬物理规则（切勿在 `-2::...::` 内嵌套 `w::tag::`，也勿将 `:3` 等颜文字直接放入 `::` 内）。
2. `.agents/plugins/nai-studio-bridge/skills/nai-live-control/SKILL.md`：查阅完整 `/api/rpc` 方法说明与参数结构。

---

## 第二步：核心禁令与 PowerShell 5.1 请求规范 / Step 2: Core Prohibitions & PS 5.1 Rules

- **严禁绕过 `17890`**：绝对禁止编写脚本直连 `image.novelai.net` 或直接调用 `naiApiClient.ts`。所有状态读写与生图必须经由本地桥接 `http://127.0.0.1:17890/api/rpc`。
- **PowerShell 5.1 语法规范**：
  - 禁止使用 `&&` 或 `||` 拼接命令（改用 `;` 分隔）。
  - 所有 `POST /api/rpc` 请求**必须**使用单引号 here-string `@' ... '@` 包裹 JSON，附加 `-ContentType "application/json; charset=utf-8"`，并在末尾通过 `| ConvertTo-Json -Depth 6` 展开嵌套返回值（防止 PowerShell 折叠 `result.latest_image` 字段）：

```powershell
$body = @'
{"method": "get_state", "params": {}}
'@
Invoke-RestMethod -Uri "http://127.0.0.1:17890/api/rpc" -Method Post -ContentType "application/json; charset=utf-8" -Body $body | ConvertTo-Json -Depth 6
```

---

## 第三步：连接与状态自检 / Step 3: Health & State Self-Check

每次会话开始时，先检查桥接健康度，再读取当前工作台状态：

```powershell
# 1. 检查本地桥接与已连接浏览器数（必须 connected_clients > 0）
Invoke-RestMethod -Uri "http://127.0.0.1:17890/health" | ConvertTo-Json -Depth 4
```

- 若 `connected_clients` 为 `0`：请停止并提示用户在浏览器中打开或刷新 `http://127.0.0.1:17890/`（注意：若浏览器只打开了远程 `https://kangetsu.online:9061/` 而未指向本地桥接，`17890` 的 `connected_clients` 会为 `0`）。
- 确认 `connected_clients > 0` 后，执行 `get_state` 获取当前角色、画风、模式与已编译提示词：

```powershell
$body = @'
{"method": "get_state", "params": {}}
'@
Invoke-RestMethod -Uri "http://127.0.0.1:17890/api/rpc" -Method Post -ContentType "application/json; charset=utf-8" -Body $body | ConvertTo-Json -Depth 6
```

---

## 第四步：Danbooru 实词查询（含 NSFW）/ Step 4: Real Danbooru Tag Lookup

**严禁凭空捏造或直译生造英文标签**。编写角色、服饰、姿势、镜头或 NSFW 词条前，优先通过本地词库检索真实高频 Danbooru 标签：

```powershell
python D:\Sp\danbooru_fts.py "关键词1" "关键词2" --limit 20
```

- 输出的空格分隔标签可直接用于 NovelAI V4.5 / V5 提示词，无需额外下划线转换。

---

## 第五步：改词条与配置（二选一 + 防踩坑）/ Step 5: Edit Prompts & Config

### 5.1 查真实预设键名（切换画风/服装/动作前必做）
切换任何预设前，先用 `list_options` 查询真实 key，切勿猜测或编造 key 名：

```powershell
$body = @'
{"method": "list_options", "params": {"category": "styles"}}
'@
Invoke-RestMethod -Uri "http://127.0.0.1:17890/api/rpc" -Method Post -ContentType "application/json; charset=utf-8" -Body $body | ConvertTo-Json -Depth 6
```

### 5.2 方案 A：保留当前画风/角色，仅改自由动作与剧情（`update_config`）
- **硬规则**：角色与自由动作字段（`free_action_tags`、`free_action_prose`、`char_tag`、`style_preset` 等）**必须嵌套在 `params.character_config` 内**；模型/画布/步数等字段**必须嵌套在 `params.api_settings` 内**。

```powershell
$body = @'
{
  "method": "update_config",
  "params": {
    "action_mode": "free",
    "character_config": {
      "free_action_tags": "sitting on bench, warm sunset, looking at viewer, gentle smile",
      "free_action_prose": "Golden evening light softly illuminates her hair and shoulders."
    }
  }
}
'@
Invoke-RestMethod -Uri "http://127.0.0.1:17890/api/rpc" -Method Post -ContentType "application/json; charset=utf-8" -Body $body | ConvertTo-Json -Depth 6
```

### 5.3 方案 B：完全接管正负向提示词（`set_manual_prompt`）
- **高危防踩坑**：写入 `positive` / `negative` / `replace_target` 时，**严禁同时传 `"unlock": true`**！否则会与手动锁定语义冲突（仅在需要解除手动锁、恢复工作台自动编译时，才单独发送 `{"unlock": true}`）。

```powershell
# 写入自定义正负向（绝不加 unlock: true）
$body = @'
{
  "method": "set_manual_prompt",
  "params": {
    "positive": "1girl, solo, sunset beach, wind blowing hair, soft lighting",
    "negative": "lowres, bad anatomy, bad hands, text, watermark"
  }
}
'@
Invoke-RestMethod -Uri "http://127.0.0.1:17890/api/rpc" -Method Post -ContentType "application/json; charset=utf-8" -Body $body | ConvertTo-Json -Depth 6

# 仅在恢复自动编译时单独解锁：
# {"method": "set_manual_prompt", "params": {"unlock": true}}
```

---

## 第六步：生图与 `.jpg` 读图闭环 / Step 6: Generate & Visual Inspection Loop

- **按需生图**：仅在用户明确要求生成/出图/测试渲染时，才调用 `trigger_generate`（避免无故消耗 Anlas）：

```powershell
$body = @'
{"method": "trigger_generate", "params": {"count": 1, "wait_for_result": true}}
'@
Invoke-RestMethod -Uri "http://127.0.0.1:17890/api/rpc" -Method Post -ContentType "application/json; charset=utf-8" -Body $body | ConvertTo-Json -Depth 6
```

- **读图迭代**：
  1. 从返回 JSON 中提取 `result.latest_image.local_preview_path`（位于 `outputs/_mcp_live_preview/*.jpg` 的轻量预览图）。
  2. 直接使用客户端自带的读图/文件查看工具读取该 `.jpg` 路径，检查构图、光影、手部与角色还原度。
  3. 依据画面反馈微调词条，再次走第五步 -> 第六步闭环，直至满足用户要求。

---

## 第七步：只读边界与 Kilo Code 一键启动模板 / Step 7: Read-Only Boundaries & Starter Prompt

### 只读边界（未获用户明确授权严禁修改）
- `web/src/`
- `NovelAI_Workbench.html`
- `AGENTS.md`
- `.agents/`（含所有 skills 与 plugins）

### Kilo Code 新会话一键启动模板（可直接复制使用）

```text
请先阅读 `AGENTS.md`、`.agents/skills/nai-gemma4-kilocode/SKILL.md` 和 `.agents/plugins/nai-studio-bridge/skills/nai-live-control/SKILL.md`。
然后按以下步骤执行：
1. 用 PowerShell 5.1（`@' ... '@` + `-ContentType "application/json; charset=utf-8"` + `| ConvertTo-Json -Depth 6`）检查 `GET http://127.0.0.1:17890/health` 与 `POST /api/rpc` `get_state`；
2. 如需查真实 Danbooru 标签，使用 `python D:\Sp\danbooru_fts.py "关键词" --limit 20`；
3. 严禁修改 `web/src/`、`NovelAI_Workbench.html`、`AGENTS.md` 或 `.agents/`，严禁绕过 `17890` 直连 `image.novelai.net`；
4. 仅在我要求生图时调用 `trigger_generate`，出图后读取 `result.latest_image.local_preview_path`（`outputs/_mcp_live_preview/*.jpg`）检查画面并汇报。
```
