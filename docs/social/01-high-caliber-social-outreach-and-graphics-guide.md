# 🎨 High-Caliber Social Graphics, Viral Copywriting & Conversion Guide

## Overview
This guide details the operations of the **LUMI-GTM Graphics and Design Team**, dedicated to producing high-impact social media assets, viral developer copy, and frictionless conversion campaigns for **GALXAI** (`https://galx.ai`).

---

## 1. The Creative & Design Subagent Team

| Subagent | SOUL Manifest | Primary Domain | Output Deliverables |
|---|---|---|---|
| **`gtm-creative-director`** | `gtm-creative-director.soul.md` | Art Direction & Campaign Strategy | Campaign concepts, visual quality gates, viral hook frameworks. |
| **`gtm-visual-designer`** | `gtm-visual-designer.soul.md` | Graphic & Vector Synthesis | 1200x630 OpenGraph cards, 1600x900 Twitter cards, SVG latency race charts. |
| **`gtm-social-copywriter`** | `gtm-social-copywriter.soul.md` | Viral Copywriting & Storytelling | 5-Part Twitter threads, LinkedIn thought-leadership, Reddit technical teardowns. |

---

## 2. Programmatic Graphic Asset Specifications

All social graphics are synthesized by `BroccoliSocialAssetGenerator` into standalone, high-DPI SVG vectors with embedded HTML5 live preview wrappers in `.data/gtm/social/assets/`:

1. **OpenGraph & LinkedIn Cards (`1200x630`)**:
   - Cyber dark-mode radial gradients (`#1e1b4b` ➔ `#030712`).
   - Neon cyan/indigo accent glow filters (`feGaussianBlur`).
   - Code snippet container highlighting 1-line `.env` drop-in:
     ```bash
     OPENAI_BASE_URL="https://anycast.galx.ai/v1"
     ```
2. **Latency Race Twitter Cards (`1600x900`)**:
   - Side-by-side Time-To-First-Token (TTFT) streaming latency comparison (`13.9ms` vs `418ms`).
   - `-97%` speed improvement callout with direct link to compute grants.
3. **Developer Grant Voucher Cards (`1080x1080`)**:
   - High-contrast gold-gradient pre-funded credit vouchers (`$100`–`$500`).
   - 1-click redemption token with zero credit card requirements.

---

## 3. Omnichannel Campaign Anatomy

Each campaign assembled by `BroccoliViralCampaignCompiler` contains:
- **Twitter/X 5-Part Thread**: Hook ➔ Empirical Latency Proof ➔ Anycast Edge Architecture ➔ 1-Line Drop-In Code ➔ $250 Grant CTA.
- **LinkedIn B2B Post**: Engineering leadership narrative on retail gateway latency penalties and wholesale token economics.
- **Reddit Technical Post (`r/LocalLLaMA`, `r/SideProject`)**: Reproducible curl benchmarks and latency receipts.
- **YouTube Shorts / TikTok Script**: 45-second high-energy screen-recording script.

---

## 4. Verification & Generation Commands

```bash
cd /Users/bozoegg/Desktop/LUMI-GTM

# Run the 115-assertion verification suite (testing all 11 SOULs and social engines)
npx tsx scripts/validate-gtm-board.ts
```
