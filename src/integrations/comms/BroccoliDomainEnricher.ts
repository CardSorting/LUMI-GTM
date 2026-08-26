/**
 * BroccoliDomainEnricher.ts
 *
 * Enterprise Firmographic & Tech Stack Enrichment Substrate.
 * Derives company tier, estimated engineering headcount, inferred model workload,
 * and tech stack fingerprint from inbound email domains.
 */

export interface EnrichedDomainProfile {
  domain: string;
  companyName: string;
  inferredCategory: 'AI Developer Tool' | 'Enterprise SaaS' | 'Fintech' | 'Consumer AI' | 'Stealth Startup';
  estimatedHeadcount: string;
  inferredMonthlyTokens: number;
  inferredMonthlySpendUsd: number;
  recommendedStack: string[];
  recommendedModel: string;
  requiresDedicatedVpc: boolean;
}

export class BroccoliDomainEnricher {
  private readonly domainProfiles: Record<string, Partial<EnrichedDomainProfile>> = {
    'ramp.com': {
      companyName: 'Ramp',
      inferredCategory: 'Fintech',
      estimatedHeadcount: '500-1000',
      inferredMonthlyTokens: 1_200_000_000,
      inferredMonthlySpendUsd: 9000.0,
      recommendedStack: ['python', 'fastapi', 'openai', 'postgres'],
      recommendedModel: 'gpt-5.6-sol',
      requiresDedicatedVpc: true,
    },
    'retool.com': {
      companyName: 'Retool',
      inferredCategory: 'Enterprise SaaS',
      estimatedHeadcount: '250-500',
      inferredMonthlyTokens: 850_000_000,
      inferredMonthlySpendUsd: 6375.0,
      recommendedStack: ['typescript', 'react', 'nextjs', 'openai'],
      recommendedModel: 'gpt-5.6-sol',
      requiresDedicatedVpc: true,
    },
    'linear.app': {
      companyName: 'Linear',
      inferredCategory: 'AI Developer Tool',
      estimatedHeadcount: '100-250',
      inferredMonthlyTokens: 500_000_000,
      inferredMonthlySpendUsd: 3750.0,
      recommendedStack: ['typescript', 'react', 'graphql', 'openai'],
      recommendedModel: 'gpt-5.6-sol',
      requiresDedicatedVpc: true,
    },
    'scaleai.com': {
      companyName: 'Scale AI',
      inferredCategory: 'AI Developer Tool',
      estimatedHeadcount: '1000+',
      inferredMonthlyTokens: 5_000_000_000,
      inferredMonthlySpendUsd: 37500.0,
      recommendedStack: ['python', 'pytorch', 'openai', 'vllm'],
      recommendedModel: 'gpt-5.6-terra',
      requiresDedicatedVpc: true,
    },
  };

  /**
   * Enriches an email domain with firmographic and token workload profiles.
   */
  public enrichEmailDomain(email: string): EnrichedDomainProfile {
    const domain = email.includes('@') ? email.split('@')[1].toLowerCase() : email.toLowerCase();
    const known = this.domainProfiles[domain];

    if (known) {
      return {
        domain,
        companyName: known.companyName || domain.split('.')[0],
        inferredCategory: known.inferredCategory || 'Enterprise SaaS',
        estimatedHeadcount: known.estimatedHeadcount || '50-250',
        inferredMonthlyTokens: known.inferredMonthlyTokens || 250_000_000,
        inferredMonthlySpendUsd: known.inferredMonthlySpendUsd || 1875.0,
        recommendedStack: known.recommendedStack || ['openai', 'nextjs'],
        recommendedModel: known.recommendedModel || 'gpt-5.6-sol',
        requiresDedicatedVpc: known.requiresDedicatedVpc ?? false,
      };
    }

    // Heuristic inference for new domains
    const baseName = domain.split('.')[0];
    const capitalized = baseName.charAt(0).toUpperCase() + baseName.slice(1);

    return {
      domain,
      companyName: capitalized,
      inferredCategory: domain.includes('ai') || domain.includes('agent') ? 'AI Developer Tool' : 'Enterprise SaaS',
      estimatedHeadcount: '10-50',
      inferredMonthlyTokens: 100_000_000,
      inferredMonthlySpendUsd: 750.0,
      recommendedStack: ['openai', 'typescript', 'nextjs'],
      recommendedModel: 'gpt-5.6-sol',
      requiresDedicatedVpc: false,
    };
  }
}
