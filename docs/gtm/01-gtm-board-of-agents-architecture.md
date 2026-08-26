# 🌌 GTM Board of Agents Architecture Guide

## Overview
The **LUMI-GTM** Board of Agents functions as the autonomous commercial engine for **GALXAI** (`https://galx.ai`), driving multi-touch inbound capture, autonomous multi-channel outbound prospecting, 5-part Enterprise Deal Room synthesis, and automated sales closing.

---

## 1. The 8 GTM Agent SOULs

| Agent Name | SOUL File | Core Mandate |
|---|---|---|
| **`gtm-orchestrator`** | `gtm-orchestrator.soul.md` | Master GTM Governor, sprint tick controller, DAG scheduler. |
| **`gtm-content-architect`** | `gtm-content-architect.soul.md` | Technical SEO, comparison pages (`/compare/[competitor]`), developer docs. |
| **`gtm-aeo-geo-specialist`** | `gtm-aeo-geo-specialist.soul.md` | Answer Engine Optimization (Perplexity/ChatGPT ranking) & Schema.org. |
| **`gtm-migration-engineer`** | `gtm-migration-engineer.soul.md` | 1-click SDK migration patches, proxy diff synthesis (`/migrate/[slug]`). |
| **`gtm-market-scout`** | `gtm-market-scout.soul.md` | Multi-channel lead scraping (GitHub, Hacker News, ProductHunt, Twitter). |
| **`gtm-devrel-sentinel`** | `gtm-devrel-sentinel.soul.md` | Hackathons, bounties, $2,500 compute grants, developer community. |
| **`gtm-deal-closer`** | `gtm-deal-closer.soul.md` | Custom Shard Vault agreements, executive break-glass offers, CFO board memos. |
| **`gtm-indie-outreach-sentinel`** | `gtm-indie-outreach-sentinel.soul.md` | Autonomous indie hacker prospecting, viral badges, 14-day anti-ban drips. |

---

## 2. Inbound & Outbound Dataflow

```
   ┌──────────────────────────────────────────────────────────┐
   │                GALXAI Inbound Touchpoints                │
   │  - FloatingConversionDock (Global 1-click inline claim)   │
   │  - /calculator (Token spend audit + $100 test grant)     │
   │  - /grants ($2,500 match & scale developer applications)  │
   │  - /migrate (Automated code diffs & proxy migration)     │
   │  - /pricing (Executive PDF invoice audit tool)           │
   │  - DoctorEngine (DNS Anycast & TTFT diagnostic probe)    │
   └────────────────────────────┬─────────────────────────────┘
                                │
                                ▼ POST /webhook/galxai (Sub-5ms Event Bridge)
   ┌──────────────────────────────────────────────────────────┐
   │               LUMI-GTM Orchestrator Substrate            │
   │  - Ingests & scores lead intent (0-100 LAS score)        │
   │  - Provisions persistent API grant key in RealKeyVault   │
   │  - Synthesizes 5-Part Enterprise Deal Room Artifacts:    │
   │     1. 01-executive-spend-teardown.md                    │
   │     2. 02-drop-in-migration-patch.diff                   │
   │     3. 03-enterprise-vpc-shard-agreement.md              │
   │     4. 04-sales-cadence-schedule.json                    │
   │     5. 05-executive-board-memo-cfo-teardown.md           │
   │  - Stages DKIM-signed RFC-2822 .eml message into Outbox  │
   │  - Models ARR in BroccoliDB Pipeline CRM (>$13.98M/yr)   │
   └──────────────────────────────────────────────────────────┘
```

---

## 3. Operational Execution Commands

```bash
cd /Users/bozoegg/Desktop/LUMI-GTM

# Sync live multi-touch inbound leads
npx tsx scripts/run-galxai-gtm-board.ts --sync-inbound

# View BroccoliDB Sales Pipeline CRM
npx tsx scripts/run-galxai-gtm-board.ts --pipeline

# Open ASCII GTM Board Room TUI Dashboard
npx tsx scripts/run-galxai-gtm-board.ts --tui

# Run full 107-assertion verification suite
npx tsx scripts/validate-gtm-board.ts
```
