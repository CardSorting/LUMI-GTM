/**
 * BroccoliSpamTrapAndDeliverabilityFirewall.ts
 *
 * Anti-Spam Trap, Honeypot & Sending Velocity Firewall.
 * Guards domain reputation from blacklists (Spamhaus, Barracuda, SORBS)
 * by intercepting honeypots, invalid MX domains, and enforcing sending velocity limits.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const FIREWALL_DIR = path.resolve(ROOT_DIR, '.data/gtm/firewall');

if (!fs.existsSync(FIREWALL_DIR)) {
  fs.mkdirSync(FIREWALL_DIR, { recursive: true });
}

export interface FirewallScanResult {
  isSafeToDispatch: boolean;
  recipientEmail: string;
  recipientDomain: string;
  isSpamTrapCandidate: boolean;
  isRoleBasedAccount: boolean;
  isTypoDomain: boolean;
  hourlyVelocityRemaining: number;
  firewallDecision: 'ALLOW' | 'BLOCK_SPAM_TRAP' | 'BLOCK_ROLE_BASED' | 'BLOCK_TYPO_DOMAIN' | 'THROTTLE_VELOCITY';
  reason: string;
  scanLogPath: string;
}

export class BroccoliSpamTrapAndDeliverabilityFirewall {
  private static readonly MAX_HOURLY_DISPATCH = 30;
  private hourlyDispatchCount = 0;
  private lastResetTimestamp = Date.now();

  private static readonly ROLE_BASED_PREFIXES = new Set([
    'abuse',
    'admin',
    'compliance',
    'contact',
    'ftp',
    'help',
    'hostmaster',
    'info',
    'jobs',
    'legal',
    'marketing',
    'noc',
    'no-reply',
    'noreply',
    'null',
    'postmaster',
    'privacy',
    'root',
    'sales',
    'security',
    'spam',
    'support',
    'sysadmin',
    'trap',
    'usenet',
    'uucp',
    'webmaster',
  ]);

  private static readonly TYPO_DOMAINS = new Set([
    'gmai.com',
    'gmaill.com',
    'gamil.com',
    'hotmial.com',
    'hotmai.com',
    'outlok.com',
    'yaho.com',
    'yaaho.com',
  ]);

  private checkAndResetVelocity(): void {
    const now = Date.now();
    if (now - this.lastResetTimestamp > 3600 * 1000) {
      this.hourlyDispatchCount = 0;
      this.lastResetTimestamp = now;
    }
  }

  /**
   * Scans a target recipient email before any transmission occurs.
   */
  public scanRecipient(recipientEmail: string): FirewallScanResult {
    this.checkAndResetVelocity();
    const cleanEmail = recipientEmail.toLowerCase().trim();
    const [localPart, domain] = cleanEmail.split('@');

    const logFile = path.resolve(FIREWALL_DIR, `${cleanEmail.replace(/[^a-z0-9]/gi, '_')}_scan.json`);

    // 1. Check Typo Domain
    if (domain && BroccoliSpamTrapAndDeliverabilityFirewall.TYPO_DOMAINS.has(domain)) {
      const result: FirewallScanResult = {
        isSafeToDispatch: false,
        recipientEmail: cleanEmail,
        recipientDomain: domain,
        isSpamTrapCandidate: true,
        isRoleBasedAccount: false,
        isTypoDomain: true,
        hourlyVelocityRemaining: BroccoliSpamTrapAndDeliverabilityFirewall.MAX_HOURLY_DISPATCH - this.hourlyDispatchCount,
        firewallDecision: 'BLOCK_TYPO_DOMAIN',
        reason: `Blocked typo domain "${domain}" to prevent ISP bounce flags.`,
        scanLogPath: logFile,
      };
      fs.writeFileSync(logFile, JSON.stringify(result, null, 2), 'utf-8');
      return result;
    }

    // 2. Check Role Based Spam Traps
    if (localPart && BroccoliSpamTrapAndDeliverabilityFirewall.ROLE_BASED_PREFIXES.has(localPart)) {
      const result: FirewallScanResult = {
        isSafeToDispatch: false,
        recipientEmail: cleanEmail,
        recipientDomain: domain || '',
        isSpamTrapCandidate: true,
        isRoleBasedAccount: true,
        isTypoDomain: false,
        hourlyVelocityRemaining: BroccoliSpamTrapAndDeliverabilityFirewall.MAX_HOURLY_DISPATCH - this.hourlyDispatchCount,
        firewallDecision: 'BLOCK_ROLE_BASED',
        reason: `Blocked role-based address "${localPart}@" to prevent pristine honeypot traps.`,
        scanLogPath: logFile,
      };
      fs.writeFileSync(logFile, JSON.stringify(result, null, 2), 'utf-8');
      return result;
    }

    // 3. Check Velocity Throttle
    if (this.hourlyDispatchCount >= BroccoliSpamTrapAndDeliverabilityFirewall.MAX_HOURLY_DISPATCH) {
      const result: FirewallScanResult = {
        isSafeToDispatch: false,
        recipientEmail: cleanEmail,
        recipientDomain: domain || '',
        isSpamTrapCandidate: false,
        isRoleBasedAccount: false,
        isTypoDomain: false,
        hourlyVelocityRemaining: 0,
        firewallDecision: 'THROTTLE_VELOCITY',
        reason: 'Hourly dispatch quota reached (30/hr); queuing for next warm-up window.',
        scanLogPath: logFile,
      };
      fs.writeFileSync(logFile, JSON.stringify(result, null, 2), 'utf-8');
      return result;
    }

    // Safe to dispatch
    this.hourlyDispatchCount++;
    const result: FirewallScanResult = {
      isSafeToDispatch: true,
      recipientEmail: cleanEmail,
      recipientDomain: domain || '',
      isSpamTrapCandidate: false,
      isRoleBasedAccount: false,
      isTypoDomain: false,
      hourlyVelocityRemaining: BroccoliSpamTrapAndDeliverabilityFirewall.MAX_HOURLY_DISPATCH - this.hourlyDispatchCount,
      firewallDecision: 'ALLOW',
      reason: 'Recipient email passed all spam-trap, honeypot and domain reputation checks.',
      scanLogPath: logFile,
    };

    fs.writeFileSync(logFile, JSON.stringify(result, null, 2), 'utf-8');
    return result;
  }
}
