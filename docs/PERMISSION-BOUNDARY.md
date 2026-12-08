# Permission boundary

A matching node schema establishes structural compatibility. A WebSocket event can report progress. Neither is an execution grant. Only an authorized broker operation may change project or engine state. [Node schema checks](WORKFLOW-NODE-CATALOG.md) · [Event evidence](WORKFLOW-EVENT-EVIDENCE.md)

The [Nexus Security Kernel](NEXUS-SECURITY-KERNEL.md) mediates **every caller** through the registry, permission controller, resource state machine and execution broker. An intent may originate in WPF, the live ComfyUI page or a future AI, CLI or MCP client. Only the controller may issue an execution grant. A loopback connection identifies a destination and confers no authority. Previous projects' authorizations confer no rights in Creative Nexus.

| Request | Proposed decision |
|---|---|
| Read a named fixture or sample resource status | A scoped project-read grant may cover a registered read. Record which grant authorized it. |
| Move a file, undo a move, or dispatch a heavy job | Show a native, cancel-default preview of the exact effect and destination. Require a fresh, single-use approval and any required resource lease. |
| Unknown instrument, arbitrary command text, unapproved network destination, elevation, or a request outside the project | Deny before adapter invocation. Record a bounded reason. |

Resolve the instrument ID and version, reject unknown arguments, validate types and resolve resources inside the selected project. Reject reparse traversal and unexpected file identity. Bind the decision to the operation ID, project, registration version, canonical arguments, expected preconditions and expiry. Recheck preconditions and consume the grant once at dispatch under the same controller. A changed destination, changed file identity, timeout, dismissal or replay requires a new decision. An approval authorizes an attempt; it cannot override resource exclusion.

PowerShell uses reviewed fixed commands and named parameter bindings. Browser text and model replies are data. Restrict browser navigation to the intended local surface and disable unneeded native bridges. Expose status and intent messages with a closed schema. Keep direct ComfyUI job submission outside the embedded page in 001A.

If a later CefSharp surface requires binding, expose only a proposal facade. Validate the calling frame, origin and current navigation using host-observed context. Reject stale or unverifiable callers and discard callbacks on navigation. A proposal carries a registered instrument ID and typed arguments. The controller checks the required resource state, timeout and output limit before it dispatches the adapter. The facade has no PowerShell, filesystem, ComfyUI or journal handles. Page callbacks may report progress but cannot approve an operation.

Browser request handlers may restrict loads and enqueue sanitized observations. Drop raw bodies, headers, query strings and credentials from browser telemetry. Never interpret a response body as a command. Test that a permitted read renders, a request from an unexpected frame is refused and an unapproved state change produces zero executor calls. Record the decision separately from the browser's network status.

**Receipt fields.** Store operation ID, instrument/version, project-relative identities, decision and reason, sanitized result, timestamps, elapsed time and verification outcome. Keep secrets, raw prompts and uncontrolled process output out of the audit record. Test with an adapter spy: cancellation, altered arguments, expired or reused grants and an unknown caller must cause zero side effects. [Instrument contract](MINIMAL-NATIVE-HOST.md)
