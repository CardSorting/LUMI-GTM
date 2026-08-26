/**
 * BroccoliOmnichannelDripOrchestrator.ts
 *
 * 14-Day Omnichannel Sales Drip & Autonomous Sequence Orchestrator.
 * Sequences multi-touch outreach stages across Email (.eml), GitHub PRs,
 * Voice Pitch Briefings, Interactive Deal Rooms, and 48-Hour Flash Certificates.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const DRIP_DIR = path.resolve(ROOT_DIR, '.data/gtm/drip');

if (!fs.existsSync(DRIP_DIR)) {
  fs.mkdirSync(DRIP_DIR, { recursive: true });
}

export interface DripSequenceStep {
  day: number;
  channel: 'RFC_MIME_EMAIL' | 'GITHUB_PR_PATCH' | 'VOICE_BRIEFING_SIP' | 'CLIENT_DEAL_ROOM' | 'FLASH_CLOSING_CERT';
  actionSummary: string;
  status: 'SCHEDULED' | 'DISPATCHED';
}

export interface OmnichannelDripCampaign {
  campaignId: string;
  accountName: string;
  leadId: string;
  totalSteps: number;
  sequence: DripSequenceStep[];
  campaignPlanPath: string;
  status: 'CAMPAIGN_ACTIVE';
  createdAt: number;
}

export class BroccoliOmnichannelDripOrchestrator {
  /**
   * Plans and stages a comprehensive 14-day omnichannel drip sequence for an enterprise account.
   */
  public stageOmnichannelCampaign(params: {
    accountName: string;
    leadId: string;
  }): OmnichannelDripCampaign {
    const campaignId = `drip_${Date.now()}_${params.leadId}`;
    const filePath = path.resolve(DRIP_DIR, `${params.leadId}_14day_drip.json`);

    const sequence: DripSequenceStep[] = [
      { day: 1, channel: 'RFC_MIME_EMAIL', actionSummary: 'Dispatch Day 1 spend teardown with pre-funded $10k sandbox key', status: 'DISPATCHED' },
      { day: 3, channel: 'GITHUB_PR_PATCH', actionSummary: 'Synthesize 1-line baseURL override PR with live benchmark stats', status: 'SCHEDULED' },
      { day: 5, channel: 'VOICE_BRIEFING_SIP', actionSummary: 'Generate autonomous voice sales brief transcript & audio manifest', status: 'SCHEDULED' },
      { day: 7, channel: 'CLIENT_DEAL_ROOM', actionSummary: 'Deploy interactive standalone HTML5 Deal Room portal', status: 'SCHEDULED' },
      { day: 10, channel: 'FLASH_CLOSING_CERT', actionSummary: 'Issue 48-hour executive flash incentive certificate ($15k match)', status: 'SCHEDULED' },
      { day: 14, channel: 'RFC_MIME_EMAIL', actionSummary: 'Deliver founder break-glass 1-year price-lock memo', status: 'SCHEDULED' },
    ];

    const campaign: OmnichannelDripCampaign = {
      campaignId,
      accountName: params.accountName,
      leadId: params.leadId,
      totalSteps: sequence.length,
      sequence,
      campaignPlanPath: filePath,
      status: 'CAMPAIGN_ACTIVE',
      createdAt: Date.now(),
    };

    fs.writeFileSync(filePath, JSON.stringify(campaign, null, 2), 'utf-8');

    return campaign;
  }
}
