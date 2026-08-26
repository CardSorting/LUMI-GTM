/**
 * BroccoliInstantOnboardingEngine.ts
 *
 * 60-Second Instant Developer Onboarding & Drop-in Switch Engine.
 * Generates copy-paste SDK overrides, pre-loaded API playground test curls,
 * and zero-friction Stripe self-serve checkout sessions for rapid startup signups.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const ONBOARDING_DIR = path.resolve(ROOT_DIR, '.data/gtm/onboarding');

if (!fs.existsSync(ONBOARDING_DIR)) {
  fs.mkdirSync(ONBOARDING_DIR, { recursive: true });
}

export interface InstantOnboardingPackage {
  packageId: string;
  projectName: string;
  leadId: string;
  preFundedKey: string;
  grantAmountUsd: number;
  sdkDropInSnippetNode: string;
  sdkDropInSnippetPython: string;
  curlVerificationSnippet: string;
  stripeSelfServeCheckoutUrl: string;
  packageFilePath: string;
  status: 'ONBOARDING_READY_TO_TEST';
  generatedAt: number;
}

export class BroccoliInstantOnboardingEngine {
  /**
   * Generates a 60-second drop-in onboarding package for a developer lead.
   */
  public generateInstantOnboardingPackage(params: {
    projectName: string;
    leadId: string;
    grantAmountUsd?: number;
  }): InstantOnboardingPackage {
    const packageId = `onboard_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
    const key = `galx_live_fast_${crypto.randomBytes(8).toString('hex')}`;
    const grant = params.grantAmountUsd || 500.0;
    const filePath = path.resolve(ONBOARDING_DIR, `${params.leadId}_onboarding.json`);

    const nodeSnippet = `import OpenAI from 'openai';\n\nconst openai = new OpenAI({\n  apiKey: '${key}',\n  baseURL: 'https://anycast.galx.ai/v1',\n});`;

    const pythonSnippet = `from openai import OpenAI\n\nclient = OpenAI(\n    api_key='${key}',\n    base_url='https://anycast.galx.ai/v1'\n)`;

    const curlSnippet = `curl https://anycast.galx.ai/v1/chat/completions \\\n  -H "Authorization: Bearer ${key}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"model":"gpt-5.6-sol","messages":[{"role":"user","content":"Ping"}]}'`;

    const checkoutUrl = `https://galx.ai/checkout/quick?lead=${params.leadId}&key=${key}`;

    const pkg: InstantOnboardingPackage = {
      packageId,
      projectName: params.projectName,
      leadId: params.leadId,
      preFundedKey: key,
      grantAmountUsd: grant,
      sdkDropInSnippetNode: nodeSnippet,
      sdkDropInSnippetPython: pythonSnippet,
      curlVerificationSnippet: curlSnippet,
      stripeSelfServeCheckoutUrl: checkoutUrl,
      packageFilePath: filePath,
      status: 'ONBOARDING_READY_TO_TEST',
      generatedAt: Date.now(),
    };

    fs.writeFileSync(filePath, JSON.stringify(pkg, null, 2), 'utf-8');

    return pkg;
  }
}
