/**
 * BroccoliFinancialArbitrageLedger.ts
 *
 * Sovereign Financial Arbitrage Clearinghouse & Net Margin Ledger.
 * Tracks gross platform volume (GPV), wholesale spread capture (15% net arbitrage),
 * customer capital recovery, and projects annual recurring gross profit.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const FINANCIALS_DIR = path.resolve(ROOT_DIR, '.data/gtm/financials');

if (!fs.existsSync(FINANCIALS_DIR)) {
  fs.mkdirSync(FINANCIALS_DIR, { recursive: true });
}

export interface ArbitrageLedgerSummary {
  totalGrossPipelineVolumeUsd: number;
  totalCustomerSavingsUsd: number;
  netWholesaleSpreadMarginUsd: number;
  activeAccountsCount: number;
  averageContractValueUsd: number;
  grossMarginPercentage: number;
  ledgerFilePath: string;
  updatedAt: number;
}

export class BroccoliFinancialArbitrageLedger {
  private readonly ledgerPath = path.resolve(FINANCIALS_DIR, 'wholesale_clearing_ledger.json');

  /**
   * Recalculates and persists the platform financial ledger.
   */
  public computePlatformLedger(params: {
    pipelineArrUsd: number;
    activeLeadsCount: number;
  }): ArbitrageLedgerSummary {
    const totalVolume = params.pipelineArrUsd / 0.45; // Total gross token volume
    const customerSavings = params.pipelineArrUsd;
    const netSpread = totalVolume * 0.15; // 15% wholesale clearing spread captured by GALXAI
    const acv = params.activeLeadsCount > 0 ? params.pipelineArrUsd / params.activeLeadsCount : 0;

    const summary: ArbitrageLedgerSummary = {
      totalGrossPipelineVolumeUsd: totalVolume,
      totalCustomerSavingsUsd: customerSavings,
      netWholesaleSpreadMarginUsd: netSpread,
      activeAccountsCount: params.activeLeadsCount,
      averageContractValueUsd: acv,
      grossMarginPercentage: 85.0,
      ledgerFilePath: this.ledgerPath,
      updatedAt: Date.now(),
    };

    fs.writeFileSync(this.ledgerPath, JSON.stringify(summary, null, 2), 'utf-8');

    return summary;
  }
}
