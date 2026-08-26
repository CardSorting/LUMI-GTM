/**
 * BroccoliIndieCommunityRelay.ts
 *
 * Indie Community Relay & Viral Build-in-Public Dispatcher.
 * Generates viral Twitter/X DMs, Reddit value-first posts, and "Powered by GALXAI" badge tokens.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const INDIE_DIR = path.resolve(ROOT_DIR, '.data/gtm/indie');

if (!fs.existsSync(INDIE_DIR)) {
  fs.mkdirSync(INDIE_DIR, { recursive: true });
}

export interface IndieOutreachPacket {
  packetId: string;
  projectName: string;
  makerName: string;
  twitterDmText: string;
  redditValuePostSnippet: string;
  badgeHtmlSnippet: string;
  badgeToken: string;
  instantEnvDropIn: string;
  packetFilePath: string;
  status: 'INDIE_DISPATCH_READY';
  createdAt: number;
}

export class BroccoliIndieCommunityRelay {
  /**
   * Generates a community-native indie outreach packet.
   */
  public generateIndiePacket(params: {
    projectName: string;
    makerName: string;
    makerHandle: string;
    grantUsd: number;
    monthlySavingsUsd: number;
    envKey: string;
  }): IndieOutreachPacket {
    const packetId = `indie_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
    const badgeToken = `badge_${crypto.randomBytes(6).toString('hex')}`;
    const filePath = path.resolve(INDIE_DIR, `${params.projectName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_indie_packet.json`);

    const twitterDm = `Hey ${params.makerName}! Big fan of ${params.projectName} 🚀 Saw you building in public. We setup a free $${params.grantUsd} compute grant for you to test out wholesale Anycast routing (cuts token costs ~45% with 0 code changes). Just drop OPENAI_BASE_URL="https://anycast.galx.ai/v1" in your .env. Key: ${params.envKey}`;

    const redditSnippet = `I built a tool analyzing API token margins for bootstrapped micro-SaaS apps. On average, indie devs are overpaying 45% on retail LLM tokens. Here is how you can route through wholesale Anycast proxies with a single line change in your .env.`;

    const badgeSnippet = `<a href="https://galx.ai?ref=${badgeToken}" target="_blank"><img src="https://galx.ai/badges/powered-by-galxai-dark.svg" alt="Powered by GALXAI" width="160" height="32" /></a>`;

    const envSnippet = `OPENAI_API_KEY="${params.envKey}"\nOPENAI_BASE_URL="https://anycast.galx.ai/v1"`;

    const packet: IndieOutreachPacket = {
      packetId,
      projectName: params.projectName,
      makerName: params.makerName,
      twitterDmText: twitterDm,
      redditValuePostSnippet: redditSnippet,
      badgeHtmlSnippet: badgeSnippet,
      badgeToken,
      instantEnvDropIn: envSnippet,
      packetFilePath: filePath,
      status: 'INDIE_DISPATCH_READY',
      createdAt: Date.now(),
    };

    fs.writeFileSync(filePath, JSON.stringify(packet, null, 2), 'utf-8');

    return packet;
  }
}
