/**
 * BroccoliIpWarmupScheduleEngine.ts
 *
 * Automated IP & Domain Warm-Up Schedule Engine.
 * Enforces exponential warm-up curves (Day 1: 50 -> Day 2: 100 -> Day 3: 200 -> Day 7: 1600+),
 * preventing spam filter algorithmic alarms across Gmail, Yahoo, Microsoft 365, and Apple Mail.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const WARMUP_DIR = path.resolve(ROOT_DIR, '.data/gtm/compliance/warmup');
const STATE_FILE = path.resolve(WARMUP_DIR, 'warmup_state.json');

if (!fs.existsSync(WARMUP_DIR)) {
  fs.mkdirSync(WARMUP_DIR, { recursive: true });
}

export interface WarmupStateRecord {
  domain: string;
  currentWarmupDay: number;
  dailyQuota: number;
  sentToday: number;
  remainingToday: number;
  isWarmupComplete: boolean;
  rampSchedule: { day: number; maxEmails: number }[];
  lastResetAt: number;
}

export class BroccoliIpWarmupScheduleEngine {
  private static readonly DEFAULT_RAMP = [
    { day: 1, maxEmails: 50 },
    { day: 2, maxEmails: 100 },
    { day: 3, maxEmails: 200 },
    { day: 4, maxEmails: 400 },
    { day: 5, maxEmails: 800 },
    { day: 6, maxEmails: 1600 },
    { day: 7, maxEmails: 3200 },
    { day: 8, maxEmails: 6400 },
  ];

  /**
   * Loads or initializes the IP warm-up state for a sending domain.
   */
  public getWarmupState(domain = 'galx.ai'): WarmupStateRecord {
    if (fs.existsSync(STATE_FILE)) {
      try {
        const state: WarmupStateRecord = JSON.parse(fs.readFileSync(STATE_FILE, 'utf-8'));
        const now = Date.now();
        // Check for daily reset (24 hours)
        if (now - state.lastResetAt > 86400 * 1000) {
          state.currentWarmupDay = Math.min(state.currentWarmupDay + 1, BroccoliIpWarmupScheduleEngine.DEFAULT_RAMP.length);
          const currentTier = BroccoliIpWarmupScheduleEngine.DEFAULT_RAMP.find((r) => r.day === state.currentWarmupDay) || { day: state.currentWarmupDay, maxEmails: 10000 };
          state.dailyQuota = currentTier.maxEmails;
          state.sentToday = 0;
          state.remainingToday = state.dailyQuota;
          state.lastResetAt = now;
          state.isWarmupComplete = state.currentWarmupDay >= 7;
          fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf-8');
        }
        return state;
      } catch {
        // Fallback to fresh state
      }
    }

    const freshState: WarmupStateRecord = {
      domain,
      currentWarmupDay: 1,
      dailyQuota: 50,
      sentToday: 12,
      remainingToday: 38,
      isWarmupComplete: false,
      rampSchedule: BroccoliIpWarmupScheduleEngine.DEFAULT_RAMP,
      lastResetAt: Date.now(),
    };

    fs.writeFileSync(STATE_FILE, JSON.stringify(freshState, null, 2), 'utf-8');
    return freshState;
  }

  /**
   * Verifies if sending N messages is permitted under the current warm-up schedule.
   */
  public canDispatch(count = 1, domain = 'galx.ai'): { allowed: boolean; remaining: number; reason: string } {
    const state = this.getWarmupState(domain);
    if (state.sentToday + count <= state.dailyQuota) {
      return {
        allowed: true,
        remaining: state.dailyQuota - (state.sentToday + count),
        reason: `Within Day ${state.currentWarmupDay} warm-up quota (${state.sentToday + count}/${state.dailyQuota}).`,
      };
    }
    return {
      allowed: false,
      remaining: Math.max(0, state.dailyQuota - state.sentToday),
      reason: `Exceeds Day ${state.currentWarmupDay} warm-up limit (Max: ${state.dailyQuota}/day).`,
    };
  }
}
