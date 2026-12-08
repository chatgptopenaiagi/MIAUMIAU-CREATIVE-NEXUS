# PowerShell instrument design

Each command needs typed parameters, a purpose, permission, timeout, exit status, expected evidence and recovery handling. Candidate instruments include hardware discovery, file hashes, process and port diagnostics, project-local transfers and reports. The [registry](../registry/powershell-commands.json) records example contracts. See [historical provenance](../STATUS.md) for what was actually observed.

File explorer operations should support cut/copy/paste/rename, Ctrl+X/C/V, undo and redo with Ctrl+Z/Y. Reject collisions. Journal both paths and their content identities before reversing a move. Repairs follow diagnosis → proposal → authorization → verification.
