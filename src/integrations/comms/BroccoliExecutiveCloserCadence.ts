/**
 * BroccoliExecutiveCloserCadence.ts
 *
 * Ultra-Aggressive Founder-to-Founder Break-Glass Offer Synthesizer.
 * Deploys high-urgency, high-converting executive offers with 1-year wholesale price locks,
 * custom VPC sharding guarantees, and $10,000 compute grants.
 */

export interface ExecutiveBreakGlassOffer {
  leadId: string;
  accountName: string;
  recipientEmail: string;
  annualBleedUsd: number;
  executiveOfferSubject: string;
  emailPlainBody: string;
  emailHtmlBody: string;
  preFundedKey: string;
  grantAmountUsd: number;
  telegramDirectLine: string;
  stagedAt: number;
}

export class BroccoliExecutiveCloserCadence {
  /**
   * Synthesizes a high-urgency break-glass founder offer for Tier 1 Enterprise accounts.
   */
  public generateBreakGlassOffer(params: {
    leadId: string;
    accountName: string;
    recipientEmail: string;
    monthlyBurnUsd: number;
    preFundedKey: string;
    grantAmountUsd: number;
  }): ExecutiveBreakGlassOffer {
    const annualBleed = params.monthlyBurnUsd * 0.45 * 12;
    const subject = `⚠️ Unclaimed $${params.grantAmountUsd.toLocaleString()} compute grant & $${Math.round(annualBleed).toLocaleString()}/yr spend recovery for ${params.accountName}`;

    const plainText = `Hi team,

I'm reaching out directly because based on ${params.accountName}'s model workload, you are currently bleeding approximately $${Math.round(params.monthlyBurnUsd * 0.45).toLocaleString()}/month on retail OpenAI and Anthropic list prices.

Here is what we've already provisioned for you:
1. Live Pre-Funded Sandbox Key: ${params.preFundedKey} ($${params.grantAmountUsd.toLocaleString()} instant compute credit)
2. 1-Year Wholesale Rate Price-Lock: -45% off all GPT-5.6 Sol, Terra & Claude 3.5 Sonnet tokens
3. 100% Prefix Prompt Caching Pass-Through: We credit all 75% caching rebates directly to your balance
4. Sub-15ms Anycast TTFT Guarantee: If we don't beat your current provider's latency, your first month is completely free.

You can verify your key immediately:
curl -X POST https://anycast.galx.ai/v1/chat/completions \\
  -H "Authorization: Bearer ${params.preFundedKey}" \\
  -H "Content-Type: application/json" \\
  -d '{"model": "gpt-5.6-sol", "messages": [{"role": "user", "content": "Ping"}], "stream": true}'

Or grab a direct line with our engineering team:
👉 Telegram: @galxai_executive_vip
👉 Calendar: https://galx.ai/calendar/founders

Let's stop the margin bleed today.

Best,
Marcus Vance, Head of Enterprise Commercial Strategy
GALXAI Sovereign Gateway`;

    const htmlBody = `<div style="font-family:Inter,system-ui,sans-serif; color:#0f172a; line-height:1.6; max-width:600px;">
  <h2 style="color:#0f172a; margin-bottom:8px;">⚠️ Stop the Margin Bleed: $${Math.round(annualBleed).toLocaleString()}/yr Recoverable</h2>
  <p>Hi team,</p>
  <p>Based on <strong>${params.accountName}</strong>'s workload, you are bleeding roughly <strong>$${Math.round(params.monthlyBurnUsd * 0.45).toLocaleString()}/mo</strong> on retail LLM rates.</p>
  <div style="background:#f1f5f9; border-left:4px solid #3b82f6; padding:12px 16px; border-radius:4px; margin:16px 0;">
    <p style="margin:4px 0;">🔑 <strong>Pre-Funded Key:</strong> <code>${params.preFundedKey}</code> ($${params.grantAmountUsd.toLocaleString()} Balance)</p>
    <p style="margin:4px 0;">⚡ <strong>Wholesale Arbitrage:</strong> -45% List Price Discount</p>
    <p style="margin:4px 0;">🛡️ <strong>Zero Data Retention:</strong> Enforced in Volatile RAM</p>
  </div>
  <p><a href="https://galx.ai/auth/claim?key=${params.preFundedKey}&lead=${params.leadId}" style="display:inline-block; background:#0284c7; color:#ffffff; padding:10px 20px; border-radius:6px; text-decoration:none; font-weight:bold;">Claim Pre-Funded Sandbox Key ➔</a></p>
</div>`;

    return {
      leadId: params.leadId,
      accountName: params.accountName,
      recipientEmail: params.recipientEmail,
      annualBleedUsd: annualBleed,
      executiveOfferSubject: subject,
      emailPlainBody: plainText,
      emailHtmlBody: htmlBody,
      preFundedKey: params.preFundedKey,
      grantAmountUsd: params.grantAmountUsd,
      telegramDirectLine: '@galxai_executive_vip',
      stagedAt: Date.now(),
    };
  }
}
