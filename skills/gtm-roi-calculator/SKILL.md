---
name: gtm-roi-calculator
description: "Deterministic token savings and spend arbitrage calculator modeling monthly dollar savings across retail OpenAI vs GALXAI wholesale + prompt caching rebate."
category: growth
tier: sovereign
version: 1.0.0
---

# GTM ROI & Spend Arbitrage Calculator

Deterministic token economics calculator that models developer spend reduction when migrating from retail OpenAI/Anthropic to GALXAI wholesale pricing.

## 📋 Mathematical Formula & Parameters
- **Retail Spend ($/mo)**:
  $$\text{Spend}_{\text{retail}} = (\text{InputTokens} \times P_{\text{in,retail}}) + (\text{OutputTokens} \times P_{\text{out,retail}})$$
- **GALXAI Wholesale Spend ($/mo)**:
  $$\text{Spend}_{\text{galx}} = (\text{UncachedIn} \times P_{\text{in,wholesale}}) + (\text{CachedIn} \times P_{\text{in,wholesale}} \times 0.25) + (\text{OutputTokens} \times P_{\text{out,wholesale}})$$
- **Net Savings ($/mo)**:
  $$\Delta_{\text{savings}} = \text{Spend}_{\text{retail}} - \text{Spend}_{\text{galx}}$$
- **Percentage Discount**:
  $$\%_{\text{discount}} = \left(\frac{\Delta_{\text{savings}}}{\text{Spend}_{\text{retail}}}\right) \times 100$$

## 🛠️ Exported Capabilities
1. `calculateTokenSavings(params)`: Returns exact dollar savings, breakdown tables, and ROI percentage.
2. `generateCostComparisonTable(modelId)`: Produces a GitHub-flavored markdown table comparing retail vs. GALXAI wholesale rates.
3. `generateSpendAuditReport(monthlyBudget, modelDistribution)`: Generates a complete 1-page markdown Executive Spend Audit for prospective developer teams.
