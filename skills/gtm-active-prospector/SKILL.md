---
name: gtm-active-prospector
description: "Autonomous multi-channel lead hunter scraping GitHub AI repos, Show HN launches, Product Hunt products, and developer forums to extract stack fingerprints and model token burn."
category: sales
tier: sovereign
version: 1.0.0
---

# GTM Active Multi-Channel Prospector

Autonomous lead intelligence engine that searches across GitHub, Hacker News, Product Hunt, and AI communities to discover high-spend development teams.

## 📋 Execution Protocol
1. **Multi-Source Scraping**:
   - **GitHub**: Discover public repositories with `openai`, `@ai-sdk/openai`, `langchain`, `crewai`.
   - **Hacker News**: Ingest new "Show HN" and "Launch HN" submissions tagged with AI/LLM.
   - **Product Hunt**: Monitor top daily AI launches and extract founder handles.
2. **Stack Fingerprinting**: Identify exact SDKs, model calls (`gpt-4o`, `gpt-5.6-sol`, `claude-3-5-sonnet`), and estimation of token concurrency.
3. **Lead Tier Qualification**:
   - **Tier 1 (Enterprise)**: Monthly spend > $5,000/mo (Immediate high-touch outreach).
   - **Tier 2 (Growth Startup)**: Monthly spend $500–$5,000/mo (Multi-touch automated cadence).
   - **Tier 3 (Indie Dev)**: Monthly spend < $500/mo (Self-serve $5 trial + PR patch).
4. **CRM Ingestion**: Register newly qualified leads directly into the BroccoliDB Sales Pipeline.
