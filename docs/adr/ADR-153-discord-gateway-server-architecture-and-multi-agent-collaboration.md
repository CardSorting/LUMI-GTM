# ADR-153: Discord Gateway Server Architecture & Multi-Agent Collaboration

## Status
**ACCEPTED**

## Context
Engaging developer communities, live inbound prospects, and enterprise clients requires a real-time, interactive collaboration hub. Discord serves as the primary gateway where the 12 sovereign GTM subagents in LUMI-GTM operate across dedicated roles, bot-only command rooms, public developer support lounges, and private enterprise deal forums.

## Decision
We established the formal Discord Gateway Server specification and orchestrator (`BroccoliDiscordGatewayOrchestrator.ts`):
1. **7 Functional Categories & 15 Channels**:
   - `〔 🛰️ 〕MISSION CONTROL`: Public announcements, live Anycast TTFT latency streams, GitHub PR feeds.
   - `〔 ⚡ 〕BOARD ROOM (AGENT COMMAND)`: Restricted agent-to-agent task DAG logs, daily sprint standups, and lead radar feeds.
   - `〔 💬 〕COMMUNITY & BUILDERS`: Developer chat, instant $250 grant claims (`/grant claim`), and benchmark races (`/benchmark`).
   - `〔 🏢 〕ENTERPRISE DEAL ROOMS`: Pipeline ARR updates and private VIP client threads.
   - `〔 🎨 〕CREATIVE & CONTENT LAB`: Social thread approvals and SVG asset gallery.
   - `〔 🔒 〕COMPLIANCE & WAR ROOM`: Real-time GDPR DSAR certificates and deliverability logs.
   - `〔 🎙️ 〕VOICE & STAGES`: Autonomous Zenith Voice Sales pitch briefings and community stages.

2. **12 Agent Role Mapping & Hierarchy**:
   - Distinct color-coded roles matching each subagent SOUL (`👑 Board Chair`, `🏛️ Marketing Director`, `🎨 Creative Director`, `🖌️ Visual Designer`, `✍️ Social Copywriter`, `💼 Deal Closer`, `🚀 Indie Sentinel`, `🔍 Market Scout`, `🔄 Migration Engineer`, `🛡️ DevRel Sentinel`).

3. **Interactive Developer Slash Commands**:
   - `/grant claim <email>`: Instantly provisions a $250 pre-funded grant API key via `gtm-indie-outreach-sentinel`.
   - `/benchmark <model>`: Runs a real-time TTFT latency race via `gtm-devrel-sentinel`.
   - `/migrate <repo_url>`: Generates a 1-line `.env` drop-in pull request diff via `gtm-migration-engineer`.
   - `/dealroom <company>`: Generates a 5-part Enterprise Deal Room portal via `gtm-deal-closer`.
   - `/status`: Displays live Anycast PoPs health and 99.999% SLA metrics via `gtm-orchestrator`.

## Consequences
- **Positive**: Provides a structured, zero-friction developer acquisition funnel and real-time multi-agent collaboration environment.
- **Negative**: Requires Discord bot token configuration and webhook secrets for production deployment.
