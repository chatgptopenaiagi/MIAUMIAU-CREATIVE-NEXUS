# Reversible project operations

Start with one operation that can be verified end to end: move a regular file to a vacant name **on the same volume inside the active project**. Undo is another authorized move. Cross-volume transfers, overwrite, delete and directory moves are outside the first acceptance case.

| Journal stage | Durable action and required observation |
|---|---|
| Prepared | In one SQLite transaction record the unique operation ID, decision reference, project-relative paths, expected file identity and SHA-256, byte length, expected empty destination and inverse. Commit before the filesystem change. |
| Applied | Revalidate scope and identity at execution. Use a same-volume move that fails if the destination exists. Preserve evidence of the outcome. |
| Verified | Check that the source is absent and the destination has the expected identity, length and digest. In one database transaction append the verification receipt and completion event. |
| Reversed | On fresh approval verify the recorded destination still matches and the original source path remains vacant. Issue the inverse under a new ID linked to the original. Redo repeats those checks under another ID. |

Register undo and redo as typed instruments in their own right. Each receives the original operation ID, runs the permission and collision checks, and records its own result. If future missions introduce an irreversible instrument, its registration and native preview must declare that property before explicit human approval. Its receipt must identify it as irreversible and omit any undo action. The first host admits only the scoped reversible move described above.

SQLite and a filesystem move cannot share one atomic commit. Append journal transitions keyed by operation ID. After a crash, inspect both paths before deciding what happened. If the matching original still exists and the destination is absent, mark the move unapplied. If only the matching destination exists, complete the verification receipt. If both exist, neither exists or the evidence differs, record a conflict and leave the files for human review. Reopening the journal twice must produce the same result and no duplicate terminal receipt. A receipt records what was verified, including a failed or ambiguous result.

Acceptance uses disposable fixtures. Check successful move, undo and redo across restarts. Occupy the destination and change the moved file before undo. Interrupt execution after preparation and after the move but before verification. Assert the resulting paths, byte digests, transition sequence and receipt count in every case. [Mission gates](../future-missions/MCN-001A.md)
