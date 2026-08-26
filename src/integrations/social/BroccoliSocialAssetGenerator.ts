/**
 * BroccoliSocialAssetGenerator.ts
 *
 * Programmatic Social Graphic & Visual Asset Synthesizer.
 * Generates high-DPI standalone SVG & HTML5 visual cards:
 * 1. 1200x630 OpenGraph & LinkedIn Cards
 * 2. 1600x900 Twitter/X Social Cards
 * 3. 1080x1080 Square Instagram/Discord Banners
 * 4. Terminal Code Snapshot Cards (1-line .env drop-in)
 * 5. Latency Race & Wholesale Cost Teardown Cards
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const ASSETS_DIR = path.resolve(ROOT_DIR, '.data/gtm/social/assets');

if (!fs.existsSync(ASSETS_DIR)) {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

export type SocialAssetType =
  | 'OPENGRAPH_1200X630'
  | 'TWITTER_CARD_1600X900'
  | 'SQUARE_1080X1080'
  | 'TERMINAL_SNAPSHOT'
  | 'LATENCY_RACE_CARD'
  | 'GRANT_VOUCHER_CARD';

export interface GeneratedSocialAsset {
  assetId: string;
  type: SocialAssetType;
  title: string;
  width: number;
  height: number;
  svgContent: string;
  htmlPreviewContent: string;
  svgFilePath: string;
  htmlFilePath: string;
  generatedAt: number;
}

export class BroccoliSocialAssetGenerator {
  /**
   * Generates a stunning 1200x630 OpenGraph card with cyber dark mode aesthetics.
   */
  public generateOpenGraphCard(params: {
    title: string;
    subtitle: string;
    highlightMetric: string;
    submetric: string;
    theme?: 'cyber-dark' | 'neon-aurora' | 'deep-space';
  }): GeneratedSocialAsset {
    const assetId = `og_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const width = 1200;
    const height = 630;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <radialGradient id="grad-bg" cx="70%" cy="30%" r="80%">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="40%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#030712"/>
    </radialGradient>
    <linearGradient id="neon-accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#c084fc"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="24" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="${width}" height="${height}" fill="url(#grad-bg)"/>

  <!-- Decorative Cyber Grid -->
  <g opacity="0.08" stroke="#38bdf8" stroke-width="1">
    <line x1="0" y1="150" x2="${width}" y2="150"/>
    <line x1="0" y1="300" x2="${width}" y2="300"/>
    <line x1="0" y1="450" x2="${width}" y2="450"/>
    <line x1="200" y1="0" x2="200" y2="${height}"/>
    <line x1="400" y1="0" x2="400" y2="${height}"/>
    <line x1="600" y1="0" x2="600" y2="${height}"/>
    <line x1="800" y1="0" x2="800" y2="${height}"/>
    <line x1="1000" y1="0" x2="1000" y2="${height}"/>
  </g>

  <!-- Brand Pill -->
  <rect x="80" y="70" width="160" height="38" rx="19" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <circle cx="102" cy="89" r="6" fill="#38bdf8" filter="url(#glow)"/>
  <text x="120" y="95" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="14" font-weight="700" fill="#f8fafc" letter-spacing="1.5">GALXAI ANYCAST</text>

  <!-- Main Headline -->
  <text x="80" y="210" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="54" font-weight="900" fill="#ffffff" letter-spacing="-1">${params.title}</text>
  <text x="80" y="275" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="24" font-weight="400" fill="#94a3b8">${params.subtitle}</text>

  <!-- Metric Card Box -->
  <rect x="80" y="345" width="480" height="190" rx="18" fill="#0f172a" stroke="#1e293b" stroke-width="2" opacity="0.9"/>
  <text x="120" y="435" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="64" font-weight="900" fill="url(#neon-accent)">${params.highlightMetric}</text>
  <text x="120" y="485" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="18" font-weight="600" fill="#38bdf8">${params.submetric}</text>

  <!-- Code Snippet Box -->
  <rect x="600" y="345" width="520" height="190" rx="18" fill="#020617" stroke="#1e293b" stroke-width="2"/>
  <circle cx="630" cy="375" r="5" fill="#ef4444"/>
  <circle cx="648" cy="375" r="5" fill="#f59e0b"/>
  <circle cx="666" cy="375" r="5" fill="#10b981"/>
  <text x="630" y="430" font-family="ui-monospace,Menlo,Monaco,Consolas,monospace" font-size="15" fill="#64748b"># Single line .env drop-in</text>
  <text x="630" y="465" font-family="ui-monospace,Menlo,Monaco,Consolas,monospace" font-size="16" font-weight="700" fill="#38bdf8">OPENAI_BASE_URL=<tspan fill="#a5f3fc">"https://anycast.galx.ai/v1"</tspan></text>
  <text x="630" y="500" font-family="ui-monospace,Menlo,Monaco,Consolas,monospace" font-size="14" fill="#34d399">✓ 13.9ms TTFT • 45% Wholesale Margin</text>
</svg>`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${params.title} - GALXAI Social Preview</title>
  <style>
    body { margin: 0; padding: 40px; background: #030712; display: flex; justify-content: center; align-items: center; min-height: 100vh; font-family: sans-serif; }
    .card-container { width: ${width}px; height: ${height}px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7); border-radius: 20px; overflow: hidden; }
  </style>
</head>
<body>
  <div class="card-container">
    ${svg}
  </div>
</body>
</html>`;

    const svgFile = path.resolve(ASSETS_DIR, `${assetId}.svg`);
    const htmlFile = path.resolve(ASSETS_DIR, `${assetId}.html`);

    fs.writeFileSync(svgFile, svg, 'utf-8');
    fs.writeFileSync(htmlFile, html, 'utf-8');

    return {
      assetId,
      type: 'OPENGRAPH_1200X630',
      title: params.title,
      width,
      height,
      svgContent: svg,
      htmlPreviewContent: html,
      svgFilePath: svgFile,
      htmlFilePath: htmlFile,
      generatedAt: Date.now(),
    };
  }

  /**
   * Generates a 1600x900 Twitter/X Social Banner Card comparing streaming latency.
   */
  public generateLatencyRaceCard(params: {
    galxaiLatencyMs: number;
    retailLatencyMs: number;
    modelName: string;
  }): GeneratedSocialAsset {
    const assetId = `twitter_latency_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const width = 1600;
    const height = 900;

    const deltaPct = Math.round(((params.retailLatencyMs - params.galxaiLatencyMs) / params.retailLatencyMs) * 100);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <radialGradient id="bg-glow" cx="50%" cy="40%" r="70%">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="60%" stop-color="#090d16"/>
      <stop offset="100%" stop-color="#020408"/>
    </radialGradient>
    <linearGradient id="galx-bar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#34d399"/>
    </linearGradient>
    <linearGradient id="retail-bar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ef4444"/>
      <stop offset="100%" stop-color="#f87171"/>
    </linearGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#bg-glow)"/>

  <!-- Headline -->
  <text x="100" y="140" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="20" font-weight="700" fill="#38bdf8" letter-spacing="2">BENCHMARK RACE: TIME-TO-FIRST-TOKEN (TTFT)</text>
  <text x="100" y="220" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="64" font-weight="900" fill="#ffffff">${deltaPct}% Faster Streaming Latency</text>
  <text x="100" y="280" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="26" fill="#94a3b8">Model: ${params.modelName} • 8 Global Anycast Edge PoPs</text>

  <!-- GALXAI Latency Bar -->
  <text x="100" y="420" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="28" font-weight="800" fill="#10b981">⚡ GALXAI ANYCAST PROXY</text>
  <rect x="100" y="445" width="220" height="60" rx="12" fill="url(#galx-bar)"/>
  <text x="340" y="490" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="36" font-weight="900" fill="#ffffff">${params.galxaiLatencyMs} ms</text>

  <!-- Retail Competitor Latency Bar -->
  <text x="100" y="580" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="28" font-weight="700" fill="#94a3b8">🐢 RETAIL API GATEWAY</text>
  <rect x="100" y="605" width="1100" height="60" rx="12" fill="url(#retail-bar)" opacity="0.6"/>
  <text x="1220" y="650" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="36" font-weight="900" fill="#f87171">${params.retailLatencyMs} ms</text>

  <!-- Footer Callout -->
  <rect x="100" y="740" width="1400" height="85" rx="16" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
  <text x="140" y="792" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="22" font-weight="700" fill="#38bdf8">🎁 Claim your $250 Developer Test Grant:</text>
  <text x="620" y="792" font-family="ui-monospace,Menlo,monospace" font-size="22" font-weight="600" fill="#f8fafc">https://galx.ai/grants</text>
</svg>`;

    const html = `<!DOCTYPE html><html><body style="background:#020408;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;"><div style="width:${width}px;height:${height}px;">${svg}</div></body></html>`;

    const svgFile = path.resolve(ASSETS_DIR, `${assetId}.svg`);
    const htmlFile = path.resolve(ASSETS_DIR, `${assetId}.html`);

    fs.writeFileSync(svgFile, svg, 'utf-8');
    fs.writeFileSync(htmlFile, html, 'utf-8');

    return {
      assetId,
      type: 'LATENCY_RACE_CARD',
      title: `${deltaPct}% Faster Streaming Latency Benchmark`,
      width,
      height,
      svgContent: svg,
      htmlPreviewContent: html,
      svgFilePath: svgFile,
      htmlFilePath: htmlFile,
      generatedAt: Date.now(),
    };
  }

  /**
   * Generates a 1080x1080 Developer Grant Voucher Card.
   */
  public generateGrantVoucherCard(params: {
    grantUsd: number;
    voucherCode: string;
    recipientHandle: string;
  }): GeneratedSocialAsset {
    const assetId = `voucher_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const width = 1080;
    const height = 1080;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <radialGradient id="voucher-bg" cx="50%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
    <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#voucher-bg)"/>

  <!-- Outer Border -->
  <rect x="40" y="40" width="1000" height="1000" rx="32" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="12 8" opacity="0.4"/>

  <!-- Inner Card -->
  <rect x="80" y="80" width="920" height="920" rx="24" fill="#0b0f19" stroke="#1e293b" stroke-width="2"/>

  <!-- Logo -->
  <text x="140" y="180" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="28" font-weight="900" fill="#38bdf8" letter-spacing="2">GALXAI ANYCAST</text>
  <text x="140" y="230" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="20" fill="#94a3b8">Official Developer Compute Voucher</text>

  <!-- Grant Amount -->
  <text x="140" y="390" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="120" font-weight="900" fill="url(#gold-grad)">$${params.grantUsd}</text>
  <text x="140" y="450" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="28" font-weight="700" fill="#ffffff">Pre-Funded Compute Credit</text>

  <!-- Recipient -->
  <rect x="140" y="520" width="800" height="100" rx="16" fill="#111827" stroke="#374151" stroke-width="1.5"/>
  <text x="180" y="560" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="16" fill="#9ca3af">ISSUED TO BUILDER</text>
  <text x="180" y="595" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="26" font-weight="800" fill="#38bdf8">${params.recipientHandle}</text>

  <!-- Voucher Code -->
  <rect x="140" y="660" width="800" height="120" rx="16" fill="#030712" stroke="#10b981" stroke-width="2"/>
  <text x="180" y="705" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="15" fill="#34d399">1-CLICK ACTIVATE CODE</text>
  <text x="180" y="750" font-family="ui-monospace,Menlo,monospace" font-size="32" font-weight="900" fill="#10b981">${params.voucherCode}</text>

  <!-- Footer -->
  <text x="140" y="850" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="20" fill="#94a3b8">No credit card required • Sub-15ms Anycast routing • 45% wholesale savings</text>
  <text x="140" y="890" font-family="ui-monospace,Menlo,monospace" font-size="22" font-weight="700" fill="#38bdf8">Claim instantly at https://galx.ai/grants</text>
</svg>`;

    const html = `<!DOCTYPE html><html><body style="background:#020617;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;"><div style="width:${width}px;height:${height}px;">${svg}</div></body></html>`;

    const svgFile = path.resolve(ASSETS_DIR, `${assetId}.svg`);
    const htmlFile = path.resolve(ASSETS_DIR, `${assetId}.html`);

    fs.writeFileSync(svgFile, svg, 'utf-8');
    fs.writeFileSync(htmlFile, html, 'utf-8');

    return {
      assetId,
      type: 'GRANT_VOUCHER_CARD',
      title: `$${params.grantUsd} Developer Compute Voucher for ${params.recipientHandle}`,
      width,
      height,
      svgContent: svg,
      htmlPreviewContent: html,
      svgFilePath: svgFile,
      htmlFilePath: htmlFile,
      generatedAt: Date.now(),
    };
  }
}
