# Permission boundary

The mandatory permission controller sits between **every caller** and every adapter with side effects. An intent may originate in WPF, an embedded page or a future AI, CLI or MCP client. Only the native controller may issue an execution grant. Previous projects' authorizations confer no rights in Creative Nexus.

| Request | Proposed decision |
|---|---|
| Read a named fixture or sample resource status | A scoped project-read grant may cover a registered read. Record which grant authorized it. |
| Move a file, undo a move, or dispatch a heavy job | Show a native, cancel-default preview of the exact effect and destination. Require a fresh, single-use approval and any required resource lease. |
| Unknown instrument, arbitrary command text, unapproved network destination, elevation, or a request outside the project | Deny before adapter invocation. Record a bounded reason. |

Resolve the instrument ID and version, reject unknown arguments, validate types and resolve resources inside the selected project. Reject reparse traversal and unexpected file identity. Bind the decision to the operation ID, project, registration version, canonical arguments, expected preconditions and expiry. Recheck preconditions and consume the grant once at dispatch under the same controller. A changed destination, changed file identity, timeout, dismissal or replay requires a new decision. An approval authorizes an attempt; it cannot override resource exclusion.

PowerShell uses reviewed fixed commands and named parameter bindings. Browser text and model replies are data. Restrict browser navigation to the intended local surface and disable unneeded native bridges. Expose status and intent messages with a closed schema. Keep direct ComfyUI job submission outside the embedded page in 001A.

**Receipt fields.** Store operation ID, instrument/version, project-relative identities, decision and reason, sanitized result, timestamps, elapsed time and verification outcome. Keep secrets, raw prompts and uncontrolled process output out of the audit record. Test with an adapter spy: cancellation, altered arguments, expired or reused grants and an unknown caller must cause zero side effects. [Instrument contract](MINIMAL-NATIVE-HOST.md)
