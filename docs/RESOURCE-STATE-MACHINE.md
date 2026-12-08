# Resource state machine

The reference workstation shares a GPU between a large Qwen model and heavy ComfyUI rendering. The proposed invariant is **at most one heavy owner** across both classes. A resident or loading large model occupies the slot even when its inference queue is empty. Spare VRAM alone cannot admit a second owner.

## Admission and release

| Current state | Event and required evidence | Next state and decision |
|---|---|---|
| Unknown | Startup or restart. Reconcile live process ownership, model residency, render activity and any prior lease. | Idle only on confirmed clearance. A recognized external owner blocks admission. Missing or contradictory evidence keeps the gate closed. |
| Idle | An approved heavy request arrives, telemetry is fresh and the resource policy passes. | Atomically reserve for Qwen or render **before** dispatch. Concurrent losers receive a deferred result. |
| Reserved | The intended worker acknowledges the same operation ID. | Qwen active or render active. A failed or ambiguous start enters draining/reconciliation. |
| Active | A second heavy request arrives, including one for the same class. | Preserve the owner. Defer the new request. No implicit eviction, submission or replay of approval. |
| Active | The owner finishes or an authorized cancellation begins. | Draining. Require evidence that inference/rendering has stopped and the relevant model allocation has been released. |
| Draining | Adapter confirms release and fresh telemetry passes. | Return to idle. An expired timer or lost worker alone returns the host to unknown. |
| Any | Telemetry goes stale, an independent workload appears, or ownership becomes ambiguous. | Close admission. Record the evidence and reconcile before another grant. |
| Any | Window closes. | Stop accepting requests, settle or mark host-owned operations for reconciliation, then close monitors and storage. |

Serialize heavy admission across host windows and cooperating workers using one workstation-scoped arbiter. Use operation IDs to reject stale completions and duplicate grants. A standalone client can bypass a cooperative lock. Keep heavy dispatch disabled on a workstation where the host cannot establish that both submission paths share the arbiter. Project inspection can continue. Future live Qwen integration must satisfy this same contract.

Sample CPU utilization, available RAM, GPU utilization and free/total VRAM with units, source and observation time. Use monotonic time for sample age and deadlines. Version the thresholds, freshness limit and memory margin. Determine production limits from later measurements. Acceptance tests use explicit fixture limits and probe below, at and above each boundary.

**Proof obligation.** Submit Qwen and render requests simultaneously through separate host clients. Exactly one grant may precede dispatch. Delay release, lose telemetry and restart during ownership. In each trace, assert that the sum of active heavy owners never exceeds one and that ambiguous state yields zero new dispatches. [Mission acceptance](../future-missions/MCN-001A.md)
