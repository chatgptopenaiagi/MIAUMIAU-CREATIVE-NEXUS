# Minimal native host

**MCN-001A design.** An artist should be able to open a project, inspect an existing local ComfyUI installation, hash a sample input and undo one project-local move. Each operation should have an inspectable outcome after the window closes and reopens. These are future acceptance targets.

## Proposed Windows layout

| Proposed directory | Responsibility |
|---|---|
| `src/Nexus.Desktop/` | C#/.NET WPF executable, project selector, studio preview, resource panel, native approval dialog and receipt viewer. |
| `src/Nexus.Core/` | Typed requests, permission decisions, operation identity, resource admission and cancellation. Every execution adapter enters here. |
| `src/Nexus.Browser/` | WebView2 host for the initial milestone. CEF/CefSharp remains an alternative if a measured compatibility or distribution issue warrants it. |
| `src/Nexus.ComfyUI/` | Attach to the selected existing loopback installation, inspect capabilities and report unreachable or incompatible states. |
| `src/Nexus.Instruments/` | Versioned instrument catalog, fixed PowerShell bindings, validated results and bounded execution. |
| `src/Nexus.Storage/` | Project-local SQLite receipts, file journal, transactions and restart reconciliation. |
| `tests/Nexus.Acceptance/` | Disposable project fixtures, fake clocks, simulated workers and failure injection. Record workstation checks separately. |

The first host should display the existing ComfyUI page in WebView2 while the native controller retains authority over actions. Verify the page can load its assets and display a workflow while queue, upload and mutation requests remain blocked at the service boundary for that view. Exercise HTTP and WebSocket paths. If isolation is unavailable, show the typed read-only preview and record real-page acceptance as blocked. Rendering a preview alone cannot pass that gate.

Use the native ComfyUI HTTP/WebSocket adapter for any future authorized workflow submission and monitoring. Consider a CefSharp JavaScript proposal channel only for a documented GUI-only need. The [browser assessment](CHROMIUM.md) describes the deployment trade-off, asynchronous binding and request handlers.

On startup, discover the configured endpoint and compatible local runtimes. If ComfyUI or WebView2 is unavailable, show the missing capability and keep native project inspection available. Attaching gives the host no ownership of an existing service. On close, cancel host-owned work, persist its terminal state and leave the attached service under its original owner.

## Instrument registration schema

Each reviewed registration supplies an immutable ID and version, fixed adapter and command, named typed parameters, scope, approval policy, resource class, limits, typed outputs, success predicate and recovery behavior. The following JSON is a design example.

```json
{
  "id": "project.file.sha256",
  "version": 1,
  "adapter": "powershell.fixed",
  "command": "Microsoft.PowerShell.Utility\\Get-FileHash",
  "parameters": {
    "file": { "type": "existingProjectFile", "bindTo": "LiteralPath", "required": true }
  },
  "fixedArguments": { "Algorithm": "SHA256" },
  "scope": "activeProject.read",
  "approval": "projectReadGrant",
  "resourceClass": "light",
  "timeoutMs": 5000,
  "maxOutputBytes": 1024,
  "result": { "sha256": "hex64" },
  "success": "completedAndValidDigest",
  "recovery": "recordFailureWithoutRetry"
}
```

The proposed loader rejects duplicate IDs at the same version, unsupported fields, unknown adapters and script bodies. The adapter binds an already validated path as a literal argument and returns a typed digest. A known fixture digest provides an independent acceptance oracle. The [existing concept catalog](../registry/powershell-commands.json) remains illustrative.

[Permission contract](PERMISSION-BOUNDARY.md) · [Resource transitions](RESOURCE-STATE-MACHINE.md) · [Journal](REVERSIBLE-OPERATIONS.md) · [Mission gates](../future-missions/MCN-001A.md)
