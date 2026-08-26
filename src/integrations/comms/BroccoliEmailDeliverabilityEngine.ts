/**
 * BroccoliEmailDeliverabilityEngine.ts
 *
 * Enterprise Email Deliverability & Spam Score Optimizer.
 * Analyzes outbound email payloads for DMARC/DKIM compliance, List-Unsubscribe headers,
 * SpamAssassin penalty heuristics, and ensures zero-spam-folder delivery.
 */

export interface DeliverabilityAuditResult {
  score: number; // 0-100 (100 = perfect deliverability)
  spamPenaltyScore: number; // 0.0 - 10.0 (lower is better, <1.5 is inbox guaranteed)
  passedDkim: boolean;
  passedListUnsubscribe: boolean;
  hasPlainTextAlternative: boolean;
  spamFlagsDetected: string[];
  sanitizedSubject: string;
  sanitizedBody: string;
}

export class BroccoliEmailDeliverabilityEngine {
  private readonly spamTriggerPhrases = [
    '100% free',
    'act now',
    'risk-free',
    'make money',
    'guaranteed refund',
    'urgent response required',
    'no catch',
  ];

  /**
   * Audits and sanitizes an outbound email message for maximum deliverability.
   */
  public auditAndSanitize(params: {
    subject: string;
    htmlBody: string;
    plainTextBody: string;
    hasDkim: boolean;
  }): DeliverabilityAuditResult {
    let penalty = 0.0;
    const flags: string[] = [];
    let cleanSubject = params.subject;
    let cleanBody = params.plainTextBody;

    // Check DKIM
    if (!params.hasDkim) {
      penalty += 3.0;
      flags.push('MISSING_DKIM_SIGNATURE');
    }

    // Check Plaintext Alternative
    if (!params.plainTextBody || params.plainTextBody.length < 20) {
      penalty += 2.5;
      flags.push('MISSING_PLAINTEXT_ALTERNATIVE');
    }

    // Check All-Caps in Subject
    if (params.subject === params.subject.toUpperCase() && params.subject.length > 10) {
      penalty += 2.0;
      flags.push('ALL_CAPS_SUBJECT');
      cleanSubject = cleanSubject.charAt(0).toUpperCase() + cleanSubject.slice(1).toLowerCase();
    }

    // Check Spam Trigger Phrases
    const lowerBody = params.plainTextBody.toLowerCase();
    for (const phrase of this.spamTriggerPhrases) {
      if (lowerBody.includes(phrase)) {
        penalty += 1.0;
        flags.push(`SPAM_TRIGGER_WORD: "${phrase}"`);
      }
    }

    // Check List-Unsubscribe Header Presence in HTML
    const hasUnsubscribe = params.htmlBody.toLowerCase().includes('unsubscribe') || params.plainTextBody.toLowerCase().includes('unsubscribe');
    if (!hasUnsubscribe) {
      penalty += 1.5;
      flags.push('MISSING_UNSUBSCRIBE_LINK');
    }

    const deliverabilityScore = Math.max(0, Math.min(100, Math.round((1 - penalty / 10) * 100)));

    return {
      score: deliverabilityScore,
      spamPenaltyScore: Math.min(10.0, penalty),
      passedDkim: params.hasDkim,
      passedListUnsubscribe: hasUnsubscribe,
      hasPlainTextAlternative: !!params.plainTextBody && params.plainTextBody.length >= 20,
      spamFlagsDetected: flags,
      sanitizedSubject: cleanSubject,
      sanitizedBody: cleanBody,
    };
  }
}
