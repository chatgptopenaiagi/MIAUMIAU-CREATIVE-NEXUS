# Who decides, who checks

1. **The artist** describes the take and selects a project. No execution permission follows from a prompt.
2. **MiauMiau and a planner** propose a graph. Local Qwen is the candidate for offline reasoning. Codex is the proposed engineering adapter. Optional reviewers may disagree.
3. **A validator** checks typed inputs, model identities, supported nodes, destinations and resource estimates. A model's confidence cannot satisfy a missing check.
4. **The operator** approves a specific operation. A changed graph, destination, model or paid request needs a new decision.
5. **A bounded instrument** could later perform the approved operation. A separate verifier would inspect the result and append a receipt or contradiction.

In the simulation, a selector stands in for each agent and a fixed fixture stands in for execution. The operator can observe the difference between planning, approval, a completed take and a deferred take. A later real adapter must earn its own tests and permissions. [Registry](../registry/inherited-capabilities.json)
