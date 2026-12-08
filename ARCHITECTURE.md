# Proposed application architecture

| Component | Responsibility and boundary |
|---|---|
| Windows desktop | C#/.NET and WPF host the project dashboard. [MCN-001A](future-missions/MCN-001A.md) evaluates WebView2 first for the embedded studio. CEF/CefSharp remains an alternative. The planned executable is `MiauMiau-Creative-Nexus.exe`. |
| Creative runtime | A ComfyUI adapter discovers nodes and models, validates a graph, submits an approved job and follows progress. A controlled browser action is a secondary interface. |
| Intelligence | Local Qwen via llama.cpp proposes actions. Codex handles engineering. Claude Code, Gemini CLI and GitHub Copilot CLI are optional reviewers with independent authorization. |
| Instruments | The desktop, native CLI and MCP share typed commands, validation, timeouts and a permission controller. PowerShell receives registered operations with validated arguments. |
| Resources | A scheduler considers CPU, RAM, CUDA and free VRAM. It can propose releasing the planner before rendering or deferring the job. Default to one active large local model. |
| Files and knowledge | An SQLite journal would associate projects, models, actions, receipts, reversals and artifacts. File moves need source identity, a free destination and a verified inverse. |
| Recovery | Separate observations, proposed repairs, approval, execution and post-checks. False diagnoses must be recordable. |

In the simulation a plan captures its inputs. Changing the controls invalidates approval. An approved trial moves through a fixed sequence or stops at a memory check. The virtual file journal and run history live in the page's memory.

[ComfyUI](docs/COMFYUI.md) · [Browser boundary](docs/CHROMIUM.md) · [Agents](docs/AGENT-ORCHESTRATION.md) · [PowerShell](docs/POWERSHELL.md) · [Schema sketch](database/conceptual-schema.sql)
