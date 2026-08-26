---
name: gtm-sprint-governor
description: "Governs autonomous GTM sprint lifecycles, evaluates Quality Gates, enforces Kanban WIP limits, and computes burnup velocity."
category: operations
tier: sovereign
version: 1.0.0
---

# GTM Sprint Governor & Quality Gate Enforcer

Manages the autonomous lifecycle of GTM sprints, coordinating the 6 board agents, tracking milestone completion DAGs, and writing executive retrospectives.

## 📋 Execution Protocol
1. **Sprint Initialization**: Register the sprint goal and milestone DAG in `GoalSupervisor`.
2. **WIP Limit Enforcement**: Ensure no agent has more than 2 tasks concurrently in `in_progress`.
3. **Quality Gate Auditing**: Before advancing tasks to `done`, verify:
   - TypeScript compilation passes with 0 errors.
   - Linter score is 100/100.
   - Outbound PRs are SHA-256 hashed in `.data/gtm/outbox/`.
4. **Sprint Retrospective**: Synthesize velocity metrics, token spend, and new developer growth at the end of every cycle.
