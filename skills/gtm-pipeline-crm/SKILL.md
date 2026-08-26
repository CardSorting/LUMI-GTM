---
name: gtm-pipeline-crm
description: "BroccoliDB autonomous sales CRM engine managing lead progression, pipeline ARR forecasting, follow-up scheduling, and conversion velocity."
category: sales
tier: sovereign
version: 1.0.0
---

# GTM Autonomous Pipeline CRM

Manages the end-to-end sales lifecycle in BroccoliDB, tracking leads through deterministic pipeline stages with automated follow-up schedules.

## 📋 Pipeline Stages
1. `SCOUTED`: Newly discovered repository/startup from GitHub, HN, or Product Hunt.
2. `FINGERPRINTED`: Stack analyzed (models, SDKs, estimated token volume).
3. `MODELED`: Deterministic ROI savings calculated and teardown synthesized.
4. `OUTREACH_STAGED`: 3-touch sequence generated and signed in `.data/gtm/pipeline/`.
5. `DISPATCHED`: Outreach approved and sent.
6. `ENGAGED`: Prospect replied or claimed trial compute grant.
7. `POC_ACTIVE`: Staging environment connected via Shard Vault / `galxai/patch`.
8. `CLOSED_WON`: Production traffic routed and recurring billing active.

## 🛠️ Exported Capabilities
- `ingestLead(leadData)`: Adds a new lead to the CRM.
- `updateLeadStage(leadId, nextStage)`: Transitions lead and triggers stage actions.
- `computePipelineMetrics()`: Returns Total Modeled ARR, Stage Breakdown, and Win Probability.
