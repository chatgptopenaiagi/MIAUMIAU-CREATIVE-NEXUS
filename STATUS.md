# Concept status and source provenance

| Evidence class | Record |
|---|---|
| Verified observation | Read-only inspection found a PowerShell launcher named `Launch-ComfyUI-AI-LAB.ps1` (SHA-256 `d27cd9cb5bfb281a5f167dcd5ade6c77a5b8f1001ee5899264c458bf232451db`) and `run_nvidia_gpu.bat` (`ae0921fdc0932bb79ad80416cbc1c88dd09e745ef234896ed4e02eb23f7d0dcd`). The batch text contains the standalone-build flag. |
| Historical, execution unverified | The supplied design describes CPU calibration and GPU launching. Neither launcher was run during MCN-000. The original scripts are outside this repository. |
| Proposed | The curated architectural notes are derived from the supplied Creative Nexus vision. Command names in the [registry](registry/powershell-commands.json) are design candidates. |
| Simulated | The offline page uses fixed illustrative memory budgets, fictional files and deterministic workflow receipts. There are no measured generation results. |
| Future requirement | Verify versions, licenses, hardware, agent interfaces, model files and recovery paths during an independently authorized MCN-001. |
