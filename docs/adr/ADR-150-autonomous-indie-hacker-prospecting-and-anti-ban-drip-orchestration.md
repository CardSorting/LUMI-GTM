# ADR-150: Autonomous Indie Hacker Prospecting & Anti-Ban Drip Orchestration

## Status
**ACCEPTED**

## Context
Enterprise deals require lengthy procurement cycles and board decisions. In contrast, indie hackers, micro-SaaS builders, AI bot makers, and solo developers convert instantaneously when offered:
1. Significant compute margin improvements (45% cheaper token rates)
2. Sub-15ms Anycast streaming latency
3. Zero-friction setup (1-line `.env` drop-in)
4. Free no-card-required developer grants ($100–$500).

To capture high-volume adoption, an autonomous subagent dedicated specifically to indie developer prospecting, viral badge distribution, and anti-ban drip cadences was required.

## Decision
We engineered:
1. **`gtm-indie-outreach-sentinel` Autonomous Subagent**:
   - Governed by `souls/gtm-indie-outreach-sentinel.soul.md`.
   - Autopopulates fresh indie maker leads continuously.
   - Manages 14-day anti-ban drip sequences (Day 1 -> Day 3 -> Day 7 -> Day 14).

2. **12 Primary Indie Archetype Hunter (`BroccoliIndieHackerProspector`)**:
   - Targets micro-SaaS builders across PDF extraction, LinkedIn ghostwriters, Discord mod bots, Telegram crypto analysts, Notion summarizers, and MCP tools.
   - Injects 1-line `.env` drop-in: `OPENAI_BASE_URL="https://anycast.galx.ai/v1"`.

3. **Viral Developer Relay & Badge Engine (`BroccoliIndieCommunityRelay`)**:
   - Generates "Powered by GALXAI" badge tokens granting a 10% lifetime discount to builders who embed the badge on their landing pages.
   - Dispatches Twitter/X Build-in-Public DMs and Reddit `r/SideProject` value-add technical breakdowns.

4. **100% CAN-SPAM / GDPR Compliance Integration**:
   - All indie touchpoints are verified through `BroccoliInternationalComplianceEngine` and `BroccoliSpamTrapAndDeliverabilityFirewall` before spooling genuine RFC-2822 `.eml` files.

## Consequences
- **Positive**: Unlocks massive volume and rapid developer signup velocity without procurement friction; creates viral developer referral loops.
- **Negative**: Requires ongoing maintenance of indie developer databases and suppression lists.
