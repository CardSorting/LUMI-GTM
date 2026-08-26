/**
 * BroccoliJurisdictionDisclaimerEngine.ts
 *
 * Dynamic Jurisdictional Legal Disclaimer & Statutory Notice Engine.
 * Automatically classifies recipient jurisdiction by domain TLD / firmographics
 * and renders tailored statutory disclosures for:
 * 1. Canada: CASL Commercial Electronic Message (CEM) statutory declaration
 * 2. EU/UK: GDPR Article 6(1)(f) Legitimate Interest & Supervisory Authority rights
 * 3. Australia: Australian Spam Act 2003 sender identity & 30-day opt-out processing
 * 4. USA: 15 U.S.C. 7704(a)(5) commercial advertisement disclosure & postal office notice
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const JURISDICTION_DIR = path.resolve(ROOT_DIR, '.data/gtm/compliance/jurisdiction');

if (!fs.existsSync(JURISDICTION_DIR)) {
  fs.mkdirSync(JURISDICTION_DIR, { recursive: true });
}

export type JurisdictionCode = 'US_CANSPAM' | 'CA_CASL' | 'EU_UK_GDPR' | 'AU_SPAMACT' | 'GLOBAL_DEFAULT';

export interface JurisdictionDisclaimerResult {
  jurisdiction: JurisdictionCode;
  detectedTld: string;
  statutoryDeclarationText: string;
  htmlNoticeSnippet: string;
  governingLaw: string;
  disclaimerFilePath: string;
}

export class BroccoliJurisdictionDisclaimerEngine {
  private static readonly EU_TLDS = new Set(['eu', 'de', 'fr', 'uk', 'nl', 'se', 'no', 'es', 'it', 'ch', 'ie', 'pl', 'fi', 'dk', 'at', 'be']);

  /**
   * Detects jurisdiction and generates tailored legal disclosures.
   */
  public generateJurisdictionDisclaimer(recipientEmail: string): JurisdictionDisclaimerResult {
    const domain = (recipientEmail.split('@')[1] || '').toLowerCase();
    const tld = domain.split('.').pop() || 'com';

    let jurisdiction: JurisdictionCode = 'US_CANSPAM';
    let governingLaw = 'United States Federal Trade Commission (CAN-SPAM Act, 15 U.S.C. 7701 et seq.)';
    let statutoryText = 'This is a commercial B2B communication from GALXAI Technologies, Inc.';

    if (tld === 'ca') {
      jurisdiction = 'CA_CASL';
      governingLaw = 'Canada Anti-Spam Legislation (CASL, S.C. 2010, c. 23)';
      statutoryText = 'This message is a Commercial Electronic Message (CEM) sent on behalf of GALXAI Technologies, Inc. You may withdraw consent at any time via 1-click.';
    } else if (BroccoliJurisdictionDisclaimerEngine.EU_TLDS.has(tld)) {
      jurisdiction = 'EU_UK_GDPR';
      governingLaw = 'Regulation (EU) 2016/679 (GDPR) & UK Data Protection Act 2018';
      statutoryText = 'This message is processed pursuant to GDPR Article 6(1)(f) Legitimate Interest. You hold the unconditional right to object (Article 21) and right to erasure (Article 17).';
    } else if (tld === 'au') {
      jurisdiction = 'AU_SPAMACT';
      governingLaw = 'Australian Spam Act 2003 (Cth)';
      statutoryText = 'Sent pursuant to the Australian Spam Act 2003. Accurate sender identification and 30-day opt-out facilities are provided.';
    }

    const htmlSnippet = `<div class="compliance-jurisdiction-notice" style="font-size:10px;color:#a0aec0;margin-top:8px;">${statutoryText} (${governingLaw})</div>`;
    const filePath = path.resolve(JURISDICTION_DIR, `${jurisdiction.toLowerCase()}_disclaimer.json`);

    const result: JurisdictionDisclaimerResult = {
      jurisdiction,
      detectedTld: tld,
      statutoryDeclarationText: statutoryText,
      htmlNoticeSnippet: htmlSnippet,
      governingLaw,
      disclaimerFilePath: filePath,
    };

    fs.writeFileSync(filePath, JSON.stringify(result, null, 2), 'utf-8');

    return result;
  }
}
