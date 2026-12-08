# MCN-001A · Minimal native host

**Status: proposed, awaiting separate authorization.** MCN-001A is the first independently verifiable increment of [MCN-001](MCN-001.md). Its deliverable would be a C#/.NET/WPF executable that attaches to the existing ComfyUI installation and demonstrates one bounded instrument call and one reversible file move. WebView2 is the first embedded browser candidate. CEF remains an alternative. No native implementation or runtime acceptance is claimed by this document.

## Acceptance contract

Use the [Nexus Security Kernel](../docs/NEXUS-SECURITY-KERNEL.md) as the common decision point for all six gates. Gate A1 requires observing downstream service effects independently of the embedded page. Gate A3 includes the browser, model, custom-node and unauthorized-client cases in the kernel design.

| Gate | Test and required evidence |
|---|---|
| A1 · Host and existing studio | Launch WPF and display the actual existing ComfyUI page through WebView2 in read-only mode. Verify the workflow view loads and browser-originated queue or mutation requests cause zero dispatches. Disconnect the adapter and verify native inspection remains available. Record runtime versions. A metadata preview alone leaves real-page acceptance blocked. |
| A2 · Typed PowerShell | Load a reviewed registration and pass a project fixture to the fixed hash instrument. Compare the digest with an independent expected value. Reject an unknown parameter, bound a timeout and distinguish failure from successful verification. |
| A3 · Mandatory permission boundary | Run cancellation, out-of-project path, tampered arguments and expired/reused grant cases. A spy adapter must see zero dispatches. Exactly one dispatch is permitted for a valid approved action. |
| A4 · Resource measurement and exclusion | Observe timestamped CPU, RAM and GPU samples or explicit unavailable states. Exercise both directions between reasoning and rendering with fixture workers. Check the saved context survives restart, release evidence precedes the opposite dispatch, and a failed checkpoint, stale sample or delayed release allows zero new dispatches. Race concurrent requests and assert at most one heavy owner. Keep real heavy dispatch disabled until both actual admission paths can be controlled. |
| A5 · Receipts and reversible journal | Execute the disposable-file cases in the journal design. Reopen SQLite after each injected interruption. Verify receipt identity, final bytes, conflict outcomes, undo/redo and idempotent reconciliation. |
| A6 · Clean shutdown | Close during idle, reservation and a running host-owned instrument. Verify admission closes, each operation has a terminal or recoverable record, handles and host-owned workers are released, and the pre-existing ComfyUI service stays under its original owner. |

Automate the six gates where their dependencies permit. Use deterministic adapters and disposable fixtures for denial, races and crash cases. Separately record workstation observations for the native window, real read-only studio attachment, fixed PowerShell command and resource sources. Mark a gate blocked when required evidence is unavailable. A simulated worker proves the controller trace only.

**Exit record.** Preserve the tested revision, environment, command or test ID, expected and observed output, failure/skip counts, artifact hashes and remaining limits. Review the gates before separately authorizing the next [roadmap increment](../ROADMAP.md).

[Project layout and registration schema](../docs/MINIMAL-NATIVE-HOST.md) · [Resource state machine](../docs/RESOURCE-STATE-MACHINE.md) · [Permission boundary](../docs/PERMISSION-BOUNDARY.md) · [Reversible operations](../docs/REVERSIBLE-OPERATIONS.md)
