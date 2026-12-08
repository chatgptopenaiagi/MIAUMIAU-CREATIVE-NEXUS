# Nexus Security Kernel

The Nexus Security Kernel is the proposed application boundary for host-managed effects. A click on **Queue** in the embedded studio, a Qwen reply and an engineering agent's suggestion are all proposals. Each must reach the same decision point before an executor can act.

| Component | Decision it owns |
|---|---|
| Typed instrument registry | Resolve the instrument and registration version. Validate its closed argument schema, declared effects and required resource class. Reject unknown operations. |
| Permission controller | Check caller, project scope, target identity, preconditions and approval. Bind a single-use decision to the exact operation. Set execution timeout and output limits. |
| Resource state machine | Check the current owner and freshness of resource observations. Atomically reserve the heavy slot when required. An approved render still waits for verified release by Qwen. |
| Execution broker | Dispatch a fixed adapter with the scoped grant. Verify its response, bound captured output and record the result through the kernel-owned SQLite writer. |

For a mutation, persist the operation ID and approved intent before dispatch. Include the inverse for reversible file operations. Record failure, completion or uncertain outcome against that same ID. If initial journaling fails, do not dispatch. If the result cannot be recorded after dispatch, reconcile before retrying. The journal writer is an internal part of the kernel. A caller never receives a database connection or a general SQL tool.

## What the boundary covers

The embedded page may receive approved assets, read-only status and scoped progress events. An operation requested by the page is blocked or translated into a new typed proposal. The broker constructs any authorized upstream request itself. A browser handler cannot forward an arbitrary method, body or destination under the broker's identity. This applies to PowerShell, project files and SQLite as well as ComfyUI.

An existing ComfyUI server may also accept independent clients or run custom nodes with its own process privileges. A host-level approval cannot constrain code already running with those privileges. For a future execution-enabled configuration, require exclusive broker access to the upstream execution routes and reviewed, identified node implementations with bounded capabilities. An unknown, changed or insufficiently isolated extension keeps execution disabled. If this contract cannot be established for the existing installation, use the read-only preview and record the live execution gate as blocked.

## Evidence required before enabling execution

Keep three independent records: the catalog snapshot used to validate the graph, the authorization and resource decision that permitted dispatch, and the observations and artifact check that establish the outcome. A matching schema or a reported success cannot fill a missing record. [Catalog validation](WORKFLOW-NODE-CATALOG.md) · [Event correlation](WORKFLOW-EVENT-EVIDENCE.md)

| Controlled test | Required observation |
|---|---|
| Browser script requests a render, upload, cancellation or queue change, including after navigation | An upstream observer independent of the UI sees zero mutations before approval. An approved, supported proposal produces one matching dispatch and receipt. |
| Model output, an agent or a custom route requests an unregistered capability | The registry rejects the intent. The executor spy sees zero calls. A fixture graph containing an unapproved or changed node is rejected before submission. |
| An unauthorized API client attempts a state change inside the protected configuration | The upstream queue, project files and scientific evidence stay unchanged. A reachable unmediated execution path blocks acceptance. |
| The grant is cancelled, reused, expired, or submitted while the opposite engine owns the GPU | No new heavy job starts. The decision record identifies the reason. |
| The journal is unavailable or the broker stops between dispatch and verification | Failure before dispatch leaves the target unchanged. An interrupted outcome is reconciled by operation ID without duplicate execution. |

These are future acceptance cases. MCN-000 has only the concept and offline simulation. [Resource transitions](RESOURCE-STATE-MACHINE.md) · [Permission details](PERMISSION-BOUNDARY.md) · [ComfyUI route policy](COMFYUI.md)
