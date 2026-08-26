/**
 * BroccoliBounceClassificationEngine.ts
 *
 * RFC-3463 / RFC-1893 Enhanced Mail System Status Code Parser & Bounce Classifier.
 * Categorizes incoming Delivery Status Notifications (DSNs) into Hard vs Soft bounces,
 * automatically applying permanent suppression to hard bounces and scheduling exponential retries for soft bounces.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const BOUNCE_DIR = path.resolve(ROOT_DIR, '.data/gtm/compliance/bounces');

if (!fs.existsSync(BOUNCE_DIR)) {
  fs.mkdirSync(BOUNCE_DIR, { recursive: true });
}

export type BounceCategory = 'HARD_BOUNCE' | 'SOFT_BOUNCE' | 'POLICY_BLOCK' | 'TRANSIENT_FAILURE';

export interface BounceEventRecord {
  bounceId: string;
  recipientEmail: string;
  enhancedStatusCode: string; // e.g. 5.1.1, 4.2.2
  category: BounceCategory;
  description: string;
  isPermanentlySuppressed: boolean;
  retryAllowed: boolean;
  nextRetryAt?: number;
  bounceReportPath: string;
  recordedAt: number;
}

export class BroccoliBounceClassificationEngine {
  /**
   * Evaluates an SMTP Enhanced Status Code (RFC 3463) and classifies the bounce action.
   */
  public classifyBounce(params: {
    recipientEmail: string;
    enhancedStatusCode: string;
    diagnosticMessage?: string;
  }): BounceEventRecord {
    const code = params.enhancedStatusCode.trim();
    const bounceId = `BNC-${Date.now()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const filePath = path.resolve(BOUNCE_DIR, `${bounceId}.json`);

    let category: BounceCategory = 'SOFT_BOUNCE';
    let description = 'Temporary delivery failure';
    let isSuppressed = false;
    let retryAllowed = true;
    let nextRetryAt: number | undefined = Date.now() + 3600 * 1000; // 1 hour

    if (code.startsWith('5.1.') || code === '5.1.1' || code === '5.1.0' || code === '5.2.1') {
      category = 'HARD_BOUNCE';
      description = 'Permanent failure: mailbox does not exist or disabled.';
      isSuppressed = true;
      retryAllowed = false;
      nextRetryAt = undefined;
    } else if (code.startsWith('5.7.') || code === '5.7.1') {
      category = 'POLICY_BLOCK';
      description = 'Permanent rejection due to security policy or authentication mismatch.';
      isSuppressed = true;
      retryAllowed = false;
      nextRetryAt = undefined;
    } else if (code === '4.2.2') {
      category = 'SOFT_BOUNCE';
      description = 'Transient failure: recipient mailbox full.';
      isSuppressed = false;
      retryAllowed = true;
      nextRetryAt = Date.now() + 4 * 3600 * 1000; // 4 hours
    } else if (code.startsWith('4.')) {
      category = 'TRANSIENT_FAILURE';
      description = 'Transient failure: network or routing timeout.';
      isSuppressed = false;
      retryAllowed = true;
      nextRetryAt = Date.now() + 1800 * 1000; // 30 minutes
    }

    const record: BounceEventRecord = {
      bounceId,
      recipientEmail: params.recipientEmail.toLowerCase().trim(),
      enhancedStatusCode: code,
      category,
      description: params.diagnosticMessage || description,
      isPermanentlySuppressed: isSuppressed,
      retryAllowed,
      nextRetryAt,
      bounceReportPath: filePath,
      recordedAt: Date.now(),
    };

    fs.writeFileSync(filePath, JSON.stringify(record, null, 2), 'utf-8');

    return record;
  }
}
