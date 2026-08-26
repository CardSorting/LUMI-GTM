/**
 * BroccoliCadenceScheduler.ts
 *
 * Deterministic Time-Delay Cadence Engine.
 * Automatically evaluates elapsed time per prospect account and stages
 * Day 3 (Technical Code Patch) and Day 7 (50% Scale Grant & Executive Intro)
 * follow-ups if no response is detected.
 */

import { BroccoliCustomerCommsDispatcher } from './BroccoliCustomerCommsDispatcher.js';

export interface CadenceLeadTarget {
  id: string;
  projectName: string;
  contactName: string;
  tier: 'Tier 1 Enterprise' | 'Tier 2 Startup' | 'Tier 3 Indie';
  stage: string;
  discoveredAt: number;
  provisionedKey?: string;
  grantAmountUsd?: number;
  annualSavingsUsd?: number;
}

export interface CadenceEvaluationResult {
  evaluatedLeadsCount: number;
  stagedDay3Count: number;
  stagedDay7Count: number;
  skippedActiveCount: number;
}

export class BroccoliCadenceScheduler {
  private commsDispatcher: BroccoliCustomerCommsDispatcher;

  constructor(commsDispatcher: BroccoliCustomerCommsDispatcher) {
    this.commsDispatcher = commsDispatcher;
  }

  /**
   * Evaluates all pipeline leads and stages progressive follow-ups based on elapsed time.
   */
  public evaluateCadences(leads: CadenceLeadTarget[], options?: { forceSimulatedDays?: number }): CadenceEvaluationResult {
    let stagedDay3Count = 0;
    let stagedDay7Count = 0;
    let skippedActiveCount = 0;

    const now = Date.now();

    for (const lead of leads) {
      if (lead.stage === 'CLOSED_WON' || lead.stage === 'POC_ACTIVE') {
        skippedActiveCount++;
        continue;
      }

      // Calculate effective elapsed days
      const elapsedMs = now - lead.discoveredAt;
      const elapsedDays = options?.forceSimulatedDays ?? Math.floor(elapsedMs / (1000 * 60 * 60 * 24));

      // Day 3 Follow-up
      if (elapsedDays >= 2 && elapsedDays < 6) {
        this.commsDispatcher.stageFollowupMessage({
          leadId: lead.id,
          email: lead.contactName.includes('@') ? lead.contactName : `dev@${lead.projectName.toLowerCase().replace(/[^a-z0-9]/g, '')}.io`,
          companyName: lead.projectName,
          touchpointDay: 3,
          assignedAgent: lead.tier === 'Tier 1 Enterprise' ? 'gtm-deal-closer' : 'gtm-migration-engineer',
          provisionedKey: lead.provisionedKey,
          grantAmountUsd: lead.grantAmountUsd,
          annualSavingsUsd: lead.annualSavingsUsd,
        });
        stagedDay3Count++;
      }

      // Day 7 Follow-up
      if (elapsedDays >= 6) {
        this.commsDispatcher.stageFollowupMessage({
          leadId: lead.id,
          email: lead.contactName.includes('@') ? lead.contactName : `founder@${lead.projectName.toLowerCase().replace(/[^a-z0-9]/g, '')}.io`,
          companyName: lead.projectName,
          touchpointDay: 7,
          assignedAgent: 'gtm-deal-closer',
          provisionedKey: lead.provisionedKey,
          grantAmountUsd: lead.grantAmountUsd || 2500.0,
          annualSavingsUsd: lead.annualSavingsUsd,
        });
        stagedDay7Count++;
      }
    }

    return {
      evaluatedLeadsCount: leads.length,
      stagedDay3Count,
      stagedDay7Count,
      skippedActiveCount,
    };
  }
}
