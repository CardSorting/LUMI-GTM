/**
 * BroccoliInboundDealAccelerator.ts
 *
 * Real-Time Inbound Lead Intent Scoring & Deal Acceleration Engine.
 * Analyzes incoming developer calculator inputs, migration requests, and grant inquiries,
 * calculates a dynamic Lead Acceleration Score (0-100), and auto-deploys VIP Fast-Track protocols.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const ACCELERATOR_DIR = path.resolve(ROOT_DIR, '.data/gtm/accelerator');

if (!fs.existsSync(ACCELERATOR_DIR)) {
  fs.mkdirSync(ACCELERATOR_DIR, { recursive: true });
}

export interface AcceleratedLeadProfile {
  leadId: string;
  accountName: string;
  email: string;
  leadAccelerationScore: number; // 0-100
  tierCategory: 'VIP_FAST_TRACK' | 'STANDARD_ACCELERATED' | 'SELF_SERVE_NURTURE';
  autoApprovedDepositMatchUsd: number;
  allocatedRpmLimit: number;
  vipMeetingUrl: string;
  acceleratorProfilePath: string;
  evaluatedAt: number;
}

export class BroccoliInboundDealAccelerator {
  /**
   * Evaluates an incoming lead and computes the Lead Acceleration Score (LAS).
   */
  public evaluateAndAccelerateLead(params: {
    leadId: string;
    accountName: string;
    email: string;
    monthlyTokens: number;
    estimatedMonthlySpendUsd: number;
    stack: string[];
    source: string;
  }): AcceleratedLeadProfile {
    let score = 30; // Baseline score

    // Spend volume scoring
    if (params.estimatedMonthlySpendUsd >= 50_000) {
      score += 40;
    } else if (params.estimatedMonthlySpendUsd >= 10_000) {
      score += 30;
    } else if (params.estimatedMonthlySpendUsd >= 2_000) {
      score += 15;
    }

    // Stack complexity scoring
    if (params.stack.length >= 3) {
      score += 15;
    } else if (params.stack.some((s) => s.toLowerCase().includes('langchain') || s.toLowerCase().includes('crewai'))) {
      score += 10;
    }

    // Source high-intent bonus
    if (params.source.toLowerCase().includes('grant') || params.source.toLowerCase().includes('migration')) {
      score += 15;
    }

    score = Math.min(100, score);

    let tier: AcceleratedLeadProfile['tierCategory'] = 'SELF_SERVE_NURTURE';
    let depositMatch = 500;
    let rpmLimit = 1200;

    if (score >= 80) {
      tier = 'VIP_FAST_TRACK';
      depositMatch = 5000;
      rpmLimit = 10000;
    } else if (score >= 55) {
      tier = 'STANDARD_ACCELERATED';
      depositMatch = 2000;
      rpmLimit = 3600;
    }

    const meetingUrl = `https://galx.ai/meet/marcus?lead=${params.leadId}&score=${score}`;
    const profilePath = path.resolve(ACCELERATOR_DIR, `${params.leadId}_acceleration.json`);

    const profile: AcceleratedLeadProfile = {
      leadId: params.leadId,
      accountName: params.accountName,
      email: params.email,
      leadAccelerationScore: score,
      tierCategory: tier,
      autoApprovedDepositMatchUsd: depositMatch,
      allocatedRpmLimit: rpmLimit,
      vipMeetingUrl: meetingUrl,
      acceleratorProfilePath: profilePath,
      evaluatedAt: Date.now(),
    };

    fs.writeFileSync(profilePath, JSON.stringify(profile, null, 2), 'utf-8');

    return profile;
  }
}
