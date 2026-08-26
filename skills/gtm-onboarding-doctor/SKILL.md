---
name: gtm-onboarding-doctor
description: "Automates developer onboarding audits, runs npx galxai doctor diagnostic probes, benchmarks time-to-first-token, and flags friction points."
category: diagnostics
tier: sovereign
version: 1.0.0
---

# GTM Onboarding Doctor & DX Guardian

Continuously tests and asserts the developer onboarding experience to maintain sub-30s time-to-first-token and zero installation friction.

## 📋 Execution Protocol
1. **CLI Health Probe**: Execute `npx galxai doctor` simulation to verify environment detection, key resolution, and gateway connectivity.
2. **Time-to-First-Token Benchmark**: Measure streaming round-trip latency against Cloudflare edge PoPs.
3. **SDK Directive Verification**: Ensure `npx galxai skills` generates valid `.cursor/rules/galxai.mdc`, `CLAUDE.md`, and `AGENTS.md`.
4. **Friction Triage**: Automatically create P0/P1 Kanban tickets if any onboarding step exhibits friction or error rates > 0.1%.
