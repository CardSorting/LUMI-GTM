---
name: gtm-lead-scanner
description: "Scans repository dependencies, inspects OpenAI SDK usage patterns, calculates wholesale migration savings, and synthesizes drop-in galxai/patch PR diffs."
category: prospecting
tier: sovereign
version: 1.0.0
---

# GTM Lead Scanner & Codemod Synthesizer

Autonomous scanner for detecting OpenAI/Anthropic/Vercel AI SDK dependencies in target repositories and synthesizing zero-risk `import 'galxai/patch'` migration proposals.

## 📋 Execution Protocol
1. **Dependency Ingestion**: Scan `package.json`, `requirements.txt`, or `pyproject.toml` for `openai`, `@ai-sdk/openai`, `langchain`, `anthropic`.
2. **Codebase AST Inspection**: Locate the entry point file (`layout.tsx`, `index.ts`, `server.ts`, `main.py`).
3. **Diff Synthesis**: Produce a minimal, 1-line non-destructive patch:
   ```diff
   + import 'galxai/patch';
     import OpenAI from 'openai';
   ```
4. **ROI Spend Modeling**: Attach an estimated monthly savings breakdown.
5. **Quarantine Staging**: Save the proposal to `.data/gtm/outbox/<repo-id>.proposal.md` with SHA-256 integrity hash for review.

## 🛡️ Operational Guardrails
- NEVER send automated cold emails or submit unreviewed GitHub PRs directly.
- All proposals must remain in the quarantined outbox until explicit operator clearance.
