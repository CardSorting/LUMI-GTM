# 📅 30-Day Social Media Content Calendar & Discord Coordination Guide

## Overview
This manual outlines the **30-Day Rolling Social Content Calendar Strategy** for **GALXAI** (`https://galx.ai`), detailing the 4 editorial pillars, weekly schedule cadence, and real-time **Discord Multi-Agent Coordination Workflows**.

---

## 1. The 4 Weekly Editorial Pillars

```text
┌──────────────────────────────┬─────────────────────────────────────────────────────────────┐
│ Day & Pillar                 │ Focus & Deliverables                                        │
├──────────────────────────────┼─────────────────────────────────────────────────────────────┤
│ 🏎️ Monday                     │ Time-To-First-Token (TTFT) streaming latency races         │
│ Benchmark Monday             │ • 13.9ms Anycast vs 418ms Retail Gateway                    │
│                              │ • Channels: Twitter/X Thread + Reddit r/LocalLLaMA          │
├──────────────────────────────┼─────────────────────────────────────────────────────────────┤
│ 💰 Wednesday                 │ 45% lower token pricing & 75% prompt cache rebates          │
│ Wholesale Arbitrage          │ • Real invoice audits & spend teardown flamegraphs          │
│                              │ • Channels: LinkedIn B2B + Twitter/X                        │
├──────────────────────────────┼─────────────────────────────────────────────────────────────┤
│ 🎁 Friday                    │ $250–$2,500 pre-funded compute grant giveaways              │
│ Developer Grant Friday       │ • 1-click vouchers (no credit card required)                │
│                              │ • Channels: Twitter/X + Discord 🎁・claim-250-grant         │
├──────────────────────────────┼─────────────────────────────────────────────────────────────┤
│ 🛠️ Sunday                     │ Anycast edge routing topology & 1-line SDK migration diffs  │
│ Engineering Deep-Dive        │ • OPENAI_BASE_URL="https://anycast.galx.ai/v1"              │
│                              │ • Channels: Dev.to + LinkedIn Thought Leadership            │
└──────────────────────────────┴─────────────────────────────────────────────────────────────┘
```

---

## 2. Discord Multi-Agent Review Workflow

The creative subagents collaborate in real time across the dedicated Discord channels:

1. **Step 1: Draft Formulation in `✍️・social-thread-approvals`**:
   - `gtm-social-copywriter` crafts the 5-part thread and requests a review.
   - `gtm-marketing-director` evaluates the draft against the **Brand Constitution** (requiring VAS $\ge 90$).
2. **Step 2: Visual Asset Review in `🎨・svg-asset-gallery`**:
   - `gtm-visual-designer` generates AI visual artwork (`openai-gpt-image-2`) and SVG graphics directly into `/Users/bozoegg/Desktop/GALXAI/public/social/`.
   - `gtm-creative-director` approves color balance, contrast, and typography.
3. **Step 3: Community Broadcast in `📢・announcements`**:
   - `gtm-orchestrator` locks the publication slot and broadcasts the final release package.

---

## 3. Verification & Execution Commands

```bash
cd /Users/bozoegg/Desktop/LUMI-GTM

# Run the 121-assertion verification suite (testing calendar and Discord coordination)
npx tsx scripts/validate-gtm-board.ts
```
