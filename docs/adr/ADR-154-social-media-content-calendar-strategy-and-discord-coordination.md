# ADR-154: Social Media Content Calendar Strategy & Discord Coordination

## Status
**ACCEPTED**

## Context
High-impact social media outreach requires consistent editorial pacing, cross-functional collaboration between copywriters and visual designers, brand voice auditing, and seamless asset hosting. Operating ad-hoc without a structured 30-day content calendar leads to uneven publication frequency and messaging drift.

## Decision
We engineered the **30-Day Rolling Social Content Calendar & Discord Multi-Agent Coordination Engine** (`BroccoliSocialContentCalendarEngine.ts`):
1. **Four Content Pillars**:
   - **Empirical Benchmark Mondays**: Latency races (13.9ms TTFT) and Anycast speed benchmarks.
   - **Wholesale Arbitrage Wednesdays**: 45% token spend recovery and prefix caching teardowns.
   - **Developer Grant Fridays**: Pre-funded $250–$2,500 compute voucher giveaways.
   - **Engineering Deep-Dive Sundays**: Technical architecture and SDK migration diffs.

2. **Discord Channel Coordination**:
   - Drafts are autonomously staged in `✍️・social-thread-approvals` (`chan_social_drafts`).
   - Visual media (AI-generated 4K images and SVGs) are reviewed in `🎨・svg-asset-gallery` (`chan_visual_vault`).
   - Approved campaigns are broadcast to `📢・announcements` (`chan_announcements`).

3. **GALXAI Asset Binding**:
   - All visual assets are stored directly in `/Users/bozoegg/Desktop/GALXAI/public/social/` and `/Users/bozoegg/Desktop/GALXAI/public/ai-generated/` with production URLs (`https://galx.ai/...`).

## Consequences
- **Positive**: Guarantees a steady cadence of 16 high-converting monthly content drops with automated brand voice auditing (VAS $\ge 90$) and Discord review visibility.
- **Negative**: Requires synchronization between LUMI-GTM agents and Discord webhook channels.
