/**
 * BroccoliVisualAuditSynthesizer.ts
 *
 * Visual Architecture & Latency Flamegraph Synthesizer.
 * Generates dynamic SVG flamegraphs, spend delta badges, and architecture diagrams
 * that embed cleanly into enterprise deal rooms and rich HTML mime outreach.
 */

export class BroccoliVisualAuditSynthesizer {
  /**
   * Synthesizes an SVG TTFT latency and cost comparison flamegraph.
   */
  public generateLatencyFlamegraphSvg(params: {
    companyName: string;
    directTtftMs: number;
    galxaiTtftMs: number;
    annualSavingsUsd: number;
  }): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 240" width="100%" height="240" style="background:#090d16; border-radius:12px; font-family:Inter,system-ui,sans-serif;">
  <defs>
    <linearGradient id="galxGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>
    <linearGradient id="retailGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f43f5e"/>
      <stop offset="100%" stop-color="#fb7185"/>
    </linearGradient>
  </defs>

  <!-- Title & Metadata -->
  <text x="24" y="36" fill="#f8fafc" font-size="16" font-weight="700">⚡ Latency & Spend Teardown: ${params.companyName}</text>
  <text x="24" y="56" fill="#94a3b8" font-size="12">Sub-15ms Anycast Edge Routing vs Direct Retail Gateway</text>

  <!-- Retail Bar -->
  <text x="24" y="96" fill="#e2e8f0" font-size="13" font-weight="600">Direct Retail LLM Gateway</text>
  <rect x="24" y="106" width="550" height="28" rx="6" fill="url(#retailGrad)" opacity="0.85"/>
  <text x="585" y="125" fill="#fda4af" font-size="13" font-weight="700">${params.directTtftMs}ms TTFT</text>

  <!-- GALXAI Wholesale Bar -->
  <text x="24" y="166" fill="#e2e8f0" font-size="13" font-weight="600">GALXAI Wholesale Anycast (+Prompt Caching)</text>
  <rect x="24" y="176" width="${Math.max(30, Math.round((params.galxaiTtftMs / params.directTtftMs) * 550))}" height="28" rx="6" fill="url(#galxGrad)"/>
  <text x="${Math.max(70, Math.round((params.galxaiTtftMs / params.directTtftMs) * 550) + 35)}" y="195" fill="#38bdf8" font-size="13" font-weight="700">${params.galxaiTtftMs}ms TTFT (-${Math.round((1 - params.galxaiTtftMs / params.directTtftMs) * 100)}%)</text>

  <!-- Annual Savings Badge -->
  <rect x="520" y="16" width="156" height="32" rx="16" fill="#064e3b" stroke="#059669" stroke-width="1"/>
  <text x="598" y="37" fill="#34d399" font-size="12" font-weight="700" text-anchor="middle">-$${params.annualSavingsUsd.toLocaleString()}/yr Net</text>
</svg>`;
  }
}
