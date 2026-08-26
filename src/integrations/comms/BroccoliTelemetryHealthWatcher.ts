/**
 * BroccoliTelemetryHealthWatcher.ts
 *
 * Developer Engagement & Onboarding Telemetry Engine.
 * Monitors developer key activation velocity, detects onboarding friction (0 calls in 48h),
 * and auto-stages diagnostic probes and volume limit upgrades.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const TELEMETRY_DIR = path.resolve(ROOT_DIR, '.data/gtm/telemetry');

if (!fs.existsSync(TELEMETRY_DIR)) {
  fs.mkdirSync(TELEMETRY_DIR, { recursive: true });
}

export interface DeveloperKeyTelemetry {
  keyToken: string;
  leadId: string;
  email: string;
  companyName: string;
  provisionedAt: number;
  firstCallAt?: number;
  totalTokensProcessed: number;
  errorRatePercentage: number;
  status: 'ACTIVE_STREAMING' | 'IDLE_UNACTIVATED' | 'HIGH_VOLUME_ACCELERATING';
  currentRpmLimit: number;
  recommendedAction?: 'STAGE_DIAGNOSTIC_PROBE' | 'AUTO_UPGRADE_RPM_LIMIT' | 'ENGAGED_HEALTHY';
}

export class BroccoliTelemetryHealthWatcher {
  /**
   * Evaluates key telemetry and determines autonomous retention interventions.
   */
  public evaluateDeveloperHealth(telemetry: DeveloperKeyTelemetry): {
    status: DeveloperKeyTelemetry['status'];
    recommendedAction: DeveloperKeyTelemetry['recommendedAction'];
    newRpmLimit: number;
    stagedInterventionSubject?: string;
  } {
    const now = Date.now();
    const elapsedHours = (now - telemetry.provisionedAt) / (1000 * 60 * 60);

    // Case 1: High volume streaming (> 10M tokens processed)
    if (telemetry.totalTokensProcessed >= 10_000_000) {
      return {
        status: 'HIGH_VOLUME_ACCELERATING',
        recommendedAction: 'AUTO_UPGRADE_RPM_LIMIT',
        newRpmLimit: 5000,
        stagedInterventionSubject: `⚡ Automatic Tier Upgrade: 5,000 RPM Unlocked for ${telemetry.companyName}`,
      };
    }

    // Case 2: Idle key (> 48 hours without first API call)
    if (!telemetry.firstCallAt && elapsedHours >= 48) {
      return {
        status: 'IDLE_UNACTIVATED',
        recommendedAction: 'STAGE_DIAGNOSTIC_PROBE',
        newRpmLimit: telemetry.currentRpmLimit,
        stagedInterventionSubject: `Quick check-in on ${telemetry.companyName}'s GALXAI integration (npx galxai doctor)`,
      };
    }

    return {
      status: 'ACTIVE_STREAMING',
      recommendedAction: 'ENGAGED_HEALTHY',
      newRpmLimit: telemetry.currentRpmLimit,
    };
  }

  /**
   * Records telemetry snapshots in the local telemetry repository.
   */
  public recordTelemetrySnapshot(telemetry: DeveloperKeyTelemetry): void {
    const filePath = path.resolve(TELEMETRY_DIR, `${telemetry.keyToken}.json`);
    fs.writeFileSync(filePath, JSON.stringify(telemetry, null, 2), 'utf-8');
  }

  /**
   * Lists all tracked developer telemetry records.
   */
  public listTrackedTelemetry(): DeveloperKeyTelemetry[] {
    if (!fs.existsSync(TELEMETRY_DIR)) return [];
    const files = fs.readdirSync(TELEMETRY_DIR).filter((f) => f.endsWith('.json'));
    const results: DeveloperKeyTelemetry[] = [];

    for (const f of files) {
      try {
        const raw = fs.readFileSync(path.resolve(TELEMETRY_DIR, f), 'utf-8');
        results.push(JSON.parse(raw));
      } catch {
        // fallback
      }
    }
    return results;
  }
}
