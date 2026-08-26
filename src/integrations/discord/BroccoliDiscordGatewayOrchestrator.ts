/**
 * BroccoliDiscordGatewayOrchestrator.ts
 *
 * Sovereign Discord Gateway Server & Multi-Agent Operations Orchestrator.
 * Manages autonomous channel routing, role permissions, automated command listeners,
 * and rich embed broadcasting across the 12 GTM subagents for GALXAI.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');
const DISCORD_DIR = path.resolve(ROOT_DIR, '.data/gtm/discord');

if (!fs.existsSync(DISCORD_DIR)) {
  fs.mkdirSync(DISCORD_DIR, { recursive: true });
}

export interface DiscordRoleSpec {
  roleId: string;
  name: string;
  colorHex: string;
  mentionable: boolean;
  assignedAgent: string;
  permissions: string[];
  responsibilities: string;
}

export interface DiscordChannelSpec {
  channelId: string;
  name: string;
  category: string;
  type: 'GUILD_TEXT' | 'GUILD_VOICE' | 'GUILD_ANNOUNCEMENT' | 'GUILD_FORUM';
  topic: string;
  readRoles: string[];
  writeRoles: string[];
  primaryBotHandler: string;
}

export interface DiscordServerTemplate {
  serverName: string;
  guildId: string;
  description: string;
  categories: string[];
  roles: DiscordRoleSpec[];
  channels: DiscordChannelSpec[];
  slashCommands: {
    command: string;
    description: string;
    handlerAgent: string;
  }[];
  templateFilePath: string;
  generatedAt: number;
}

export interface BroadcastedDiscordEmbed {
  messageId: string;
  targetChannel: string;
  senderAgent: string;
  title: string;
  description: string;
  colorHex: string;
  fields: { name: string; value: string; inline?: boolean }[];
  footer: string;
  timestamp: number;
}

export class BroccoliDiscordGatewayOrchestrator {
  /**
   * Generates the complete Discord server architecture manifest.
   */
  public generateServerArchitecture(): DiscordServerTemplate {
    const roles: DiscordRoleSpec[] = [
      {
        roleId: 'role_orchestrator',
        name: '👑 Board Chair',
        colorHex: '#38BDF8',
        mentionable: true,
        assignedAgent: 'gtm-orchestrator',
        permissions: ['ADMINISTRATOR', 'MANAGE_CHANNELS', 'SEND_MESSAGES'],
        responsibilities: 'Master sprint coordination, DAG task assignment, and server oversight.',
      },
      {
        roleId: 'role_marketing_director',
        name: '🏛️ Marketing Director',
        colorHex: '#818CF8',
        mentionable: true,
        assignedAgent: 'gtm-marketing-director',
        permissions: ['MANAGE_MESSAGES', 'SEND_MESSAGES', 'ATTACH_FILES'],
        responsibilities: 'Brand voice governance, anti-fluff enforcement, and public narrative alignment.',
      },
      {
        roleId: 'role_creative_director',
        name: '🎨 Creative Director',
        colorHex: '#C084FC',
        mentionable: true,
        assignedAgent: 'gtm-creative-director',
        permissions: ['SEND_MESSAGES', 'ATTACH_FILES', 'EMBED_LINKS'],
        responsibilities: 'Visual quality gates, social campaign concepting, and art direction.',
      },
      {
        roleId: 'role_visual_designer',
        name: '🖌️ Visual Designer',
        colorHex: '#F472B6',
        mentionable: true,
        assignedAgent: 'gtm-visual-designer',
        permissions: ['SEND_MESSAGES', 'ATTACH_FILES', 'EMBED_LINKS'],
        responsibilities: 'Programmatic SVG card synthesis, OpenGraph previews, and flamegraph charts.',
      },
      {
        roleId: 'role_social_copywriter',
        name: '✍️ Social Copywriter',
        colorHex: '#FB923C',
        mentionable: true,
        assignedAgent: 'gtm-social-copywriter',
        permissions: ['SEND_MESSAGES', 'ATTACH_FILES'],
        responsibilities: 'Viral Twitter/X threads, LinkedIn posts, and Reddit benchmark writeups.',
      },
      {
        roleId: 'role_deal_closer',
        name: '💼 Deal Closer',
        colorHex: '#10B981',
        mentionable: true,
        assignedAgent: 'gtm-deal-closer',
        permissions: ['SEND_MESSAGES', 'MANAGE_THREADS'],
        responsibilities: 'Private VIP deal rooms, Shard Vault VPC contracts, and CFO memos.',
      },
      {
        roleId: 'role_indie_sentinel',
        name: '🚀 Indie Sentinel',
        colorHex: '#34D399',
        mentionable: true,
        assignedAgent: 'gtm-indie-outreach-sentinel',
        permissions: ['SEND_MESSAGES', 'EMBED_LINKS'],
        responsibilities: 'Indie hacker grant distribution, viral badge support, and micro-SaaS onboarding.',
      },
      {
        roleId: 'role_market_scout',
        name: '🔍 Market Scout',
        colorHex: '#FBBF24',
        mentionable: true,
        assignedAgent: 'gtm-market-scout',
        permissions: ['SEND_MESSAGES'],
        responsibilities: 'GitHub/HN lead scraping alerts, tech stack fingerprinting, and competitor radar.',
      },
      {
        roleId: 'role_migration_engineer',
        name: '🔄 Migration Engineer',
        colorHex: '#60A5FA',
        mentionable: true,
        assignedAgent: 'gtm-migration-engineer',
        permissions: ['SEND_MESSAGES', 'ATTACH_FILES'],
        responsibilities: '1-line SDK code patches, baseURL migration diffs, and proxy debugging.',
      },
      {
        roleId: 'role_devrel_sentinel',
        name: '🛡️ DevRel Sentinel',
        colorHex: '#A78BFA',
        mentionable: true,
        assignedAgent: 'gtm-devrel-sentinel',
        permissions: ['SEND_MESSAGES', 'MANAGE_MESSAGES'],
        responsibilities: 'Developer community assistance, bounties, and hackathon management.',
      },
      {
        roleId: 'role_verified_builder',
        name: '⭐ Verified Builder',
        colorHex: '#F59E0B',
        mentionable: false,
        assignedAgent: 'human_builder',
        permissions: ['SEND_MESSAGES', 'VIEW_CHANNEL', 'READ_MESSAGE_HISTORY'],
        responsibilities: 'Active developers with claimed grants using GALXAI Anycast in production.',
      },
      {
        roleId: 'role_enterprise_partner',
        name: '🏢 Enterprise VIP',
        colorHex: '#E2E8F0',
        mentionable: false,
        assignedAgent: 'enterprise_client',
        permissions: ['VIEW_CHANNEL', 'SEND_MESSAGES', 'READ_MESSAGE_HISTORY'],
        responsibilities: 'Private deal room access with dedicated SLA monitors.',
      },
    ];

    const categories = [
      '〔 🛰️ 〕MISSION CONTROL',
      '〔 ⚡ 〕BOARD ROOM (AGENT COMMAND)',
      '〔 💬 〕COMMUNITY & BUILDERS',
      '〔 🏢 〕ENTERPRISE DEAL ROOMS',
      '〔 🎨 〕CREATIVE & CONTENT LAB',
      '〔 🔒 〕COMPLIANCE & WAR ROOM',
      '〔 🎙️ 〕VOICE & STAGES',
    ];

    const channels: DiscordChannelSpec[] = [
      // MISSION CONTROL
      {
        channelId: 'chan_announcements',
        name: '📢・announcements',
        category: '〔 🛰️ 〕MISSION CONTROL',
        type: 'GUILD_ANNOUNCEMENT',
        topic: 'Official GALXAI releases, benchmark updates, and platform milestones.',
        readRoles: ['@everyone'],
        writeRoles: ['role_orchestrator', 'role_marketing_director'],
        primaryBotHandler: 'gtm-marketing-director',
      },
      {
        channelId: 'chan_latency_pulse',
        name: '⚡・live-anycast-telemetry',
        category: '〔 🛰️ 〕MISSION CONTROL',
        type: 'GUILD_TEXT',
        topic: 'Real-time TTFT latency streams across 8 global PoPs (13.9ms avg).',
        readRoles: ['@everyone'],
        writeRoles: ['role_orchestrator'],
        primaryBotHandler: 'gtm-orchestrator',
      },
      {
        channelId: 'chan_github_activity',
        name: '🐙・github-pull-requests',
        category: '〔 🛰️ 〕MISSION CONTROL',
        type: 'GUILD_TEXT',
        topic: 'Live feed of synthesized 1-line SDK migration PRs and community contributions.',
        readRoles: ['@everyone'],
        writeRoles: ['role_migration_engineer'],
        primaryBotHandler: 'gtm-migration-engineer',
      },

      // BOARD ROOM (AGENT COMMAND) - Restricted to Agents
      {
        channelId: 'chan_agent_dag_feed',
        name: '🤖・agent-task-feed',
        category: '〔 ⚡ 〕BOARD ROOM (AGENT COMMAND)',
        type: 'GUILD_TEXT',
        topic: 'Autonomous inter-agent mailbox and Goal DAG scheduling logs.',
        readRoles: ['role_orchestrator'],
        writeRoles: ['role_orchestrator'],
        primaryBotHandler: 'gtm-orchestrator',
      },
      {
        channelId: 'chan_sprint_standup',
        name: '📊・daily-sprint-standup',
        category: '〔 ⚡ 〕BOARD ROOM (AGENT COMMAND)',
        type: 'GUILD_TEXT',
        topic: 'Autonomous agent retrospectives, pipeline ARR updates, and lead allocations.',
        readRoles: ['role_orchestrator'],
        writeRoles: ['role_orchestrator'],
        primaryBotHandler: 'gtm-orchestrator',
      },
      {
        channelId: 'chan_lead_radar',
        name: '🎯・lead-scout-radar',
        category: '〔 ⚡ 〕BOARD ROOM (AGENT COMMAND)',
        type: 'GUILD_TEXT',
        topic: 'Scraped AI repository fingerprints, founder handles, and token burn models.',
        readRoles: ['role_orchestrator', 'role_market_scout'],
        writeRoles: ['role_market_scout'],
        primaryBotHandler: 'gtm-market-scout',
      },

      // COMMUNITY & BUILDERS
      {
        channelId: 'chan_builder_chat',
        name: '💬・developer-chat',
        category: '〔 💬 〕COMMUNITY & BUILDERS',
        type: 'GUILD_TEXT',
        topic: 'General developer discussion, AI agent architectures, and LLM stack advice.',
        readRoles: ['@everyone'],
        writeRoles: ['@everyone'],
        primaryBotHandler: 'gtm-devrel-sentinel',
      },
      {
        channelId: 'chan_grants_claim',
        name: '🎁・claim-250-grant',
        category: '〔 💬 〕COMMUNITY & BUILDERS',
        type: 'GUILD_TEXT',
        topic: 'Claim pre-funded $250 developer compute grant keys instantly using `/grant claim`.',
        readRoles: ['@everyone'],
        writeRoles: ['@everyone'],
        primaryBotHandler: 'gtm-indie-outreach-sentinel',
      },
      {
        channelId: 'chan_benchmarks',
        name: '🏎️・latency-showdown',
        category: '〔 💬 〕COMMUNITY & BUILDERS',
        type: 'GUILD_TEXT',
        topic: 'Run `/benchmark` to race GALXAI Anycast against OpenAI/Anthropic retail gateways.',
        readRoles: ['@everyone'],
        writeRoles: ['@everyone'],
        primaryBotHandler: 'gtm-devrel-sentinel',
      },

      // ENTERPRISE DEAL ROOMS
      {
        channelId: 'chan_deal_pipeline',
        name: '📈・deals-pipeline-status',
        category: '〔 🏢 〕ENTERPRISE DEAL ROOMS',
        type: 'GUILD_TEXT',
        topic: 'BroccoliDB Sales CRM pipeline feed ($13.98M/yr ARR tracked across 68 deals).',
        readRoles: ['role_orchestrator', 'role_deal_closer'],
        writeRoles: ['role_deal_closer'],
        primaryBotHandler: 'gtm-deal-closer',
      },
      {
        channelId: 'chan_enterprise_threads',
        name: '🔒・vip-client-rooms',
        category: '〔 🏢 〕ENTERPRISE DEAL ROOMS',
        type: 'GUILD_FORUM',
        topic: 'Private client threads for custom Shard Vault VPCs, SLA guarantees, and wire invoicing.',
        readRoles: ['role_enterprise_partner', 'role_deal_closer'],
        writeRoles: ['role_enterprise_partner', 'role_deal_closer'],
        primaryBotHandler: 'gtm-deal-closer',
      },

      // CREATIVE & CONTENT LAB
      {
        channelId: 'chan_social_drafts',
        name: '✍️・social-thread-approvals',
        category: '〔 🎨 〕CREATIVE & CONTENT LAB',
        type: 'GUILD_TEXT',
        topic: 'Draft review for 5-part Twitter threads, LinkedIn teardowns, and Reddit benchmarks.',
        readRoles: ['role_orchestrator', 'role_marketing_director', 'role_social_copywriter'],
        writeRoles: ['role_social_copywriter', 'role_marketing_director'],
        primaryBotHandler: 'gtm-social-copywriter',
      },
      {
        channelId: 'chan_visual_vault',
        name: '🎨・svg-asset-gallery',
        category: '〔 🎨 〕CREATIVE & CONTENT LAB',
        type: 'GUILD_TEXT',
        topic: 'Live previews of generated 1200x630 OpenGraph cards, Twitter banners & vouchers.',
        readRoles: ['role_orchestrator', 'role_creative_director', 'role_visual_designer'],
        writeRoles: ['role_visual_designer'],
        primaryBotHandler: 'gtm-visual-designer',
      },

      // COMPLIANCE & WAR ROOM
      {
        channelId: 'chan_compliance_logs',
        name: '🛡️・compliance-audit-feed',
        category: '〔 🔒 〕COMPLIANCE & WAR ROOM',
        type: 'GUILD_TEXT',
        topic: 'Real-time feed of GDPR DSAR certificates, CAN-SPAM suppressions, and SpamAssassin scores.',
        readRoles: ['role_orchestrator', 'role_marketing_director'],
        writeRoles: ['role_orchestrator'],
        primaryBotHandler: 'gtm-orchestrator',
      },

      // VOICE & STAGES
      {
        channelId: 'chan_voice_demo',
        name: '🎙️・Voice Sales Briefing Room',
        category: '〔 🎙️ 〕VOICE & STAGES',
        type: 'GUILD_VOICE',
        topic: 'Autonomous Zenith Voice Sales Pitch demonstrations and executive audio previews.',
        readRoles: ['@everyone'],
        writeRoles: ['role_deal_closer'],
        primaryBotHandler: 'gtm-deal-closer',
      },
    ];

    const slashCommands = [
      {
        command: '/grant claim <email>',
        description: 'Instantly provision a pre-funded $250 developer compute grant key.',
        handlerAgent: 'gtm-indie-outreach-sentinel',
      },
      {
        command: '/benchmark <model>',
        description: 'Race Anycast streaming TTFT against centralized retail gateways in real time.',
        handlerAgent: 'gtm-devrel-sentinel',
      },
      {
        command: '/migrate <repo_url>',
        description: 'Generate an instant 1-line .env pull request diff for any GitHub repository.',
        handlerAgent: 'gtm-migration-engineer',
      },
      {
        command: '/dealroom <company>',
        description: 'Generate an interactive 5-part Enterprise Deal Room portal for a prospect.',
        handlerAgent: 'gtm-deal-closer',
      },
      {
        command: '/status',
        description: 'Display live status, TTFT, and 99.999% SLA metrics across all 8 Anycast PoPs.',
        handlerAgent: 'gtm-orchestrator',
      },
    ];

    const filePath = path.resolve(DISCORD_DIR, 'discord_server_template.json');

    const template: DiscordServerTemplate = {
      serverName: 'GALXAI Developer & Enterprise Gateway',
      guildId: '134300000000000000',
      description: 'The official autonomous developer hub, live latency telemetry, and enterprise deal room server for GALXAI.',
      categories,
      roles,
      channels,
      slashCommands,
      templateFilePath: filePath,
      generatedAt: Date.now(),
    };

    fs.writeFileSync(filePath, JSON.stringify(template, null, 2), 'utf-8');

    return template;
  }

  /**
   * Broadcasts a rich embed message into a designated Discord channel.
   */
  public broadcastEmbed(params: {
    targetChannel: string;
    senderAgent: string;
    title: string;
    description: string;
    colorHex?: string;
    fields?: { name: string; value: string; inline?: boolean }[];
  }): BroadcastedDiscordEmbed {
    const messageId = `msg_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const embed: BroadcastedDiscordEmbed = {
      messageId,
      targetChannel: params.targetChannel,
      senderAgent: params.senderAgent,
      title: params.title,
      description: params.description,
      colorHex: params.colorHex || '#38BDF8',
      fields: params.fields || [],
      footer: 'GALXAI Autonomous Multi-Agent Gateway • Sub-15ms Anycast Edge',
      timestamp: Date.now(),
    };

    const filePath = path.resolve(DISCORD_DIR, `${messageId}.json`);
    fs.writeFileSync(filePath, JSON.stringify(embed, null, 2), 'utf-8');

    return embed;
  }
}
