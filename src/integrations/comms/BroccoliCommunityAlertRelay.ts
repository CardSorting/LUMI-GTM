/**
 * BroccoliCommunityAlertRelay.ts
 *
 * Real-Time Community & Sales Alert Dispatcher.
 * Formats rich Slack / Discord embeds for new inbound leads, key activations,
 * enterprise deal rooms, and smart reply triggers.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const ALERTS_DIR = path.resolve(ROOT_DIR, '.data/gtm/alerts');

if (!fs.existsSync(ALERTS_DIR)) {
  fs.mkdirSync(ALERTS_DIR, { recursive: true });
}

export interface CommunityAlertEmbed {
  alertId: string;
  channel: 'slack' | 'discord' | 'matrix';
  title: string;
  accountName: string;
  tier: string;
  source: string;
  annualSavingsUsd: number;
  assignedAgent: string;
  actionLinks: { label: string; url: string }[];
  dispatchedAt: number;
  status: 'BROADCASTED';
}

export class BroccoliCommunityAlertRelay {
  /**
   * Dispatches an inbound deal win alert to internal Slack/Discord relays.
   */
  public broadcastDealAlert(params: {
    accountName: string;
    email: string;
    tier: string;
    source: string;
    annualSavingsUsd: number;
    assignedAgent: string;
    dealRoomPath?: string;
  }): CommunityAlertEmbed {
    const alertId = `alert_${Date.now()}_${params.accountName.toLowerCase().replace(/[^a-z0-9]/g, '')}`;

    const embed: CommunityAlertEmbed = {
      alertId,
      channel: 'slack',
      title: `🎉 High-Intent Inbound Lead: ${params.accountName} (${params.tier})`,
      accountName: params.accountName,
      tier: params.tier,
      source: params.source,
      annualSavingsUsd: params.annualSavingsUsd,
      assignedAgent: params.assignedAgent,
      actionLinks: [
        { label: 'View Deal Room', url: `file://${params.dealRoomPath || ''}` },
        { label: 'Review Staged Email', url: 'https://galx.ai/admin/gtm-outbox' },
        { label: 'Extend Compute Grant', url: 'https://galx.ai/admin/grants' },
      ],
      dispatchedAt: Date.now(),
      status: 'BROADCASTED',
    };

    const alertFilePath = path.resolve(ALERTS_DIR, `${alertId}.json`);
    fs.writeFileSync(alertFilePath, JSON.stringify(embed, null, 2), 'utf-8');

    return embed;
  }

  /**
   * Lists all broadcasted community alerts.
   */
  public listAlerts(): CommunityAlertEmbed[] {
    if (!fs.existsSync(ALERTS_DIR)) return [];
    const files = fs.readdirSync(ALERTS_DIR).filter((f) => f.endsWith('.json'));
    const results: CommunityAlertEmbed[] = [];

    for (const f of files) {
      try {
        const raw = fs.readFileSync(path.resolve(ALERTS_DIR, f), 'utf-8');
        results.push(JSON.parse(raw));
      } catch {
        // fallback
      }
    }
    return results;
  }
}
