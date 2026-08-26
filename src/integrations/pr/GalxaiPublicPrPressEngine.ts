/**
 * GalxaiPublicPrPressEngine.ts
 *
 * Technical Press Release, Public Relations & DevRel Broadcast Engine.
 * Generates viral launch announcements, Show HN posts, X/Twitter technical deep-dives,
 * and high-signal technical press releases for GALXAI.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const PRESS_DIR = path.resolve(ROOT_DIR, '.data/gtm/press');

if (!fs.existsSync(PRESS_DIR)) {
  fs.mkdirSync(PRESS_DIR, { recursive: true });
}

export interface PressReleasePackage {
  title: string;
  category: 'Press Release' | 'Show HN' | 'Twitter Thread' | 'Changelog';
  headline: string;
  markdownContent: string;
  targetChannels: string[];
  generatedAt: number;
}

export class GalxaiPublicPrPressEngine {
  /**
   * Generates the complete technical PR & DevRel press kit.
   */
  public generatePressKit(): PressReleasePackage[] {
    const pressPackages: PressReleasePackage[] = [
      {
        title: 'GALXAI V2: Slashing 25%–40% Off Direct Retail LLM Pricing',
        category: 'Press Release',
        headline: 'GALXAI Announces Direct Wholesale Model Clearing and Sub-15ms Anycast Routing for AI Engineering Teams',
        targetChannels: ['TechCrunch', 'PR Newswire', 'VentureBeat', 'Hacker News'],
        generatedAt: Date.now(),
        markdownContent: `# 🌌 FOR IMMEDIATE RELEASE

## GALXAI Unveils Sovereign Wholesale LLM Gateway with Compound Prompt Caching and 40% Margin Relief

**SAN FRANCISCO, CA** — Today, GALXAI announced the general availability of its Wholesale AI Clearing Gateway, providing high-burn AI engineering teams with 25%–40% wholesale pricing discounts across flagship frontier models (including GPT-5.6 Sol, GPT-5.6 Luna, and Claude 3.5 Sonnet).

### Key Architectural Highlights:
1. **Direct Wholesale Token Rates**: Pass-through wholesale pricing without traditional proxy markups (+5%–10%).
2. **Compound Prompt Caching Rebates**: 100% pass-through of 75% prefix cache discounts.
3. **Sub-15ms Anycast TTFT**: Distributed across 35 global edge PoPs with Zero Data Retention (ZDR).
4. **1-Line Zero-Boilerplate Cutover**: Full wire compatibility with standard OpenAI & Anthropic SDKs via \`import 'galxai/patch'\`.

*"AI developers shouldn't be penalized with retail margins when building production systems. GALXAI provides the clearing infrastructure for sovereign token economics."*

Media Inquiries: press@galx.ai
Interactive Audit & Free $100 Key: https://galx.ai/calculator
`,
      },
      {
        title: 'Show HN: GALXAI – Wholesale LLM Gateway with Sub-15ms Anycast & Prompt Caching',
        category: 'Show HN',
        headline: 'Show HN: We built a wholesale AI gateway that cuts OpenAI/Anthropic bills by ~45% with zero prompt changes',
        targetChannels: ['Hacker News', 'Lobsters', 'Reddit /r/LocalLLaMA'],
        generatedAt: Date.now(),
        markdownContent: `Hey HN,

We built **GALXAI** (https://galx.ai) because we got tired of retail markups and sluggish proxy middleware.

When you run millions of tokens in production, prompt caching and edge routing latency dominate your P&L and UX. GALXAI provides direct wholesale clearing with 100% pass-through of 75% prefix caching savings and sub-15ms Time-To-First-Token (TTFT).

### How it works:
Drop in 1 line of code:
\`\`\`typescript
import 'galxai/patch';
import OpenAI from 'openai';

// Automatically routes to nearest Anycast edge PoP with 25-40% wholesale rates
export const openai = new OpenAI();
\`\`\`

### Features:
• Zero Data Retention (ZDR) memory buffers
• Real-time token ROI calculators and prompt cache simulator
• Ephemeral $100 compute trial keys with 0 credit card required

We'd love your feedback on our latency benchmarks and token savings calculator!
`,
      },
      {
        title: 'Technical Deep-Dive: How Prefix Prompt Caching Cuts LLM Costs by 75%',
        category: 'Twitter Thread',
        headline: '5-Tweet Technical Breakdown of KV Cache Reuse on Anycast Edge Clusters',
        targetChannels: ['X / Twitter', 'LinkedIn', 'Substack'],
        generatedAt: Date.now(),
        markdownContent: `1/5 Most AI teams are overpaying by 40-70% for system prompt evaluations. Here is how prefix caching works under the hood and why RAM-aligned token chunking matters 🧵👇

2/5 When your system prompt exceeds 1,024 tokens, KV cache tensors are pinned in fast volatile SRAM. Subsequent queries matching the exact prefix bypass transformer pre-fill completely.

3/5 Direct providers often keep the caching margin for themselves. At @galxai, 100% of the 75% caching discount is credited back to your invoice in real time.

4/5 Combined with our Sub-15ms Anycast routing across 35 global edge PoPs, Time-to-First-Token drops from ~450ms to under 15ms.

5/5 Test your prompt caching savings and claim a free $100 compute key with 0 credit card: https://galx.ai/tools/prompt-caching-calculator
`,
      },
    ];

    for (const pkg of pressPackages) {
      const slug = pkg.title.toLowerCase().replace(/[^a-z0-9]/g, '_');
      const outPath = path.resolve(PRESS_DIR, `${slug}.md`);
      fs.writeFileSync(outPath, pkg.markdownContent, 'utf-8');
    }

    return pressPackages;
  }
}
