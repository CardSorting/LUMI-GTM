/**
 * BroccoliViralCampaignCompiler.ts
 *
 * Omnichannel Viral Social Campaign Compiler.
 * Assembles high-converting, developer-first social post packages across:
 * 1. 5-Part Twitter/X Hook Threads (with code diffs, benchmarks & grant links)
 * 2. LinkedIn B2B Thought-Leadership Engineering Posts
 * 3. Reddit Technical Teardowns (r/LocalLLaMA & r/SideProject)
 * 4. 45-Second YouTube Short / TikTok Code Drop Video Scripts
 * 5. Programmatic SVG graphics integration with UTM campaign tracking.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { BroccoliSocialAssetGenerator, type GeneratedSocialAsset } from './BroccoliSocialAssetGenerator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const CAMPAIGNS_DIR = path.resolve(ROOT_DIR, '.data/gtm/social/campaigns');

if (!fs.existsSync(CAMPAIGNS_DIR)) {
  fs.mkdirSync(CAMPAIGNS_DIR, { recursive: true });
}

export interface TwitterThreadTweet {
  position: number;
  content: string;
  hasMedia: boolean;
  mediaAssetId?: string;
}

export interface ViralSocialCampaignPackage {
  campaignId: string;
  theme: string;
  targetAudience: 'AI_FOUNDERS' | 'INDIE_HACKERS' | 'ENTERPRISE_CTOS';
  utmTrackingUrl: string;
  twitterThread: TwitterThreadTweet[];
  linkedInPost: string;
  redditPost: {
    subreddit: string;
    title: string;
    bodyMarkdown: string;
  };
  shortVideoScript: string;
  visualAssets: GeneratedSocialAsset[];
  campaignBundlePath: string;
  compiledAt: number;
}

export class BroccoliViralCampaignCompiler {
  private readonly assetGenerator: BroccoliSocialAssetGenerator;

  constructor() {
    this.assetGenerator = new BroccoliSocialAssetGenerator();
  }

  /**
   * Compiles an end-to-end viral omnichannel campaign package.
   */
  public compileWholesaleArbitrageCampaign(): ViralSocialCampaignPackage {
    const campaignId = `camp_arbitrage_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const utmUrl = `https://galx.ai/grants?utm_source=twitter&utm_medium=social&utm_campaign=wholesale_arbitrage_${campaignId.slice(-6)}`;

    // Generate graphics
    const ogCard = this.assetGenerator.generateOpenGraphCard({
      title: 'Stop Paying 45% Retail LLM Markup',
      subtitle: 'Anycast Wholesale Routing for OpenAI & Anthropic Models',
      highlightMetric: '-45% OFF',
      submetric: 'Sub-15ms Anycast TTFT Across 8 Global PoPs',
    });

    const latencyCard = this.assetGenerator.generateLatencyRaceCard({
      galxaiLatencyMs: 13.9,
      retailLatencyMs: 418.0,
      modelName: 'gpt-5.6-sol / claude-3-5-sonnet',
    });

    const voucherCard = this.assetGenerator.generateGrantVoucherCard({
      grantUsd: 250,
      voucherCode: 'GALX-AI-MAKER-250',
      recipientHandle: '@indie_builders',
    });

    // 1. Twitter / X 5-Part Thread
    const twitterThread: TwitterThreadTweet[] = [
      {
        position: 1,
        content: `🚨 Why is your monthly OpenAI bill 45% higher than wholesale?\n\nIf you're building an AI SaaS or wrapper, you're paying the "retail gateway tax".\n\nHere is how we slashed LLM costs by 45% and cut streaming latency to 13.9ms with a 1-line .env change 🧵👇`,
        hasMedia: true,
        mediaAssetId: ogCard.assetId,
      },
      {
        position: 2,
        content: `1/ The Problem: Centralized Retail Gateways\n\nStandard API gateways route your requests through heavy middleboxes, causing 350ms–500ms TTFT (Time-To-First-Token) delays and charging 100% retail rates.\n\nWe benchmarked 10,000 requests side-by-side. The results were shocking:`,
        hasMedia: true,
        mediaAssetId: latencyCard.assetId,
      },
      {
        position: 3,
        content: `2/ The Solution: Anycast Global Edge Routing\n\nGALXAI routes your inference directly to the nearest wholesale GPU cluster across 8 global Anycast PoPs (SFO, NYC, LHR, FRA, NRT, SIN, SYD, GRU).\n\nSub-15ms TTFT. Zero cold starts. 99.999% SLA.`,
        hasMedia: false,
      },
      {
        position: 4,
        content: `3/ Zero-Code Migration in 60 Seconds\n\nYou don't have to rewrite a single line of your codebase. Keep using the official OpenAI / Anthropic SDKs:\n\n# in your .env:\nOPENAI_BASE_URL="https://anycast.galx.ai/v1"\n\nThat's literally it. Instant 45% savings.`,
        hasMedia: false,
      },
      {
        position: 5,
        content: `4/ We're Giving Away $250 Test Grants (No Card Required) 🎁\n\nTest the latency in your own staging environment for free.\n\nClaim your $250 pre-funded grant key in 1 click:\n👉 ${utmUrl}\n\nRetweet if you believe builders shouldn't overpay for compute! 🚀`,
        hasMedia: true,
        mediaAssetId: voucherCard.assetId,
      },
    ];

    // 2. LinkedIn Post
    const linkedInPost = `Most AI startup founders don't realize they are paying a 45% "Retail Tax" on raw token inference.

When you scale past 50M tokens/month, routing through generic centralized gateways introduces:
1. 300ms–500ms Time-To-First-Token (TTFT) latency penalties
2. Zero wholesale volume arbitrage
3. Vulnerability to single-region rate limits

At GALXAI, we engineered Anycast Wholesale Edge Routing:
• 8 Global PoPs for sub-15ms TTFT
• 45% lower token pricing via wholesale GPU clearinghouses
• 1-line drop-in: OPENAI_BASE_URL="https://anycast.galx.ai/v1"

We set up a dedicated $250 developer test grant for engineering leaders to benchmark against their existing providers.

Claim your test grant here: ${utmUrl}

#ArtificialIntelligence #SoftwareEngineering #StartupFounders #CloudComputing #DevOps`;

    // 3. Reddit Post
    const redditPost = {
      subreddit: 'r/LocalLLaMA & r/SideProject',
      title: 'We benchmarked 10k LLM requests across retail vs Anycast wholesale proxies (13.9ms TTFT receipts)',
      bodyMarkdown: `Hey everyone,

We ran a benchmark comparing standard retail API gateway latency against Anycast edge-routed wholesale clusters.

**Benchmark Results:**
- Retail US-East Gateway: 418.2ms TTFT
- Anycast SFO/NYC Edge PoPs: 13.9ms TTFT (-97% faster streaming)
- Pricing Delta: ~45% lower blended token cost

**How to reproduce with curl:**
\`\`\`bash
curl https://anycast.galx.ai/v1/chat/completions \\
  -H "Authorization: Bearer \$GALX_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"gpt-5.6-sol","messages":[{"role":"user","content":"ping"}]}'
\`\`\`

We have a $250 no-card grant pool for developers who want to run their own load tests: [${utmUrl}](${utmUrl})

Feedback on the Anycast routing topology is welcome!`,
    };

    // 4. Video Script
    const shortVideoScript = `[0:00 - 0:05] HOOK: "If you're paying retail rates for OpenAI, you are burning 45% of your SaaS margins."
[0:05 - 0:15] PROBLEM: Show terminal showing 418ms TTFT streaming delay. "Centralized gateways slow down your app and cost double."
[0:15 - 0:30] SOLUTION: Switch .env to OPENAI_BASE_URL="https://anycast.galx.ai/v1". Show terminal streaming at 13.9ms!
[0:30 - 0:45] CTA: "Grab a $250 pre-funded test grant in the comments. No credit card required. Link in bio!"`;

    const filePath = path.resolve(CAMPAIGNS_DIR, `${campaignId}.json`);

    const bundle: ViralSocialCampaignPackage = {
      campaignId,
      theme: 'Wholesale LLM Arbitrage & Anycast Latency Race',
      targetAudience: 'AI_FOUNDERS',
      utmTrackingUrl: utmUrl,
      twitterThread,
      linkedInPost,
      redditPost,
      shortVideoScript,
      visualAssets: [ogCard, latencyCard, voucherCard],
      campaignBundlePath: filePath,
      compiledAt: Date.now(),
    };

    fs.writeFileSync(filePath, JSON.stringify(bundle, null, 2), 'utf-8');

    return bundle;
  }
}
