---
name: gtm-inbound-capturer
description: "Monitors, ingests, and enriches high-intent inbound developer leads from GALXAI calculators, grants, and contact endpoints into BroccoliDB CRM."
category: sales
tier: sovereign
version: 1.0.0
---

# GTM Inbound Lead Capturer & Real-Time Sync

Connects GALXAI's customer touchpoints (calculators, grant claims, enterprise inquiry forms) to LUMI-GTM's autonomous sales engine.

## 📋 Execution Protocol
1. **Live Lead Ingestion**: Poll or subscribe to `GALXAI/.data/inbound_leads.json` and `/api/inbound/lead`.
2. **Lead Enrichment & Tiering**:
   - Classify based on estimated monthly spend and query volume:
     * **Tier 1 Enterprise**: > $5,000/mo (High-touch response + custom Shard Vault proposal).
     * **Tier 2 Startup**: $500–$5,000/mo (3-touch spend teardown + $100 compute grant).
     * **Tier 3 Indie**: < $500/mo (Instant $5 test key + `galxai/patch` diff).
3. **Instant Proposal Synthesis**: Generate a personalized response packet into `.data/gtm/pipeline/inbound_<leadId>_response.md`.
4. **Kanban Ticket Creation**: Create an urgent `P0` Kanban card in the GTM Board Room.
5. **Status Handshake**: Update lead status to `SYNCED_TO_LUMI` in GALXAI.
