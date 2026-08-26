/**
 * BroccoliViralGrowthLoopEngine.ts
 *
 * Developer Referral & Viral Growth Loop Engine.
 * Generates dual-sided $250 compute grant referral tokens and 1-click social share links
 * embedded into customer onboarding emails and deal rooms.
 */

import * as crypto from 'node:crypto';

export interface DeveloperReferralProfile {
  referralCode: string;
  shareUrl: string;
  leadId: string;
  accountName: string;
  inviterRewardGrantUsd: number;
  inviteeRewardGrantUsd: number;
  socialShareSnippet: string;
  totalReferredAccounts: number;
  totalReferralCreditsEarnedUsd: number;
}

export class BroccoliViralGrowthLoopEngine {
  /**
   * Generates a viral referral profile for a developer account.
   */
  public generateReferralProfile(params: {
    leadId: string;
    accountName: string;
  }): DeveloperReferralProfile {
    const slug = params.accountName.toLowerCase().replace(/[^a-z0-9]/g, '');
    const code = `${slug}_${crypto.randomBytes(3).toString('hex')}`;
    const shareUrl = `https://galx.ai/invite?ref=${code}`;

    const snippet = `We just routed our model traffic through @galxai and slashed ~45% off our LLM bill with sub-15ms Anycast routing. Grab a $100 free developer compute sandbox key here: ${shareUrl}`;

    return {
      referralCode: code,
      shareUrl,
      leadId: params.leadId,
      accountName: params.accountName,
      inviterRewardGrantUsd: 250.0,
      inviteeRewardGrantUsd: 100.0,
      socialShareSnippet: snippet,
      totalReferredAccounts: 0,
      totalReferralCreditsEarnedUsd: 0.0,
    };
  }
}
