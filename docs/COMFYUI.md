# ComfyUI Studio

Two designs support a workflow from proposal to verification. The [node catalog](WORKFLOW-NODE-CATALOG.md) describes how to validate V1 and V3 inputs, including MultiType sockets. The [event evidence guide](WORKFLOW-EVENT-EVIDENCE.md) explains how to correlate an authorized take with progress, terminal observations and an independently verified output.

The native HTTP/WebSocket adapter is the primary creative control path. An embedded ComfyUI page can make API calls independently of its native JavaScript bridge. Give the page a restricted presentation surface. Only the [kernel's execution broker](NEXUS-SECURITY-KERNEL.md) issues authorized upstream operations. Check the installed route and extension inventory before enabling any adapter. [Official ComfyUI server routes](https://docs.comfy.org/development/comfyui-server/comms_routes)

| Upstream operation | Proposed broker policy |
|---|---|
| `GET /object_info`, `GET /system_stats` | Read registered metadata and expose only the fields needed by the view. |
| `GET /queue`, `GET /history` | Scope status and history to authorized jobs before display. The corresponding POST operations change state and need their own registrations. |
| `POST /prompt` | Validate the graph, model and node identities. Obtain exact approval and resource admission, journal intent, then dispatch once. Associate the returned job ID with the operation. |
| `POST /upload/image`, `POST /upload/mask` | Validate the approved input's type, size, destination and collision policy. A drag into the page alone grants no permission. |
| `POST /interrupt`, `POST /queue` | Require an authorized target and a separate decision. Decline an operation if its effect cannot be confined to that target. |
| `/ws` | The broker owns the upstream connection and relays approved progress fields for the selected job. A bidirectional socket is outside the page's read-only interface. |

Reject unknown method/route pairs and extension routes by default. An intercepted page request can produce a typed proposal for native review. Approval causes a fresh broker request. Preserve the seed, graph, model identity and artifact digest with the result. MiniMax H3 Turbo remains a candidate pending availability and rights checks.
