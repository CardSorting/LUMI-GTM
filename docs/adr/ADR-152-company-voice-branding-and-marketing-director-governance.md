# ADR-152: Company Voice, Branding & Marketing Director Governance

## Status
**ACCEPTED**

## Context
As the autonomous GTM board scales across multiple channels (outbound email, direct mail, social media, developer communities, executive deal rooms, PR press packages), maintaining a cohesive, authentic, and fluff-free company voice is essential. Without centralized brand voice governance, automated copy risks drifting into generic marketing buzzwords ("revolutionary", "game-changing", "seamless synergy") that alienate technical buyers and developer audiences.

## Decision
We established a dedicated Marketing Director & Brand Governance architecture in LUMI-GTM:
1. **The Marketing Director SOUL (`gtm-marketing-director.soul.md`)**:
   - Acts as the Chief Brand Officer (CBO) and arbiter of the **GALXAI Brand Constitution**.
   - Governs narrative arc, positioning pillars, and cross-channel message resonance.

2. **The Brand Voice Governor Skill (`skills/gtm-brand-voice-governor/SKILL.md`)**:
   - Codifies the 4-pillar buyer persona framework (Developers, Indie Hackers, CTOs, CFOs).
   - Enforces zero-tolerance anti-fluff rules, mandating empirical metrics (TTFT, $, .env, Anycast) in place of vague claims.

3. **Programmatic Brand Voice Governance Engine (`BroccoliBrandVoiceGovernanceEngine.ts`)**:
   - Automatically parses all outbound copy through a regex fluff-scrubber.
   - Evaluates a 100-point Voice Alignment Score (VAS) across 4 dimensions: Clarity (25 pts), Technical Grounding (25 pts), Anti-Fluff (25 pts), and Value Precision (25 pts).
   - Requires a minimum VAS of **90/100** before staging any communications, archiving signed audit certificates in `.data/gtm/brand/`.

## Consequences
- **Positive**: Guarantees 100% brand consistency, eliminates marketing jargon, and ensures developer-first authenticity across all touchpoints.
- **Negative**: Adds a gating step that rejects copy failing the 90-point VAS threshold until revised.
