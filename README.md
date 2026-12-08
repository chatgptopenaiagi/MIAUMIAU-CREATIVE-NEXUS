# MiauMiau Creative Nexus

**This repository contains architectural ideas, experimental designs and simulated source code. It is not production software and does not provide operational AI integrations.**

MCN-000 preserves a design for a Windows workstation where an artist can describe a shot, inspect the proposed workflow, decide how to spend GPU memory and keep a record of what produced each take. Open [the simulation](simulation/index.html) from a downloaded copy in a browser. It works offline with no installation. GitHub's file viewer shows the source.

### Try a five-second shot

1. Choose a shot, a planning agent and a Qwen quantization. Preview the plan.
2. Select **Simulate approved run**. Inspect the resource trace and the receipt in the knowledge panel.
3. Switch to **Memory pressure** and try the same plan. Compare the diagnostic with the previous receipt.
4. Copy or move a virtual file into the project. Undo the operation, then redo it.

All demonstration results are labeled **SIMULATED**. Refreshing the page clears the session. The artwork, agents, file names and resource figures in the demo are fixtures.

[Vision](VISION.md) · [Architecture](ARCHITECTURE.md) · [Instrument definitions](registry/) · [Conceptual source](conceptual-source/) · [Development roadmap](ROADMAP.md) · [Status and historical evidence](STATUS.md) · [Future MCN-001 mission](future-missions/MCN-001.md)
