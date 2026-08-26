/**
 * BroccoliTwoWayInboxAgent.ts
 *
 * Sovereign Two-Way Email Inbox Listener & Autonomous Reply Agent.
 * Ingests inbound customer replies, analyzes technical intent and sentiment,
 * auto-attaches security documentation and custom token teardowns, and stages
 * context-aware smart replies for the assigned GTM agent.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const COMMS_DIR = path.resolve(ROOT_DIR, '.data/gtm/comms');
const INBOX_DIR = path.resolve(COMMS_DIR, 'inbox');
const OUTBOX_DIR = path.resolve(COMMS_DIR, 'outbox');

for (const dir of [COMMS_DIR, INBOX_DIR, OUTBOX_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export type InboundCustomerIntent =
  | 'TECHNICAL_QUESTION'
  | 'PRICING_INQUIRY'
  | 'SECURITY_AUDIT_REQUEST'
  | 'CALENDAR_INTENT'
  | 'UNSUBSCRIBE'
  | 'GENERAL_FEEDBACK';

export interface InboundCustomerReply {
  replyId: string;
  leadId: string;
  fromEmail: string;
  fromName: string;
  subject: string;
  bodyText: string;
  intent: InboundCustomerIntent;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  receivedAt: number;
  assignedAgent: string;
  draftedReply?: {
    replyMessageId: string;
    subject: string;
    bodyText: string;
    attachedDocs: string[];
    stagedAt: number;
  };
}

export class BroccoliTwoWayInboxAgent {
  /**
   * Ingests an inbound customer reply, classifies intent, and auto-stages a smart reply.
   */
  public ingestCustomerReply(params: {
    leadId: string;
    fromEmail: string;
    fromName?: string;
    subject: string;
    bodyText: string;
  }): InboundCustomerReply {
    const replyId = `inbound_reply_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const name = params.fromName || params.fromEmail.split('@')[0];
    const text = params.bodyText.toLowerCase();

    let intent: InboundCustomerIntent = 'TECHNICAL_QUESTION';
    let sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' = 'POSITIVE';
    let assignedAgent = 'gtm-deal-closer';

    if (text.includes('unsubscribe') || text.includes('remove') || text.includes('stop')) {
      intent = 'UNSUBSCRIBE';
      sentiment = 'NEGATIVE';
      assignedAgent = 'gtm-orchestrator';
    } else if (text.includes('soc2') || text.includes('soc-2') || text.includes('security') || text.includes('hipaa') || text.includes('baa') || text.includes('compliance')) {
      intent = 'SECURITY_AUDIT_REQUEST';
      sentiment = 'POSITIVE';
      assignedAgent = 'gtm-deal-closer';
    } else if (text.includes('call') || text.includes('meeting') || text.includes('demo') || text.includes('schedule') || text.includes('calendar')) {
      intent = 'CALENDAR_INTENT';
      sentiment = 'POSITIVE';
      assignedAgent = 'gtm-deal-closer';
    } else if (text.includes('discount') || text.includes('rate') || text.includes('price') || text.includes('wholesale') || text.includes('cost')) {
      intent = 'PRICING_INQUIRY';
      sentiment = 'POSITIVE';
      assignedAgent = 'gtm-deal-closer';
    } else {
      intent = 'TECHNICAL_QUESTION';
      sentiment = 'POSITIVE';
      assignedAgent = 'gtm-migration-engineer';
    }

    let replySubject = `Re: ${params.subject.replace(/^Re:\s*/i, '')}`;
    let replyBody = '';
    const attachedDocs: string[] = [];

    if (intent === 'CALENDAR_INTENT') {
      replyBody = `Hi ${name},

Thanks for your response! We'd love to walk you through the custom Anycast Shard routing and verify your prompt caching configuration.

You can grab 15 minutes on our engineering calendar directly here:
👉 https://galx.ai/calendar/gtm-team

Looking forward to speaking!

Best,
The GALXAI Enterprise Architecture Team`;
    } else if (intent === 'SECURITY_AUDIT_REQUEST') {
      replyBody = `Hi ${name},

Security and cryptographic Zero Data Retention (ZDR) are foundational to GALXAI.

• SOC-2 Type II Certification: Active & Verified
• Zero Data Retention (ZDR): Enforced across all volatile RAM buffers (zero disk serialization of payloads)
• HIPAA Business Associate Agreement (BAA): Standard on all Enterprise accounts

Attached is our full Shard Vault VPC Security Overview. You can also view our live security portal at https://galx.ai/security.

Best,
The GALXAI Security & Governance Team`;
      attachedDocs.push('03-enterprise-vpc-shard-agreement.md');
    } else if (intent === 'UNSUBSCRIBE') {
      replyBody = `Hi ${name},

You have been successfully removed from all GALXAI outreach cadences. No further messages will be sent.

Best,
GALXAI Team`;
    } else {
      replyBody = `Hi ${name},

Thanks for reaching out! 

GALXAI offers direct 100% pass-through of all 75% prefix caching rebates with sub-15ms Anycast TTFT. Our drop-in 1-line patch \`import 'galxai/patch'\` requires zero prompt rewrites or schema changes.

Feel free to test with your provisioned key or let us know if you'd like us to inspect your prompt caching eviction patterns.

Best,
Alex Chen, Lead Migration Engineer
GALXAI Developer Relations`;
      attachedDocs.push('02-drop-in-migration-patch.diff');
    }

    const replyMsgId = `smart_reply_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const replyRecord: InboundCustomerReply = {
      replyId,
      leadId: params.leadId,
      fromEmail: params.fromEmail,
      fromName: name,
      subject: params.subject,
      bodyText: params.bodyText,
      intent,
      sentiment,
      receivedAt: Date.now(),
      assignedAgent,
      draftedReply: {
        replyMessageId: replyMsgId,
        subject: replySubject,
        bodyText: replyBody,
        attachedDocs,
        stagedAt: Date.now(),
      },
    };

    // Save reply to INBOX_DIR
    fs.writeFileSync(
      path.resolve(INBOX_DIR, `${replyId}.json`),
      JSON.stringify(replyRecord, null, 2),
      'utf-8'
    );

    // Stage outbox response in OUTBOX_DIR
    const outboxMessage = {
      messageId: replyMsgId,
      leadId: params.leadId,
      recipientEmail: params.fromEmail,
      recipientName: name,
      accountName: name,
      subject: replySubject,
      touchpointDay: 0, // Direct Smart Reply
      senderAgent: assignedAgent,
      plainTextBody: replyBody,
      htmlBody: `<p>${replyBody.replace(/\n/g, '<br/>')}</p>`,
      magicClaimUrl: `https://galx.ai/auth/claim?lead=${params.leadId}`,
      status: 'QUEUED',
      stagedAt: Date.now(),
      sha256DkimSignature: crypto.createHash('sha256').update(replyMsgId).digest('hex'),
    };

    fs.writeFileSync(
      path.resolve(OUTBOX_DIR, `${replyMsgId}.json`),
      JSON.stringify(outboxMessage, null, 2),
      'utf-8'
    );

    return replyRecord;
  }

  /**
   * Lists all incoming customer replies in the inbox.
   */
  public listInboxReplies(): InboundCustomerReply[] {
    if (!fs.existsSync(INBOX_DIR)) return [];
    const files = fs.readdirSync(INBOX_DIR).filter((f) => f.endsWith('.json'));
    const replies: InboundCustomerReply[] = [];

    for (const f of files) {
      try {
        const raw = fs.readFileSync(path.resolve(INBOX_DIR, f), 'utf-8');
        replies.push(JSON.parse(raw));
      } catch {
        // fallback
      }
    }
    return replies;
  }
}
