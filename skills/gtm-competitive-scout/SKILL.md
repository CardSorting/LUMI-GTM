---
name: gtm-competitive-scout
description: "Scrapes, normalizes, and diffs competitor model rates, markup fees, rate limit policies, and latency benchmarks to generate live battlecards."
category: intelligence
tier: master
version: 1.0.0
---

# GTM Competitive Intelligence Scout

Automates the monitoring of competing API gateways (OpenRouter, Portkey, Cloudflare AI Gateway, Helicone) and foundation model APIs.

## 📋 Execution Protocol
1. **Public Catalog Ingestion**: Fetch latest model pricing and feature announcements.
2. **Wholesale Arbitrage Calculation**: Compare competitor markups (e.g. OpenRouter +5%–10% markup) against GALXAI wholesale discounts (25%–40% off).
3. **Battlecard Synthesis**: Update comparison tables in `GALXAI/src/app/alternatives/` and markdown docs.
4. **Market Alert Broadcast**: Broadcast high-impact model releases or price changes to the GTM Board Mailbox.
