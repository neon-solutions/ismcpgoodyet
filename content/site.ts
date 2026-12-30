import type {
  Cell,
  Client,
  ClientId,
  Feature,
  FeatureId,
  NewsItem,
  TimelineEvent,
} from "@/lib/types";

export const clients = [
  {
    id: "codex",
    name: "Codex",
    docsUrl: "https://learn.chatgpt.com/docs/extend/mcp?surface=cli",
  },
  {
    id: "cursor",
    name: "Cursor",
    docsUrl: "https://docs.grok.com/build/agents-window/mcp",
  },
  {
    id: "claude-code",
    name: "Claude Code",
    docsUrl: "https://code.claude.com/docs/en/mcp",
  },
  {
    id: "grok",
    name: "Grok",
    docsUrl: "https://docs.grok.com/build/features/mcp-servers",
  },
  {
    id: "opencode",
    name: "OpenCode",
    docsUrl: "https://opencode.ai/docs/mcp-servers",
  },
  {
    id: "factory-droid",
    name: "Factory Droid",
    docsUrl: "https://docs.factory.com/harness/mcp",
  },
] satisfies readonly Client[];

export const features = [
  {
    id: "stateless-2026-07-28",
    name: "Stateless spec",
    kind: "spec",
    summary:
      "Protocol revision 2026-07-28. No initialize handshake, no session id. Each request carries version and capabilities.",
    specUrl: "https://blog.modelcontextprotocol.io/posts/2026-07-28/",
    shippedAt: "2026-07-28",
  },
  {
    id: "elicitation",
    name: "Elicitation",
    kind: "spec",
    summary:
      "A server can pause a tool call and ask the user for a form or an out-of-band URL.",
    specUrl:
      "https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation",
    shippedAt: "2025-11-25",
  },
  {
    id: "push-events",
    name: "Push events",
    kind: "spec",
    summary:
      "A server pushes an event to the model or wakes its session without a tool call per event. A watch may need setup; list-change notifications alone do not count. SEP-3415 is Final; the official Events extension is Beta and defines poll, push, and webhook delivery.",
    specUrl: "https://modelcontextprotocol.io/extensions/events/overview",
    shippedAt: "2026-11-19",
  },
  {
    id: "tasks",
    name: "Tasks",
    kind: "spec",
    summary:
      "Long-running work returns a durable task id. The client polls, supplies input, and resumes after a disconnect.",
    specUrl: "https://modelcontextprotocol.io/extensions/tasks/overview",
    shippedAt: "2026-07-28",
  },
  {
    id: "code-mode",
    name: "Code mode",
    kind: "client-pattern",
    summary:
      "The model writes code that calls MCP tools. Intermediate results stay out of the prompt.",
    specUrl: "https://www.anthropic.com/research/code-execution-with-mcp",
    shippedAt: "2025-11-04",
  },
  {
    id: "dynamic-load",
    name: "Deferred tool descriptions",
    kind: "client-pattern",
    summary:
      "The model does not get every MCP tool's full JSON up front. Names or a short index first; schemas load when needed.",
    specUrl: "https://cursor.com/blog/dynamic-context-discovery",
    shippedAt: "2026-01-01",
  },
  {
    id: "tool-filter",
    name: "Per-tool filter",
    kind: "client-pattern",
    summary:
      "The user can disable a server or a single tool without deleting the config.",
    shippedAt: "2025-06-01",
  },
  {
    id: "list-pagination",
    name: "tools/list pagination",
    kind: "spec",
    summary:
      "The client drains nextCursor on tools/list so a large catalog is not truncated on the wire.",
    specUrl:
      "https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/pagination",
    shippedAt: "2025-03-26",
  },
  {
    id: "mcp-apps",
    name: "MCP Apps",
    kind: "spec",
    summary: "A tool result can render interactive UI in the client.",
    specUrl: "https://modelcontextprotocol.io/extensions/apps/overview",
    shippedAt: "2026-01-26",
  },
  {
    id: "skills-over-mcp",
    name: "Skills over MCP",
    kind: "spec",
    summary:
      "An MCP server serves Agent Skills (SKILL.md directories) as skill:// resources. The client lists them with skills/list and reads them.",
    specUrl:
      "https://modelcontextprotocol.io/community/working-groups/skills-over-mcp",
    shippedAt: "2026-04-16",
  },
  {
    id: "oauth",
    name: "In-client OAuth",
    kind: "spec",
    summary: "Remote servers authenticate inside the client, not via a pasted token.",
    specUrl: "https://modelcontextprotocol.io/specification/2026-07-28",
    shippedAt: "2025-03-26",
  },
  {
    id: "approvals",
    name: "Approval policy",
    kind: "client-pattern",
    summary:
      "Allowlists, classifiers, or annotation-aware auto-run.",
    shippedAt: "2025-06-01",
  },
] satisfies readonly Feature[];

export const status = {
  "stateless-2026-07-28": {
    codex: {
      status: "partial",
      evidenceUrl: "https://github.com/openai/codex/pull/62552",
      notes:
        "HTTP servers stay on 2025-06-18 unless you opt in with mcp_2026_07_28. Since 0.173.0, mcp_connection_sharing is on by default: eligible local stdio servers are probed with server/discover for 2026-07-28 and fall back to initialize, including servers that answer the probe with an empty result. 0.176.0 reconnects legacy servers that reject discovery requests over HTTP or stdio. CODEX_MCP_PROTOCOL_VERSION=2026-07-28 pins a stdio server to the newer revision.",
    },
    cursor: {
      status: "partial",
      evidenceUrl: "https://cursor.com/docs/release-notes/ide",
      notes:
        "IDE 3.30 (Nov 12) connects servers that only support the newer stateless handshake. The release does not name the revision or establish legacy CLI and Cloud parity. Verified 2026-11-21.",
    },
    "claude-code": {
      status: "yes",
      evidenceUrl: "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
      notes:
        "Negotiates 2026-07-28 by default: HTTP servers on every install including Bedrock, Vertex, and Foundry (2.1.274), stdio (2.1.292), claude.ai connectors (2.1.295), cloud sessions and Remote Control connectors (2.1.299). 2.1.302 accepts servers that omit resultType, ttlMs, or cacheScope. 2.1.318 stops re-probing stdio servers that exit on the version probe and pins a server that dies within 3s to the legacy handshake for 7 days. 2.1.319 fixes legacy-handshake servers failing to connect or returning empty results because Claude Code declared an extension it only uses with newer servers. 2.1.323 removes the v1 MCP client; MCP_SDK_GENERATION=v1 now runs the v2 client on the earlier handshake. MCP_PROTOCOL_NEGOTIATION=legacy opts out.",
    },
    grok: {
      status: "partial",
      evidenceUrl:
        "https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/crates/codegen/xai-grok-mcp/src/servers.rs",
      notes:
        "Public source checked 2026-11-16 probes server/discover for 2026-07-28 on HTTP (including OAuth) and the ACP bridge for in-process SDK servers, with legacy fallback. Stdio stays on the 2025-11-25 initialize handshake; modern-only stdio servers are unsupported. Shipping version not verified. The public source is Grok Build 1.x; 2.0 runs Cursor's agent harness (Nov 30).",
    },
    opencode: {
      status: "yes",
      evidenceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.7.0",
      notes:
        "2.4 defaults local and remote servers to auto: probes server/discover for 2026-07-28, then falls back to the legacy handshake. Stdio servers that exit on the probe are restarted once on legacy; HTTP probe timeouts and, since 2.4.3, HTTP 5xx probe errors also retry on legacy. 2.7.0 restarts a stdio server on legacy when it rejects the fallback initialize after a late probe reply, and retries a pinned protocol once. protocol: legacy remains an escape hatch. pool shares 2026-07-28 connections across directories with equivalent configs; since 2.5.0 it is on by default for remote servers (pool: false opts out) and stays opt-in for local ones. OpenCode 2.2 required protocol opt-in; OpenCode 1 still uses initialize.",
    },
    "factory-droid": {
      status: "no",
      evidenceUrl: "https://docs.factory.com/harness/mcp",
      notes:
        "MCP docs describe stdio, Streamable HTTP, and legacy SSE. No public 2026-07-28 support claim.",
    },
  },
  elicitation: {
    codex: {
      status: "yes",
      evidenceUrl:
        "https://github.com/openai/codex/blob/rust-v0.169.0/codex-rs/rmcp-client/src/rmcp_client.rs",
      notes:
        "elicitation/create surfaces as mcpServer/elicitation/request. Form, URL, and openai/form. Tagged 0.169.0 source routes opt-in 2026-07-28 tool calls through input_required handling, answers input requests, and retries with request state. 0.174.0 TUI forms accept integer and number fields with bounds checks, name the requesting server, and show a URL request's message on the Finish in Browser screen.",
    },
    cursor: {
      status: "partial",
      evidenceUrl: "https://cursor.com/docs/release-notes",
      notes:
        "Input forms in agent chat. IDE 3.27 (Oct 22) fixes scrolling and clicking Submit or Cancel. URL mode and 2026 MRTR not documented.",
    },
    "claude-code": {
      status: "yes",
      evidenceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.353",
      notes:
        "Form or URL dialogs appear automatically. Cloud sessions show a form card (2.1.316). Elicitation hooks and Agent SDK onElicitation can answer without a dialog. 2.1.326 fixes Tab and Shift+Tab navigation between form fields and clears a required field's tick when emptied. 2.1.339 adds forms for MCP input requests to the VS Code extension's new look; 2.1.346 adds URL requests, such as a sign-in page, and forms in the panel's old look. 2.1.348 no longer cancels some forms after a sign-in or reconnect, and HTTP tool calls no longer time out after 60 seconds while a form is open. 2.1.352 keeps a form in a web cloud session when you reload the page or open the session while it waits. 2.1.353 fixes MCP tool calls failing while waiting for you to answer a server's question.",
    },
    grok: {
      status: "yes",
      evidenceUrl:
        "https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/crates/codegen/xai-grok-mcp/src/servers.rs",
      notes:
        "Form (with schema validation) and URL elicitation when an input handler is attached; not advertised on ACP connections. Public source handles legacy elicitation/create and 2026-07-28 input_required round trips, including polling while a URL flow is pending. Stdio remains legacy-only. The public source is Grok Build 1.x; 2.0 runs Cursor's agent harness (Nov 30).",
    },
    opencode: {
      status: "yes",
      evidenceUrl: "https://opencode.ai/docs/mcp-servers#input-requests",
      notes:
        "OpenCode 2.2 advertises form and URL elicitation. Requests show as a form or a link to open; dismissing cancels. OpenCode 1 has no handler.",
    },
    "factory-droid": {
      status: "partial",
      evidenceUrl: "https://docs.factory.com/changelog/release-notes",
      notes:
        "Elicitation prompts from MCP tools appear and resume after an interruption (0.112.0). MCP docs do not cover it; form vs URL mode is not documented.",
    },
  },
  "push-events": {
    codex: {
      status: "no",
      evidenceUrl:
        "https://github.com/openai/codex/blob/rust-v0.169.0/codex-rs/app-server/src/request_processors/mcp_event_stream.rs",
      notes:
        "0.169.0 forwards hosted-app event streams to app-server callers. Delivery to the model or session wake-up is not established by this path; custom MCP servers are rejected. Checked 2026-11-18.",
    },
    cursor: {
      status: "no",
      evidenceUrl: "https://docs.grok.com/build/agents-window/mcp",
      notes:
        "MCP docs and release notes checked 2026-11-18 do not document server events reaching the model or waking its session.",
    },
    "claude-code": {
      status: "partial",
      evidenceUrl:
        "https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server",
      notes:
        "2.1.349 adds subscriptions to MCP events as an opt-in public beta: CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1 with a Pro, Max or Ultra claude.ai sign-in, Code Mode off, feature-flag fetching on, no LLM gateway, a model that supports auto mode, and an HTTP or stdio server on 2026-07-28 added to Claude Code; claude.ai connectors are not supported yet, and bypassPermissions and dontAsk cannot subscribe. Claude subscribes after a permission prompt and starts working when an event arrives; /tasks stops a subscription. The docs name a local interactive terminal session; 2.1.352 stops subscriptions ending after 30 minutes in Remote Control, VS Code and Claude Desktop sessions. Delivery modes are not documented. Research-preview Channels also push messages via claude/channel and --channels; they require Anthropic auth, Team/Enterprise and managed Console orgs need admin enablement, and on the v2 runtime channel servers must use the earlier handshake. Verified 2026-12-18.",
    },
    grok: {
      status: "no",
      evidenceUrl: "https://docs.grok.com/build/features/mcp-servers",
      notes:
        "Terminal UI MCP docs, the Grok Build 2.0 what's-new page and release notes through 1.0.92 (Nov 19), checked 2026-11-30, document no push-to-model or session-wake support.",
    },
    opencode: {
      status: "partial",
      evidenceUrl:
        "https://github.com/anomalyco/opencode/releases/tag/v2.7.0",
      notes:
        "2.4 ships Events Beta push delivery on 2026-07-28 with argument checks, heartbeats and reconnects. Event-triggered automations can send a prompt or run Code Mode or a shell command. mcp_events is removed; automations are on by default and automations: false disables watches. 2.4.2 keeps automations running after a failed run. 2.4.3 adds a Desktop Automations view to pause, resume, or delete event-driven automations. 2.7.0 falls back to poll delivery for event types that don't offer push. Webhook-only events are still rejected, and the 2.7.0 API still marks event automations experimental, so support stays Partial.",
    },
    "factory-droid": {
      status: "no",
      evidenceUrl: "https://docs.factory.com/harness/mcp",
      notes:
        "MCP docs and release notes checked 2026-11-18 do not document server events reaching the model or waking its session. SSE transport support alone does not establish this.",
    },
  },
  tasks: {
    codex: {
      status: "partial",
      evidenceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.180.0",
      notes:
        "0.180.0 follows a tool call that returns a task when the server offers io.modelcontextprotocol/tasks on 2026-07-28: polls tasks/get, answers input requests through tasks/update, cancels the task when the call is dropped, and shows live progress in the TUI and codex exec. Eligible stdio servers negotiate 2026-07-28 by default; HTTP servers stay on 2025-06-18 unless you opt in with mcp_2026_07_28. The MCP docs do not mention tasks, and tasks/list is unused.",
    },
    cursor: {
      status: "no",
      evidenceUrl: "https://docs.grok.com/build/agents-window/mcp",
      notes:
        "Support table is Tools, Prompts, Resources, Roots, Elicitation, Apps. Tasks is absent. Cursor's own Task/subagent tool is unrelated.",
    },
    "claude-code": {
      status: "partial",
      evidenceUrl: "https://code.claude.com/docs/en/mcp#mcp-tasks-that-run-on-the-server",
      notes:
        "Terminal CLI, Agent SDK, and GitHub Actions sessions since 2.1.304; Agent SDK and stream-json runs need CLAUDE_AUTO_BACKGROUND_TASKS=1, and claude -p and Agent SDK sessions cancel a task that asks a question. Polls tasks/get, answers input_required through tasks/update and cancels with tasks/cancel. Interactive terminals also work without feature-flag fetching on cloud providers and gateways. Esc defers a question; Enter in /tasks reopens it. 2.1.331 adds eligible non-fork subagents and VS Code/local Desktop sessions with feature-flag fetching. The 2.1.347 release notes add tasks in forks, in subagents in VS Code and Claude Desktop, and in both apps on Bedrock, Vertex and Foundry, with CLAUDE_CODE_DISABLE_MCP_TASKS=1 to turn them off; the docs do not reflect this yet. VS Code opens a task's question form since 2.1.346. Desktop shows a question only while Claude is still replying, except a claude.ai connector's task, answered on a card with Claude Desktop v18.57950.2 or later; otherwise an accepting Elicitation hook is needed to avoid cancellation. claude_desktop_config.json servers get no tasks. In the cloud, eligible claude.ai connectors get tasks in cloud sessions, Anthropic-hosted cloud scheduled tasks, cloud Cowork sessions and new paid-plan claude.ai chats; .mcp.json and plugin servers and self-hosted scheduled tasks do not, and Cowork and scheduled tasks cannot answer a task's question. 2.1.332 accepts server task IDs up to 1,024 characters instead of failing above 128. tasks/list and task notifications remain unused. Verified 2026-12-15.",
    },
    grok: {
      status: "no",
      evidenceUrl:
        "https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-mcp/src/servers.rs",
      notes:
        "Grok Build 1.x source advertises elicitation and MCP UI mime types, not io.modelcontextprotocol/tasks. Grok's own background jobs are unrelated.",
    },
    opencode: {
      status: "no",
      evidenceUrl:
        "https://github.com/anomalyco/opencode/blob/v2.2.3/packages/core/src/mcp/client.ts",
      notes: "Client capabilities are elicitation and roots. No io.modelcontextprotocol/tasks. Built-in task subagent is unrelated.",
    },
    "factory-droid": {
      status: "no",
      evidenceUrl: "https://docs.factory.com/harness/mcp",
      notes:
        "MCP docs cover transports, tools, OAuth, filtering, timeouts, and policy. No Tasks extension. Droid's own Task subagents are unrelated.",
    },
  },
  "code-mode": {
    codex: {
      status: "partial",
      evidenceUrl: "https://github.com/openai/codex/pull/22256",
      notes:
        "code_mode surface exists next to direct and deferred. [features.code_mode] enabled = true; off by default and marked under development.",
    },
    cursor: {
      status: "no",
      evidenceUrl: "https://forum.cursor.com/t/code-mode-for-mcps/144487",
      notes:
        "No shipping Code Mode. Dynamic context discovery loads schemas from files; the model still calls tools directly.",
    },
    "claude-code": {
      status: "partial",
      evidenceUrl:
        "https://code.claude.com/docs/en/code-mode",
      notes:
        "Experimental and off by default (CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1). 2.1.329 waits up to ten minutes for most long MCP calls and pauses the script limit for input prompts; 2.1.330 honors MCP end-turn requests in auto/bypass scripts. Interactive terminal with Opus 5.5 / Sonnet 5.5 / Haiku 5.5 / Fable 5.2. 2.1.331 adds Bedrock, Google Agent Platform, Foundry and Claude Platform on AWS alongside subscription/Console accounts. Gateways, Claude for Government, HIPAA and ZDR remain unsupported; Enterprise Admin Console provider sign-in has further restrictions.",
    },
    grok: {
      status: "no",
      evidenceUrl:
        "https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/07-mcp-servers.md",
      notes:
        "In Grok Build 1.x, MCP goes through search_tool and use_tool, not model-written code that calls MCP. The Nov 30 announcement lists code mode and workflows for the 2.0 TUI; no docs say 2.0 code mode calls MCP tools.",
    },
    opencode: {
      status: "yes",
      evidenceUrl: "https://opencode.ai/docs/mcp-servers#permissions",
      notes:
        "Default in OpenCode 2.2: the model calls tools.<server>.<tool>() inside execute. codemode: false on a server keeps its tools on the native tool list. OpenCode 1 has it behind OPENCODE_EXPERIMENTAL_CODE_MODE.",
    },
    "factory-droid": {
      status: "yes",
      evidenceUrl: "https://factory.com/news/frontier-harness",
      notes:
        "Default since Droid 1.0 (Oct 29): the model writes JavaScript in a sandboxed Script tool that calls many tools, MCP included, in one request. On by default for GPT-6.x, GPT-5.6 Sol, Claude Opus 5 and 5.5, Fable, and Kimi K3; other models call tools directly.",
    },
  },
  "dynamic-load": {
    codex: {
      status: "yes",
      evidenceUrl: "https://github.com/openai/codex/pull/29486",
      notes:
        "Default since 2026-06-22: MCP tools sit behind tool_search. The first request does not include those tools. Older models and providers that cannot search still get the full schemas.",
    },
    cursor: {
      status: "yes",
      evidenceUrl: "https://cursor.com/docs/release-notes/ide",
      notes:
        "Turn 1 is tool names only; full descriptions live in files per server and load on demand. IDE 3.30 tool search matches descriptions as well as server/tool names and reports servers still starting or failing to connect. agent mcp list-tools is a human listing. Verified 2026-11-24.",
    },
    "claude-code": {
      status: "yes",
      evidenceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.332",
      notes:
        "Tool Search is on by default. Definitions are withheld; the agent gets a summary and loads up to five matches. alwaysLoad keeps a tool in the prompt; alwaysLoad: false on a server defers all its tools (2.1.287). Azure-hosted Foundry and unsupported models load upfront. Gateways default to search since 2.1.304, with fallback if they reject it. 2.1.325 raises tool-search descriptions in new cloud sessions from 4,096 to 16,384 characters, matching other sessions. 2.1.326 fixes exact-name searches loading another MCP server's tool. 2.1.331 Code Mode search shows more of each tool's description, including limits, formats and defaults; 2.1.332 shows long MCP descriptions whole where they fit.",
    },
    grok: {
      status: "yes",
      evidenceUrl:
        "https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/07-mcp-servers.md",
      notes:
        "Grok Build 1.x: search_tool finds MCP tools by name or description. use_tool calls them. The catalog is not dumped into the prompt.",
    },
    opencode: {
      status: "yes",
      evidenceUrl:
        "https://github.com/anomalyco/opencode/releases/tag/v2.4.5",
      notes:
        "Under default Code Mode (2.2) the prompt gets a tool catalog, and search(...) returns signatures for tools it omits. Since 2.4.5 the catalog lists only each namespace with its tool count, plus pinned tools. 2.6.0 stops cutting MCP tool descriptions at 2,048 characters. Servers with codemode: false still load full schemas.",
    },
    "factory-droid": {
      status: "yes",
      evidenceUrl: "https://docs.factory.com/changelog/release-notes",
      notes:
        "MCP tool search on by default since 0.140.0 (Jun 3): Droid searches and loads MCP tools on demand. Droid 1.0 sends 2 tool definitions up front.",
    },
  },
  "tool-filter": {
    codex: {
      status: "yes",
      evidenceUrl: "https://learn.chatgpt.com/docs/extend/mcp?surface=cli",
      notes: "enabled=false disables a server. enabled_tools allow list, disabled_tools deny list.",
    },
    cursor: {
      status: "yes",
      evidenceUrl: "https://cursor.com/docs/release-notes/ide",
      notes:
        "Customize > MCPs toggles a server. Click a tool name in the chat tools list to turn it off. Legacy Cursor CLI: agent mcp enable|disable and permissions.deny Mcp(server:tool). Team admins can limit a URL server's tools from its detail dialog. IDE 3.30 team allowlist URL rules match scheme, host, port and path, including wildcards and hosts with a trailing dot. IDE 3.31 (Nov 20) shows per-surface admin limits on each server and tool, and a team deny rule for a URL also blocks the same endpoint with a query string, extra slashes, or the other of http and https. Verified 2026-11-27. Desktop 3.36 (Dec 23) team deny rules also block server addresses written without //.",
    },
    "claude-code": {
      status: "yes",
      evidenceUrl:
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.330",
      notes:
        "disallowedTools can hide a tool. disabledMcpServers / allowedMcpServers / deniedMcpServers filter servers. allowedTools is auto-approval, not visibility, unless dontAsk. Since 2.1.330, a deniedMcpServers name entry hides only that named claude.ai connector; deny its exact URL to block every connector at that URL.",
    },
    grok: {
      status: "yes",
      evidenceUrl: "https://docs.grok.com/build/features/permissions",
      notes:
        "enabled on the server, grok mcp enable|disable, TUI /mcps Space toggle. MCPTool allow/deny rules. Per-tool registration in ToolBridge.",
    },
    opencode: {
      status: "yes",
      evidenceUrl: "https://opencode.ai/docs/mcp-servers",
      notes:
        "disabled: true keeps a server configured without connecting it. Permission rules can deny a prefixed MCP tool id. Managed policy mcp.use controls which MCP servers can be used (2.2.3). 2.4.2 fixes denied tools staying visible when a blanket deny is followed by narrower denies.",
    },
    "factory-droid": {
      status: "yes",
      evidenceUrl: "https://docs.factory.com/changelog/release-notes",
      notes:
        "disabled: true or /mcp toggles a server without removing it. enabledTools allow list, disabledTools deny list. 1.17 lets admins add MCP servers for a user group on top of the organization allowlist. 1.32.0 renames MCP tools, so hook matchers must use the name Droid lists; 1.32.1 accepts the older names again in tool selection flags, custom Droid tool lists, MCP server settings and hooks.",
    },
  },
  "list-pagination": {
    codex: {
      status: "yes",
      evidenceUrl: "https://github.com/openai/codex/pull/50035",
      notes:
        "Drains nextCursor in both protocol modes. Default 2025-06-18 mode follows it since 0.162.0; opt-in 2026-07-28 mode already did.",
    },
    cursor: {
      status: "yes",
      evidenceUrl: "https://cursor.com/docs/release-notes",
      notes:
        "Oct 1, 2026 release: servers that paginate tools, prompts, or resources show every page, not just the first.",
    },
    "claude-code": {
      status: "yes",
      evidenceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.144",
      notes:
        "v2.1.144 drains paginated tools/list. v2.1.147 paginates resources, templates, and prompts.",
    },
    grok: {
      status: "yes",
      evidenceUrl:
        "https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-mcp/src/servers.rs",
      notes:
        "Grok Build 1.x source follows next_cursor on tool and resource lists until none remains.",
    },
    opencode: {
      status: "yes",
      evidenceUrl:
        "https://github.com/anomalyco/opencode/blob/v1.19.5/packages/opencode/src/mcp/catalog.ts",
      notes:
        "OpenCode 1 follows cursors for tools, prompts, resources, and templates with cycle detection and a 1000-page cap. OpenCode 2.2 lists through @modelcontextprotocol/client 2.3.1, which follows nextCursor up to a page cap.",
    },
    "factory-droid": {
      status: "yes",
      evidenceUrl: "https://github.com/Factory-AI/factory/issues/7",
      notes:
        "1.0.0 follows nextCursor on tools/list and stops on a repeated cursor. The issue reporting only the first page (filed on 0.186.0) is still open, and no changelog line names the fix.",
    },
  },
  "mcp-apps": {
    codex: {
      status: "partial",
      evidenceUrl:
        "https://github.com/openai/codex/blob/main/codex-rs/app-server/README.md",
      notes:
        "App-server advertises io.modelcontextprotocol/ui with text/html;profile=mcp-app and mcpAppResourceUri on tool calls. enable_mcp_apps is off by default.",
    },
    cursor: {
      status: "yes",
      evidenceUrl: "https://cursor.com/docs/release-notes/ide",
      notes:
        "Interactive Apps render in agent chat. IDE 3.30 lets an app call tools on its own server without a server/tool approval prompt; tools hidden from apps remain unavailable. Legacy CLI rendering not documented. Verified 2026-11-24.",
    },
    "claude-code": {
      status: "no",
      evidenceUrl: "https://github.com/anthropics/claude-code/issues/88881",
      notes:
        "Claude mobile, web, desktop, and Cowork render Apps. Claude Code CLI and VS Code show the text result. The request to render Apps for local servers was closed as inactive (Oct 16).",
    },
    grok: {
      status: "partial",
      evidenceUrl:
        "https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-mcp/src/servers.rs",
      notes:
        "Grok Build 1.x source advertises text/html;profile=mcp-app and recognizes app-only tools. No documented TUI renderer; the Agents Window (formerly Cursor) renders Apps and is scored under Cursor.",
    },
    opencode: {
      status: "partial",
      evidenceUrl: "https://github.com/anomalyco/opencode/pull/68890",
      notes:
        "2.5.0 renders Apps in the desktop app behind the experimental mcp_apps flag, off in releases: opt in with experimental.mcp_apps: true, OPENCODE_FLAGS=mcp_apps, or Settings > Experimental. Views run in a sandboxed frame, can call tools their server opens to the app through the session's permission checks, show for tools called from Code Mode, and can move to the side panel; app-only tools are hidden from the model, and since 2.5.1 so are ui:// resources. 2.6.0's native desktop app shipped without it; 2.6.3 (Dec 17) restores it behind the same flag. The TUI, ACP, opencode run and web show the text result.",
    },
    "factory-droid": {
      status: "no",
      evidenceUrl: "https://docs.factory.com/harness/mcp",
      notes:
        "No MCP Apps host documented in the MCP reference.",
    },
  },
  "skills-over-mcp": {
    codex: {
      status: "partial",
      evidenceUrl:
        "https://developers.openai.com/plugins/build/mcp-server#import-skills-from-the-mcp-server",
      notes:
        "Plugin Scan Tools imports a bounded SEP-2640 snapshot (skills/list, skills/get, skill://) at submission. Codex CLI still loads SKILL.md from disk and can install MCP tools a skill depends on. No live skills/list against a connected MCP server.",
    },
    cursor: {
      status: "no",
      evidenceUrl: "https://docs.grok.com/build/agents-window/mcp",
      notes:
        "Support table is Tools, Prompts, Resources, Roots, Elicitation, Apps. Skills load from .cursor/skills, .agents/skills, and plugins. No skills/list or io.modelcontextprotocol/skills.",
    },
    "claude-code": {
      status: "partial",
      evidenceUrl: "https://code.claude.com/docs/en/mcp#use-skills-from-mcp-servers",
      notes:
        "Generally available since 2.1.353 (Dec 18), after a public beta from 2.1.331; the 2.1.332 release notes list MCP skills as server:skill in the / menu. Works in terminals (including JetBrains), VS Code, local Desktop sessions, and cloud sessions started at claude.ai/code or in the Desktop or mobile app, with servers on 2026-07-28. Requires a supported model; outside cloud providers, also direct Anthropic access and feature-flag fetching. Pro/Max/Ultra login, API keys, Console login and long-lived tokens are on, though API key, Console and token sign-ins load no claude.ai connectors; Team/Enterprise login needs admin enablement until it turns on by default on January 21, 2027. 2.1.347 adds Bedrock, Vertex, Foundry and other cloud providers once an admin sets disableDirectMcpSkills to false. claude -p, GitHub Actions, Agent SDK, claude --cloud, Slack, scheduled-task, claude.ai project and self-hosted cloud sessions are unsupported, as is remote-control server mode on Team/Enterprise, before 2.1.349, or for sessions not started at claude.ai/code or in the apps. In Desktop, claude.ai connectors in SSH and WSL sessions, extensions and claude_desktop_config.json servers are unsupported. Without a cloud provider, a custom ANTHROPIC_BASE_URL, apiKeyHelper or ANTHROPIC_AUTH_TOKEN, HIPAA, or zero data retention in cloud sessions turn them off, and customer-managed encryption keys can block connector skills in Desktop and cloud sessions; on a cloud provider, a Claude apps gateway or a proxy or LLM gateway endpoint does. Filesystem and plugin skills remain available. Verified 2026-12-21.",
    },
    grok: {
      status: "no",
      evidenceUrl: "https://docs.grok.com/build/features/skills-plugins-marketplaces",
      notes:
        "The TUI loads skills from .grok/skills, ~/.grok/skills, ~/.agents/skills, plugins, and [skills] paths. No skills/list, skill://, or io.modelcontextprotocol/skills.",
    },
    opencode: {
      status: "yes",
      evidenceUrl: "https://opencode.ai/docs/skills#mcp-skills",
      notes:
        "Since 2.6.0, skills from servers that offer io.modelcontextprotocol/skills load as <server>:<skill> in every build; the mcp_skills flag is removed and a leftover setting is ignored. They are advertised and loaded like other skills, without a prompt; nothing is read until a skill or one of its files is used, and each file is checked against the size and digest the server listed. A skill rule for *@sha256:* set to ask prompts once per skill version, and a managed skill.use policy blocks them. A server that offers skills does not have its instructions included. 2.6.0 also retries transient MCP resource reads up to twice. 2.7.0 loads MCP skills before external plugins, so plugins can inspect or override them, and includes skills from servers a client attaches through the experimental client MCP API. Skills from .opencode/skills on disk remain. Verified 2026-12-30.",
    },
    "factory-droid": {
      status: "no",
      evidenceUrl: "https://docs.factory.com/harness/skills",
      notes:
        "Skills load from .factory/skills, .agents/skills, .agent/skills, and plugins. No skills/list or skill://.",
    },
  },
  oauth: {
    codex: {
      status: "yes",
      evidenceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.179.0",
      notes:
        "codex mcp login opens a browser; /mcp login <name> does it from the TUI (0.161.0). Remote servers default to auth=oauth. Registration auto prefers CIMD, falls back to DCR. --oauth-client-secret for pre-registered clients (0.158.0). 0.164.0 adds enterprise-managed authorization and requests the resource's scopes, not the authorization server's full list. 0.170.0 fixes credential races during cancellation, login, and logout. 0.171.0 supports enterprise identity providers that issue ID tokens without refresh tokens. 0.179.0 autocompletes server names in /mcp login and keeps IPv6 loopback addresses and explicit ports in OAuth callback URLs.",
    },
    cursor: {
      status: "yes",
      evidenceUrl: "https://docs.grok.com/build/agents-window/mcp",
      notes:
        "Marketplace Add to Grok Build runs OAuth. Static CLIENT_ID/SECRET in mcp.json. Legacy Cursor CLI: agent mcp login. Cloud OAuth is per user on Cursor's backend. Servers that reject local redirect URLs sign in through a Cursor-hosted callback page (Oct 9). Cloud Agents show a sign-in card for missing permissions named by the server mid-call, and keep the granted scopes for later sign-ins (Oct 19). IDE 3.31 (Nov 20) signs in when the default local callback port is in use. Desktop 3.33 (Dec 9) shows sign-in progress with Cancel and Reopen; 3.34 (Dec 10) says why a sign-in failed and names missing setup values. 3.36 (Dec 23) asks you to sign in when an agent reaches a plugin server you haven't signed in to, lets Sign In work after a server refused a refresh, signs in to custom OAuth servers from more providers, names a missing client-secret environment variable, and shows a server the agent host signed in to as Connected after a restart.",
    },
    "claude-code": {
      status: "yes",
      evidenceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.354",
      notes:
        "/mcp or claude mcp login. Discovers CIMD; DCR and pre-configured client id/secret also work. Prompts to re-authenticate when a server asks for more scope mid-call (2.1.288). 2.1.341 changes how sign-in picks its local port; a provider that accepts only one port needs --callback-port. 2.1.347 makes /logout ask MCP servers to revoke recently used logins where possible and name those it could not revoke, and fixes Re-authenticate in /mcp signing you out of some servers. 2.1.349 prompts to sign in when a server or claude.ai connector asks for authentication during a tool call, and asks for the scope the server names. 2.1.352 removes the experimental XAA sign-in; those servers use normal OAuth in /mcp. 2.1.354 fixes sign-in to some Microsoft Entra ID servers, claude mcp login without a terminal signing you out, and raw HTML shown when a server answers client registration with an error page. Agent SDK does not open a browser: sign in interactively first to reuse stored OAuth credentials, or pass Authorization.",
    },
    grok: {
      status: "yes",
      evidenceUrl: "https://docs.grok.com/build/features/mcp-servers",
      notes:
        "Remote HTTP triggers a browser flow. Tokens in ~/.grok/mcp_credentials.json. TUI /mcps i to authenticate. Grok Build 2.0.9 (Dec 3) signs in to servers that only support client metadata documents, and continues when the saved credential store cannot be read. 2.0.25 (Dec 18) requests additional OAuth scopes when a server sends a scope challenge, and skips OAuth on servers with static credentials.",
    },
    opencode: {
      status: "yes",
      evidenceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.7.0",
      notes:
        "Automatic for remote servers. Uses a pre-registered client, then CIMD, then DCR (2.2). opencode mcp auth / list / logout. 2.2.7 keeps rotating-token logins across concurrent refreshes and temporary token-endpoint failures. 2.3.0 fixes refreshes and localhost redirects when a server rewrites 127.0.0.1. 2.4.2 fixes sign-in to servers whose URL has a query string, such as the AWS MCP Server. 2.4.3 sends the granted scopes when refreshing tokens, fixing Microsoft Entra, and requests refresh tokens from Google. 2.6.4 accepts Microsoft Entra multi-tenant issuer templates, so Entra-backed servers sign in. 2.6.5 sends a server's configured headers on same-origin OAuth requests. 2.6.7 keeps MCP sign-ins on refresh: it drops a refused credential after a 401 and retries invalid_scope without a scope; the desktop app adds Sign out for signed-in servers. 2.7.0 saves a token refresh that answers after the 30-second wait, so a rotated refresh token is kept, and registers a new client after a server rejects the stored one with invalid_client.",
    },
    "factory-droid": {
      status: "yes",
      evidenceUrl: "https://docs.factory.com/changelog/release-notes",
      notes:
        "Remote servers sign in from /mcp in a browser. droid mcp auth signs in to enabled, policy-allowed HTTP/SSE servers that need authentication, one at a time. Uses CIMD when supported or DCR. Pre-registered oauth.clientId/clientSecret require authorizationServerIssuer. Tokens in the system keyring or a fallback file. Adding a server from a session on another computer signs in through your browser (1.3.0). 1.16.0 makes authorization links clickable in MCP views and command output. 1.19.0 adds a per-server option to skip forced consent when it blocks sign-in. 1.21.0 lets a server use a localhost sign-in callback instead of a loopback address. 1.34.0 adds Sign in again to a connected server's menu. 1.41.0 registers only the callback addresses a sign-in needs.",
    },
  },
  approvals: {
    codex: {
      status: "yes",
      evidenceUrl: "https://learn.chatgpt.com/docs/extend/mcp?surface=cli",
      notes:
        "default_tools_approval_mode per server and tools.<tool>.approval_mode per tool: auto, prompt, writes, approve. writes prompts when the tool is not read-only. readOnlyHint can skip approval; since 0.169.0 it takes precedence over destructiveHint and openWorldHint in automatic approval (PR 60638).",
    },
    cursor: {
      status: "yes",
      evidenceUrl: "https://cursor.com/changelog/auto-review",
      notes:
        "Auto-review classifier plus mcpAllowlist. MCP follows Run Modes. Tools the server marks as requiring confirmation always prompt under Auto-review. Desktop 3.33 (Dec 9): Always Run for a tool also approves its requests already waiting. Desktop 3.35 (Dec 16): a repository's MCP settings can't start commands you haven't approved, and a plugin can't run MCP servers its listing doesn't show. Legacy Cursor CLI: approvalMode, /auto-review, --approve-mcps.",
    },
    "claude-code": {
      status: "yes",
      evidenceUrl:
        "https://code.claude.com/docs/en/agent-sdk/permissions#permission-modes",
      notes:
        "default prompts for unmatched MCP calls. allowedTools pre-approves. acceptEdits does not auto-approve MCP. anthropic/requiresUserInteraction forces a prompt. Since 2.1.341, tools without their own setting on a claude.ai connector your organization limits ask before every use, except in the desktop app's local and SSH sessions, which apply ordinary permission rules. 2.1.352 accepts deny and ask rules on one parameter of an MCP tool in settings files, such as mcp__github__create_pull_request(repo:acme*); the permissions docs still say settings files skip them.",
    },
    grok: {
      status: "yes",
      evidenceUrl: "https://docs.grok.com/build/features/permissions",
      notes:
        "Ask (default), Auto classifier, Always-approve. MCPTool allow/deny. deny and PreToolUse still apply under always-approve.",
    },
    opencode: {
      status: "yes",
      evidenceUrl: "https://opencode.ai/docs/permissions",
      notes:
        "Ordered allow, ask, and deny rules. MCP tools use the same permission keys as their prefixed ids. No annotation-aware MCP policy.",
    },
    "factory-droid": {
      status: "yes",
      evidenceUrl: "https://docs.factory.com/autonomy-and-safety/auto-run",
      notes:
        "MCP tools get a low, medium, or high risk level that is compared against the Autonomy Level. Read-only hints feed the classification. droid mcp permissions persists approvals per server.",
    },
  },
} satisfies Record<FeatureId, Record<ClientId, Cell>>;

export const timeline = [
  {
    date: "2024-11-25",
    title: "MCP announced",
    href: "https://www.anthropic.com/news/model-context-protocol",
  },
  {
    date: "2025-03-26",
    title: "Remote MCP, Streamable HTTP, OAuth",
    href: "https://modelcontextprotocol.io",
  },
  {
    date: "2025-11-04",
    title: "Anthropic: code execution with MCP",
    href: "https://www.anthropic.com/research/code-execution-with-mcp",
  },
  {
    date: "2026-01-26",
    title: "MCP Apps extension",
    href: "https://modelcontextprotocol.io/extensions/apps/overview",
  },
  {
    date: "2026-04-16",
    title: "Skills Over MCP working group",
    href: "https://modelcontextprotocol.io/community/working-groups/skills-over-mcp",
  },
  {
    date: "2026-05-19",
    title: "WebMCP at Chrome I/O",
    href: "https://developer.chrome.com/blog/chrome-at-io26",
  },
  {
    date: "2026-07-28",
    title: "Spec 2026-07-28: stateless core",
    href: "https://blog.modelcontextprotocol.io/posts/2026-07-28/",
  },
  {
    date: "2026-08-22",
    title: "MCP roadmap: messaging, identity, discovery",
    href: "https://modelcontextprotocol.io/development/roadmap",
  },
  {
    date: "2026-10-05",
    title: "Draft Events extension proposed (SEP-3415)",
    href: "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3415",
  },
  {
    date: "2026-11-11",
    title: "MCP moves to two spec releases a year",
    href: "https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/",
  },
  {
    date: "2026-11-19",
    title: "SEP-3415 Final; Events extension in Beta",
    href: "https://modelcontextprotocol.io/extensions/events/overview",
  },
  {
    date: "2026-11-23",
    title: "OpenCode 2.4 defaults to stateless negotiation and event automations",
    href: "https://github.com/anomalyco/opencode/releases/tag/v2.4.0",
  },
  {
    date: "2026-11-24",
    title: "Claude Code documents Skills over MCP in public beta",
    href: "https://code.claude.com/docs/en/mcp#use-skills-from-mcp-servers",
  },
  {
    date: "2026-11-30",
    title: "Cursor is now Grok Build",
    href: "https://grok.com/news/cursor-is-now-grok-build",
  },
  {
    date: "2026-12-16",
    title: "Claude Code subscribes to MCP events in beta",
    href: "https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server",
  },
  {
    date: "2026-12-17",
    title: "OpenCode 2.6 loads skills from MCP servers by default",
    href: "https://opencode.ai/docs/skills#mcp-skills",
  },
  {
    date: "2026-12-18",
    title: "Claude Code makes skills from MCP servers generally available",
    href: "https://github.com/anthropics/claude-code/releases/tag/v2.1.353",
  },
  {
    date: "2026-12-22",
    title: "Codex 0.180 follows MCP tasks to completion",
    href: "https://github.com/openai/codex/releases/tag/rust-v0.180.0",
  },
] satisfies readonly TimelineEvent[];

export const news = [
  {
    slug: "opencode-mcp-events-poll-2-7",
    title: "OpenCode 2.7 polls MCP servers that can't push events",
    publishedAt: "2026-12-29",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.7.0",
    summary:
      "Event-triggered automations and the event list now accept event types that a server offers only for polling, using events/poll; push stays preferred and webhook-only events are still rejected. The API still marks event automations experimental, so Push events stays Partial. The release also restarts stdio servers on the legacy handshake when they reject initialize after a late discovery reply, refreshes a shared connection's tool list on reconnect, keeps a token refresh that answers after 30 seconds, registers a new OAuth client after invalid_client, and loads MCP skills before external plugins.",
  },
  {
    slug: "grok-build-desktop-mcp-sign-in-3-36",
    title: "Grok Build Desktop 3.36 asks to sign in to plugin MCP servers",
    publishedAt: "2026-12-23",
    sourceName: "Grok Build changelog",
    sourceUrl: "https://grok.com/product/build/changelog",
    summary:
      "In the desktop app, formerly Cursor, an agent that reaches a plugin MCP server you haven't signed in to asks you to sign in instead of failing, Sign In works after a server refused a refresh, and a slow server no longer holds up the others. Custom OAuth servers from more providers sign in, a missing client-secret environment variable is named, remote plugin servers connect through your system or PAC proxy, and team MCP deny rules also block addresses written without //. Statuses stay unchanged.",
  },
  {
    slug: "factory-droid-mcp-fixes-1-41",
    title: "Factory Droid 1.34 to 1.41 keep MCP servers connected and explain blocks",
    publishedAt: "2026-12-23",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "1.34.0 lets a tool call ride out a short MCP server restart, keeps a server connected after one of its tools returns an error, names a configured tool that no server offers, and adds Sign in again to a connected server's menu. 1.38.0 shows the arguments an MCP tool call would send on approval cards in the app, stops starting a responsive stdio server twice, and lets the SDK read and edit MCP server settings without a session. 1.39.0 reports a server blocked by a network gateway instead of asking you to sign in, and 1.41.0 registers only the callback addresses an MCP sign-in needs. Statuses stay unchanged.",
  },
  {
    slug: "codex-mcp-tasks",
    title: "Codex 0.180 follows long-running MCP tasks to completion",
    publishedAt: "2026-12-22",
    sourceName: "Codex release notes",
    sourceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.180.0",
    summary:
      "When a server on 2026-07-28 accepts a tool call as a task, Codex polls it until it finishes, answers the server's input requests, cancels the task if the call is dropped, and shows live progress in the TUI and codex exec. Eligible stdio servers negotiate 2026-07-28 by default, while HTTP servers need mcp_2026_07_28, so Tasks moves from No to Partial. The release also adds an opt-in mcp_direct_call_mixed_output feature that sends a direct MCP call's structured JSON followed by its content blocks.",
  },
  {
    slug: "opencode-mcp-oauth-refresh-2-6-7",
    title: "OpenCode 2.6.7 keeps MCP sign-ins through token refresh",
    publishedAt: "2026-12-22",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.6.7",
    summary:
      "MCP OAuth sessions survive a refresh: a credential refused with a 401 is dropped in place, invalid_scope errors retry without a scope, and no new refresh starts while a connection closes. The desktop app adds Sign out for signed-in MCP servers, shows MCP arguments in permission prompts, and stops retrying MCP connections for missing locations. Statuses stay unchanged.",
  },
  {
    slug: "claude-code-mcp-sign-in-fixes-2-1-354",
    title: "Claude Code 2.1.354 fixes Microsoft Entra MCP sign-in",
    publishedAt: "2026-12-21",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.354",
    summary:
      "Sign-in works for some MCP servers that use Microsoft Entra ID, claude mcp login no longer signs you out when run without a terminal, such as in CI, and /mcp says what to check instead of showing raw HTML when a server answers client registration with an error page. MCP sign-ins that Claude starts finish from the browser again, without the confirmation 2.1.353 added. In the terminal, VS Code and the desktop app, Claude can send local files to connectors that support it and save files they offer, in beta; Team and Enterprise owners turn on file transfers. Statuses stay unchanged.",
  },
  {
    slug: "claude-code-mcp-skills-ga",
    title: "Claude Code 2.1.353 makes skills from MCP servers generally available",
    publishedAt: "2026-12-18",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.353",
    summary:
      "Skills from MCP servers leave public beta. They are on for Pro, Max and Ultra sign-ins and API keys, and the docs say they turn on by default for Team and Enterprise on January 21, 2027; claude -p, GitHub Actions and the Agent SDK still don't get them, so Skills over MCP stays Partial. The release also reconnects HTTP servers that answer \"Invalid session ID\" after a restart, stops tool calls failing when only a server's notification stream dropped or while you answer its question, and stops missing tool list changes during a call.",
  },
  {
    slug: "opencode-mcp-skills-default",
    title: "OpenCode 2.6 loads skills from MCP servers by default",
    publishedAt: "2026-12-17",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.6.0",
    summary:
      "2.6.0 removes the mcp_skills flag: servers that offer io.modelcontextprotocol/skills add their skills as <server>:<skill> in every build, and the skills docs now cover them, including a per-version ask rule and a managed skill.use policy to block them. Skills over MCP moves from Partial to Yes. The same release retries transient MCP resource reads, stops cutting MCP tool descriptions at 2,048 characters, and reconnects remote servers that answer 404 during a restart. Its new native desktop app shipped without MCP Apps; 2.6.3 restores them behind the mcp_apps flag and keeps late MCP responses from showing as disconnect errors. 2.6.4 signs in to Microsoft Entra-backed MCP servers with multi-tenant issuers.",
  },
  {
    slug: "codex-mcp-http-startup-retry",
    title: "Codex 0.179 restores MCP tools after temporary HTTP startup failures",
    publishedAt: "2026-12-17",
    sourceName: "Codex release notes",
    sourceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.179.0",
    summary:
      "MCP tools come back on later turns after an HTTP server fails to start for a moment, /mcp login autocompletes server names, and OAuth callbacks keep IPv6 loopback addresses and explicit ports. 0.178.0 stops child processes left behind by local MCP servers on Unix and lets you choose a custom MCP footer from /statusline. Statuses stay unchanged.",
  },
  {
    slug: "claude-code-mcp-events-beta",
    title: "Claude Code 2.1.349 to 2.1.352 add MCP event subscriptions in beta",
    publishedAt: "2026-12-17",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.349",
    summary:
      "2.1.349 lets Claude subscribe to events from MCP servers on 2026-07-28, such as a finished build, and start working when one arrives. It is an opt-in public beta on Pro, Max and Ultra: start with CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1, keep Code Mode off, and use a server you added to Claude Code, since claude.ai connectors are not supported yet. 2.1.349 also prompts to sign in when a server asks for authentication during a tool call and keeps a server's other tools when one is malformed on cloud providers, with API keys, or on the newest MCP protocol. 2.1.352 stops subscriptions ending after 30 minutes in Remote Control, VS Code and Claude Desktop sessions, accepts deny and ask rules on one MCP tool parameter in settings files, lists .mcp.json servers waiting for approval in /mcp, and removes the experimental XAA sign-in. Push events stays Partial.",
  },
  {
    slug: "grok-build-desktop-mcp-recovery",
    title: "Grok Build Desktop 3.35 restarts failed MCP servers on its own",
    publishedAt: "2026-12-16",
    sourceName: "Grok Build changelog",
    sourceUrl: "https://grok.com/product/build/changelog",
    summary:
      "In the desktop app, formerly Cursor, a server that fails to start is restarted after a growing wait, Retry reloads only the failing server, a call no longer waits for slower servers to list their tools, and a server that can't start says what went wrong. A plugin's MCP servers work in SSH projects, a repository's MCP settings can't start commands you haven't approved, and a plugin can't run MCP servers its listing doesn't show. Statuses stay unchanged.",
  },
  {
    slug: "claude-code-mcp-tasks-skills-cloud-providers",
    title: "Claude Code 2.1.347 and 2.1.348 bring MCP tasks and skills to cloud providers",
    publishedAt: "2026-12-15",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.347",
    summary:
      "2.1.347 runs MCP tasks in forks, in subagents in VS Code and Claude Desktop, and in both apps on Bedrock, Vertex and Foundry; CLAUDE_CODE_DISABLE_MCP_TASKS=1 turns them off. Skills from MCP servers (beta) work on Bedrock, Vertex, Foundry and other clouds, except in claude -p, once an admin sets disableDirectMcpSkills to false. /logout asks MCP servers to revoke recently used logins where possible, Re-authenticate in /mcp no longer signs you out of some servers, tools no longer go missing when an HTTP server's first tool list is cut off, and cloud sessions on self-hosted runners show MCP forms and links. 2.1.348 fixes some HTTP servers losing their tools after a short network loss, a 2.1.347 regression, some MCP forms being cancelled after a sign-in or reconnect or staying open after the server cancelled them, and HTTP tool calls timing out after 60 seconds while a form is open. Tasks and Skills over MCP stay Partial.",
  },
  {
    slug: "factory-droid-connectors-and-mcp",
    title: "Factory Droid 1.33 opens connectors and MCP servers from one place",
    publishedAt: "2026-12-12",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "Connectors and MCP servers now open from one entry point, and Droid shows a link to connect an app it needs. Statuses stay unchanged.",
  },
  {
    slug: "factory-droid-mcp-tool-names",
    title: "Factory Droid 1.32 renames MCP tools, and 1.32.1 accepts the old names",
    publishedAt: "2026-12-11",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "1.32.0 changes MCP tool names, so a hook matcher must use the name Droid lists for the tool. 1.32.1 accepts the older names again in tool selection flags, custom Droid tool lists, MCP server settings and hooks. 1.31.0 makes rows in /mcp clickable. Statuses stay unchanged.",
  },
  {
    slug: "claude-code-mcp-fixes-2-1-346",
    title: "Claude Code 2.1.341 to 2.1.346 bring MCP links and forms to VS Code",
    publishedAt: "2026-12-11",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.346",
    summary:
      "2.1.346 lets the VS Code extension open links that MCP servers ask for, such as sign-in pages, and show their forms in the panel's old look. It also picks up tool changes from servers that don't declare tools.listChanged, saves background MCP results over 50,000 characters to a file unless a tool raises the limit with anthropic/maxResultSizeChars, and hides secret header and environment values in claude mcp get. 2.1.345 fixes \"Prompt is too long\" when MCP tools are too large for one request and servers being skipped for up to 15 minutes after a settings fix. 2.1.341 fixes remote servers asking for sign-in again after several sessions used them at once, and makes tools without their own setting on organization-limited claude.ai connectors ask before every use. Statuses stay unchanged.",
  },
  {
    slug: "codex-legacy-mcp-discovery-fallback",
    title: "Codex 0.176 reconnects legacy MCP servers that reject discovery",
    publishedAt: "2026-12-10",
    sourceName: "Codex release notes",
    sourceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.176.0",
    summary:
      "Legacy MCP servers that reject the stateless discovery request over HTTP or stdio connect again. TypeScript SDK users no longer need to install the MCP SDK separately for type declarations. HTTP servers still default to 2025-06-18, so Stateless spec stays Partial.",
  },
  {
    slug: "grok-build-desktop-mcp-sign-in",
    title: "Grok Build Desktop 3.33 and 3.34 explain failed MCP sign-ins",
    publishedAt: "2026-12-10",
    sourceName: "Grok Build changelog",
    sourceUrl: "https://grok.com/product/build/changelog",
    summary:
      "In the desktop app, formerly Cursor, 3.33 makes Always Run on an MCP tool approve its requests already waiting and shows sign-in progress with Cancel and Reopen. 3.34 says why an MCP sign-in failed and names missing setup values, signs in to Box from the app, and stops passing your Grok Build sign-in to MCP servers on your computer. Hooks on MCP tool calls receive the call ID and server name, and project servers that use ${workspaceFolder} start in the project's folder. Statuses stay unchanged.",
  },
  {
    slug: "opencode-mcp-apps-resources-2-5-1",
    title: "OpenCode 2.5.1 keeps MCP Apps resources away from the model",
    publishedAt: "2026-12-09",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.5.1",
    summary:
      "MCP Apps ui:// resources no longer appear in the model's resource list. Interrupted Code Mode sub-calls are recorded separately from errors. MCP Apps stays Partial behind the mcp_apps flag.",
  },
  {
    slug: "factory-droid-mcp-sign-in-keys",
    title: "Factory Droid 1.30 fixes keys and token refresh in MCP sign-in",
    publishedAt: "2026-12-09",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "During MCP sign-in, Esc now skips only the server signing in and Ctrl+C exits the sign-in. A saved MCP sign-in now refreshes only with the service that issued it. OAuth stays Yes.",
  },
  {
    slug: "opencode-mcp-apps-desktop",
    title: "OpenCode 2.5 renders MCP Apps in the desktop app behind a flag",
    publishedAt: "2026-12-08",
    sourceName: "OpenCode pull request",
    sourceUrl: "https://github.com/anomalyco/opencode/pull/68890",
    summary:
      "With the experimental mcp_apps flag on, the desktop app draws an MCP tool's interactive view in a sandboxed frame under the call, including calls made from Code Mode, and the view can call tools its server opens to the app through the session's permission checks. The TUI and web app show the text result. The flag is off in releases until you turn it on in Settings > Experimental, with experimental.mcp_apps: true, or OPENCODE_FLAGS=mcp_apps, and the release notes list only its experimental API endpoints, so MCP Apps moves from No to Partial. Remote servers on 2026-07-28 now share one connection across directories by default; pool: false opts out.",
  },
  {
    slug: "claude-code-mcp-fixes-2-1-340",
    title: "Claude Code 2.1.339 and 2.1.340 add VS Code MCP forms and fix tool calls",
    publishedAt: "2026-12-08",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.340",
    summary:
      "2.1.339 adds forms for answering MCP input requests to the VS Code extension's new look, makes Ctrl+C and Ctrl+D cancel MCP server forms when pressed twice, keeps quoted arguments together in MCP prompt commands, and lets Claude see images in failed MCP tool results. 2.1.340 fixes MCP tools staying unavailable after a slow reply from a remote server, calls hanging after a bad reply, and results with many images being cut short. Auto mode now blocks browser and simulator actions from MCP servers, such as Playwright clicks, when its safety check flags them, even if a rule allows them. Statuses stay unchanged.",
  },
  {
    slug: "opencode-mcp-file-results-2-4-6",
    title: "OpenCode 2.4.6 fixes MCP file results and Dropbox rate limits",
    publishedAt: "2026-12-07",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.4.6",
    summary:
      "MCP file results drop MIME parameters so stored media is classified by its bare type, Dropbox MCP connects without the ?codemode query parameter that triggered 429 rate limits, and MCP lazy-loading is faster. Subagent prompt automations can set a target model. Statuses stay unchanged.",
  },
  {
    slug: "grok-build-mcp-doctor-cursor-config",
    title: "Grok Build 2.0.13 names Cursor MCP servers in grok mcp doctor",
    publishedAt: "2026-12-05",
    sourceName: "Grok Build changelog",
    sourceUrl: "https://grok.com/product/build/changelog",
    summary:
      "grok inspect and grok mcp doctor name servers from ~/.cursor/mcp.json or a project's .cursor/mcp.json, and doctor quotes a working --trust command. MCP servers blocked by team policy show as failed in /mcps. Statuses stay unchanged.",
  },
  {
    slug: "opencode-mcp-resilience",
    title: "OpenCode 2.4.5 keeps MCP tools through dropped connections",
    publishedAt: "2026-12-04",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.4.5",
    summary:
      "When an MCP server drops, its tools stay listed and the next call reconnects; new sessions start from each server's saved tool list instead of waiting for it to connect, and a server whose command is missing or whose URL answers 404 or 410 is dropped. The mcp_resilience flag is removed. The Code Mode catalog now lists only namespaces and pinned tools, and the model finds the rest with search. The release also fixes several MCP reconnect and sign-in failures. Statuses stay unchanged.",
  },
  {
    slug: "claude-code-mcp-fixes-2-1-337",
    title: "Claude Code 2.1.336 and 2.1.337 fix MCP tool loading and sign-in",
    publishedAt: "2026-12-04",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.337",
    summary:
      "2.1.336 removes a delay of up to 25 seconds before tools appear from HTTP servers whose change-notification stream is never acknowledged. 2.1.337 stops a sign-in from VS Code, Claude Desktop or Remote Control deleting a working MCP sign-in another session stored, keeps MCP skills from disappearing when a server rate-limits a second request at startup, and lets Claude reload the MCP tools it had loaded before a compaction on third-party providers or with telemetry or feature flags off. Hooks now receive built_in in MCP server details. Statuses stay unchanged.",
  },
  {
    slug: "factory-droid-sdk-preloaded-mcp-tools",
    title: "Factory Droid 1.28 lets SDK sessions start with MCP tools loaded",
    publishedAt: "2026-12-04",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "SDK callers can start a session with chosen MCP tools already loaded for its first message. Signing in to an MCP server that refuses Factory's usual sign-in now completes instead of erroring, and the MCP catalog lists many more remote servers. Statuses stay unchanged.",
  },
  {
    slug: "codex-numeric-mcp-forms",
    title: "Codex 0.174 fills numeric MCP form fields in the terminal",
    publishedAt: "2026-12-03",
    sourceName: "Codex release notes",
    sourceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.174.0",
    summary:
      "TUI elicitation forms now accept integer and number fields with defaults and bounds checks, name the requesting server, and show a URL request's instructions on the Finish in Browser screen. When an HTTP server's session expires while Codex answers an elicitation, in-flight calls fail instead of staying pending and the next call reconnects, and servers that reject the stateless discovery probe with a bare HTTP 400 fall back to the initialize handshake. HTTP servers still default to 2025-06-18, so Stateless spec stays Partial.",
  },
  {
    slug: "grok-build-cimd-only-sign-in",
    title: "Grok Build 2.0.9 signs in to MCP servers that only support CIMD",
    publishedAt: "2026-12-03",
    sourceName: "Grok Build changelog",
    sourceUrl: "https://grok.com/product/build/changelog",
    summary:
      "MCP sign-in works with servers that only support client metadata documents, and continues when the saved credential store cannot be read. OAuth stays Yes.",
  },
  {
    slug: "factory-droid-mcp-sign-in-fixes",
    title: "Factory Droid 1.24 to 1.26 fix MCP sign-in failures",
    publishedAt: "2026-12-03",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "A tool result that looks like an authentication failure no longer clears an MCP sign-in (1.24), a failed sign-in can be retried without leaving other servers disabled (1.25), and servers that advertise their issuer with a trailing slash sign in (1.26). OAuth stays Yes.",
  },
  {
    slug: "opencode-mcp-skills-without-prompt",
    title: "OpenCode 2.4.4 stops asking before loading MCP skills",
    publishedAt: "2026-12-02",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.4.4",
    summary:
      "Versioned MCP skills now load without an approval prompt by default; a skill rule for *@sha256:* set to ask brings back the 2.4.3 prompt. MCP skills remain behind the mcp_skills flag, so Skills over MCP stays Partial. Instructions from MCP clients attached through the experimental client-mcp API now reach the model, and an in-flight tool call cut off by a session-expiry reconnect is retried.",
  },
  {
    slug: "claude-code-mcp-add-web",
    title: "Claude Code 2.1.335 adds claude.ai connectors from the terminal",
    publishedAt: "2026-12-02",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.335",
    summary:
      "claude mcp add --web <name> <url> adds a remote MCP server as a claude.ai connector on paid plans. Servers with five-minute OAuth access tokens no longer refresh before every request, and MCP forms accept input after an optional field is emptied. Under an Enterprise Admin Console policy that turns local MCP servers off, Claude Code now stops local servers an admin has not allowlisted. Statuses stay unchanged.",
  },
  {
    slug: "codex-default-stdio-discovery",
    title: "Codex 0.173 tries stateless MCP on local stdio servers by default",
    publishedAt: "2026-12-01",
    sourceName: "Codex release notes",
    sourceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.173.0",
    summary:
      "MCP connection sharing is now on by default, so eligible local stdio servers are probed for 2026-07-28 and fall back to the initialize handshake, including older servers that require initialize first. HTTP servers still default to 2025-06-18 unless mcp_2026_07_28 is set, so Stateless spec stays Partial. Command hooks and hooks that run an MCP tool can also set onFailure to block, so a failed PreToolUse check stops the tool from running.",
  },
  {
    slug: "cursor-is-now-grok-build",
    title: "Cursor is now Grok Build",
    publishedAt: "2026-11-30",
    sourceName: "Grok",
    sourceUrl: "https://grok.com/news/cursor-is-now-grok-build",
    summary:
      "Cursor becomes the Grok Build desktop app, whose rewritten Agents Window is in open beta, and the Grok Build TUI now runs Cursor's agent harness. Cursor's docs, including its MCP page, now redirect to docs.grok.com, which lists the same MCP support: Tools, Prompts, Resources, Roots, Elicitation, and Apps. Grok Build 2.0 reads existing MCP servers; Grok Build 1.x stays available with build = \"legacy\". The board keeps the desktop app under Cursor and the TUI under Grok, and statuses stay unchanged.",
  },
  {
    slug: "opencode-mcp-skill-approval",
    title: "OpenCode 2.4.3 asks before loading MCP skills",
    publishedAt: "2026-11-29",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.4.3",
    summary:
      "A skill from an MCP server now asks for approval before it loads, and the approval covers one version of the skill. The feature stays behind the mcp_skills flag. The release also falls back to the legacy handshake when the stateless probe gets an HTTP 5xx, sends granted scopes on token refresh, which fixes Microsoft Entra, and adds a Desktop view for event-driven automations. Statuses stay unchanged.",
  },
  {
    slug: "opencode-experimental-mcp-skills",
    title: "OpenCode 2.4.2 ships experimental skills from MCP servers",
    publishedAt: "2026-11-25",
    sourceName: "OpenCode source",
    sourceUrl:
      "https://github.com/anomalyco/opencode/blob/v2.4.2/packages/schema/src/config/flag.ts",
    summary:
      "The 2.4.2 release adds an mcp_skills flag that loads skills from servers offering io.modelcontextprotocol/skills, named <server>:<skill>. It is off in releases until you set experimental.mcp_skills: true or OPENCODE_FLAGS=mcp_skills, and the release notes and skills docs do not mention it, so Skills over MCP moves from No to Partial. The release also fixes MCP sign-in for server URLs with a query string and denied tools staying visible after a blanket deny followed by narrower denies, and keeps automations running after a failed run.",
  },
  {
    slug: "factory-droid-mcp-reconnect-localhost-callback",
    title: "Factory Droid 1.20 and 1.21 reopen dropped MCP connections",
    publishedAt: "2026-11-25",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "Droid 1.20 reopens a dropped MCP connection instead of failing every later tool call. Droid 1.21 lets an MCP server use a localhost sign-in callback instead of a loopback address. OAuth stays Yes.",
  },
  {
    slug: "claude-code-mcp-skills-menu-sse-fix",
    title: "Claude Code 2.1.332 lists MCP skills and fixes SSE reconnects",
    publishedAt: "2026-11-24",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.332",
    summary:
      "The release notes list MCP skills, in beta since 2.1.331, as server:skill in the / menu. SSE servers no longer hang or refuse every tool call after their event stream drops and returns on a new endpoint. MCP task IDs up to 1,024 characters work, the terminal no longer freezes while a local server floods its standard output, and Code Mode tool search shows long MCP descriptions whole where they fit. Statuses stay unchanged.",
  },
  {
    slug: "cursor-ide-mcp-admin-limits",
    title: "Cursor IDE 3.31 shows where admins limit MCP servers and tools",
    publishedAt: "2026-11-20",
    sourceName: "Cursor IDE release notes",
    sourceUrl: "https://cursor.com/docs/release-notes/ide",
    summary:
      "Customize shows per-surface admin limits such as Local: Read-Only or Cloud: Blocked, and a team deny rule for a server URL also blocks the same endpoint with a query string, extra slashes, or the other of http and https. A broken mcp.json gets a row with the error and line number. MCP sign-in works when the default local callback port is in use, servers no longer show no tools after a failed listing, and blocked servers stop running.",
  },
  {
    slug: "claude-code-live-mcp-skills",
    title: "Claude Code documents live MCP skills in public beta",
    publishedAt: "2026-11-24",
    sourceName: "Claude Code docs",
    sourceUrl: "https://code.claude.com/docs/en/mcp#use-skills-from-mcp-servers",
    summary:
      "Verified 2026-11-24: Claude Code 2.1.331 can load skills from connected MCP servers and expose them as /<server>:<skill>. Supported terminal and local Desktop sessions need a supported model, direct Anthropic access and feature-flag fetching. Pro, Max and Ultra logins have access; Team and Enterprise require admin enablement. VS Code and API/Console access are rolling out. Cloud, headless, Agent SDK and cloud-provider sessions are excluded, so Skills over MCP moves from No to Partial.",
  },
  {
    slug: "claude-code-mcp-tasks-more-surfaces",
    title: "Claude Code documents MCP tasks in subagents, VS Code and Desktop",
    publishedAt: "2026-11-24",
    sourceName: "Claude Code docs",
    sourceUrl: "https://code.claude.com/docs/en/mcp#mcp-tasks-that-run-on-the-server",
    summary:
      "Verified 2026-11-24: version 2.1.331 supports tasks in eligible non-fork subagents and VS Code/local Desktop sessions with feature-flag fetching. Those apps cannot display task questions and cancel unless an Elicitation hook accepts. Desktop connectors and servers from claude_desktop_config.json are excluded. Anthropic-hosted cloud sessions support eligible claude.ai connectors, with separate restrictions on scheduled work and project/plugin servers. Tasks stays Partial.",
  },
  {
    slug: "factory-droid-mcp-consent-option",
    title: "Factory Droid 1.19 adds an MCP sign-in consent option",
    publishedAt: "2026-11-24",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "An MCP server can now be configured to skip the forced consent step when it blocks sign-in. This extends the existing OAuth flow; OAuth stays Yes.",
  },
  {
    slug: "opencode-default-stateless-and-events",
    title: "OpenCode 2.4 defaults to stateless MCP and event automations",
    publishedAt: "2026-11-23",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.4.0",
    summary:
      "Local and remote servers now try 2026-07-28 before falling back to the legacy handshake, moving stateless support to Yes. Events push delivery follows the Beta extension with argument checks, heartbeats and reconnects. Event-triggered automations run prompts, Code Mode or shell commands by default; automations: false disables them. The mcp_events flag is removed, but the tagged client API still labels Events experimental, so push events stays Partial.",
  },
  {
    slug: "claude-code-cloud-provider-code-mode",
    title: "Claude Code 2.1.331 brings Code Mode to cloud providers",
    publishedAt: "2026-11-23",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.331",
    summary:
      "Interactive terminal Code Mode now supports Amazon Bedrock, Google Agent Platform, Microsoft Foundry and Claude Platform on AWS. It remains experimental and opt-in, with model, account and gateway restrictions. MCP tool search in Code Mode includes more of each tool's description. The release also fixes MCP calls hanging for up to 30 minutes on malformed replies from local or WebSocket servers.",
  },
  {
    slug: "codex-lazy-stdio-startup",
    title: "Codex 0.172 starts cached stdio MCP servers on first use",
    publishedAt: "2026-11-23",
    sourceName: "Codex release notes",
    sourceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.172.0",
    summary:
      "Optional stdio MCP servers with a usable cached tool list now start on their first tool call by default. This delays starting the server process; deferred tool descriptions were already supported. The TUI also completes supported slash-command arguments, such as /mcp lo to /mcp login.",
  },
  {
    slug: "factory-droid-group-mcp-allowlists",
    title: "Factory Droid 1.17 adds group-specific MCP allowlist entries",
    publishedAt: "2026-11-21",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "Admins can add MCP servers for a user group on top of the organization allowlist. Per-tool filtering stays Yes. Live MCP health now stays in the footer while the startup header shows counts.",
  },
  {
    slug: "claude-code-mcp-background-handoff",
    title: "Claude Code 2.1.330 keeps MCP tasks running across background handoffs",
    publishedAt: "2026-11-20",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.330",
    summary:
      "Moving a session to the background no longer reports its MCP task as stopped: the background session follows it, except when the server uses stdio or sets headers. Shared subagent MCP servers stay connected until their remaining users finish. The release also fixes missing @-mentioned connector and plugin resources, rejected input schemas failing turns, and Code Mode ignoring MCP end-turn requests in auto or bypass mode. Denying a connector by name now blocks only that name; deny its exact URL to block every connector there.",
  },
  {
    slug: "factory-droid-mcp-auth-links",
    title: "Factory Droid 1.16 makes MCP sign-in links clickable",
    publishedAt: "2026-11-20",
    sourceName: "Factory release notes",
    sourceUrl: "https://docs.factory.com/changelog/release-notes",
    summary:
      "MCP authorization links are now clickable in MCP views and command output. This improves the existing browser sign-in flow; OAuth remains Yes on the board.",
  },
  {
    slug: "mcp-events-beta",
    title: "MCP Events becomes an official Beta extension",
    publishedAt: "2026-11-19",
    sourceName: "MCP",
    sourceUrl: "https://modelcontextprotocol.io/extensions/events/overview",
    summary:
      "SEP-3415 reached Final on November 19. The official io.modelcontextprotocol/events extension is Beta and defines event discovery plus poll, push, and webhook delivery, with cursors for resumption. OpenCode's initial experimental event watches predated finalization. Claude Code Channels remain a separate client capability.",
  },
  {
    slug: "claude-code-mcp-reconnect-and-code-mode",
    title: "Claude Code 2.1.329 repairs MCP task recovery and Code Mode waits",
    publishedAt: "2026-11-19",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.329",
    summary:
      "Background MCP tasks no longer stall after a slow reconnect leaves most HTTP servers on an older protocol version: Claude Code reconnects them automatically. Code Mode scripts wait up to ten minutes for most long MCP calls instead of receiving a moved-to-background message, and an MCP form or link prompt no longer consumes that script limit. The release also stops a pending token refresh from restoring a cleared MCP login and reports tools that could not be loaded in tool-search sessions.",
  },
  {
    slug: "codex-enterprise-mcp-without-refresh-token",
    title: "Codex 0.171 fixes enterprise MCP sign-in without refresh tokens",
    publishedAt: "2026-11-19",
    sourceName: "Codex release notes",
    sourceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.171.0",
    summary:
      "Enterprise MCP sign-in now works with identity providers that issue ID tokens without refresh tokens. This repairs the existing enterprise-managed authorization flow; OAuth remains Yes on the board.",
  },
  {
    slug: "opencode-mcp-event-automations",
    title: "OpenCode 2.3.1 lets MCP events trigger automations",
    publishedAt: "2026-11-17",
    sourceName: "OpenCode release notes",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.3.1",
    summary:
      "Experimental automations can react to a pushed MCP event by sending a prompt to a session or a new subagent, or by running Code Mode that decides whether to send one. In 2.3.1, event watches require both automations and mcp_events. Code Mode catalog tool summaries also grow from 120 to 500 characters, and search accepts a string as shorthand.",
  },
  {
    slug: "codex-mcp-oauth-races",
    title: "Codex 0.170 fixes MCP credential races",
    publishedAt: "2026-11-17",
    sourceName: "Codex release notes",
    sourceUrl: "https://github.com/openai/codex/releases/tag/rust-v0.170.0",
    summary:
      "MCP OAuth credential writes and refreshes now handle cancellation, login, and logout races. The release also adds experimental separation of identically named MCP servers across environments.",
  },
  {
    slug: "cursor-cli-mcp-resource-permissions",
    title: "Cursor CLI checks MCP resource saves and connects local worker servers",
    publishedAt: "2026-11-17",
    sourceName: "Cursor CLI release notes",
    sourceUrl: "https://cursor.com/docs/release-notes",
    summary:
      "MCP resource downloads follow file-write rules and approvals, must stay inside the workspace, and are refused in Ask and Plan modes. Self-hosted workers now connect URL servers in ~/.cursor/mcp.json at localhost, 127.0.0.1, or [::1]; other URL servers still run on Cursor's backend.",
  },
  {
    slug: "claude-code-mcp-result-and-form-fixes",
    title: "Claude Code 2.1.326 fixes MCP result mix-ups and input forms",
    publishedAt: "2026-11-16",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.326",
    summary:
      "Parallel MCP calls no longer read another call's saved result when two long results arrive in the same millisecond. Tool search fixes exact-name lookups loading a different server's tool. Input forms now accept Tab and Shift+Tab between fields and clear a required field's tick when emptied. These are fixes to existing support; the board's statuses stay unchanged.",
  },
  {
    slug: "grok-stateless-http-source",
    title: "Grok's public source supports stateless MCP on HTTP, not stdio",
    publishedAt: "2026-11-16",
    sourceName: "Grok Build source",
    sourceUrl:
      "https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/crates/codegen/xai-grok-mcp/src/servers.rs",
    summary:
      "Verified in public source on 2026-11-16: Grok probes server/discover for revision 2026-07-28 on HTTP, including OAuth, and the ACP bridge for in-process SDK servers, with legacy fallback. It handles elicitation input_required round trips on modern connections with an input handler; ACP does not advertise elicitation. Stdio still uses the 2025-11-25 initialize handshake. The shipping version is not verified, so the board scores stateless support partial.",
  },
  {
    slug: "claude-code-mcp-task-recovery",
    title: "Claude Code 2.1.325 lets MCP task questions wait for you",
    publishedAt: "2026-11-13",
    sourceName: "Claude Code release notes",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.325",
    summary:
      "Esc on a background MCP task's question now means answer later: nothing is sent to the server, and Enter in /tasks reopens the question. Background tasks resume polling after a later call reconnects the server, and questions wait until you send or clear a draft. New cloud sessions also load up to 16,384 characters per tool-search description instead of 4,096. Tasks remains public beta and partial on the board.",
  },
  {
    slug: "opencode-2-3-mcp-events",
    title: "OpenCode 2.3 adds experimental MCP events",
    publishedAt: "2026-11-13",
    sourceName: "GitHub",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.3.0",
    summary:
      "Behind the mcp_events flag, OpenCode lists and streams events from servers that offer io.modelcontextprotocol/events, and a watch_mcp_event tool wakes a session when one arrives. This release implemented the draft; SEP-3415 reached Final on November 19, with the extension in Beta.",
  },
  {
    slug: "cursor-ide-stateless-connections",
    title: "Cursor IDE 3.30 connects stateless-only MCP servers",
    publishedAt: "2026-11-12",
    sourceName: "Cursor IDE release notes",
    sourceUrl: "https://cursor.com/docs/release-notes/ide",
    summary:
      "Verified 2026-11-21: the November 12 IDE release says MCP servers that only support the newer stateless handshake now connect. It also retries connections cut off mid-response and tolerates non-JSON output from stdio servers. The release does not name the protocol revision or establish CLI and Cloud parity, so stateless support moves from No to Partial.",
  },
  {
    slug: "claude-code-code-mode",
    title: "Claude Code adds an experimental Code Mode",
    publishedAt: "2026-11-12",
    sourceName: "Claude Code docs",
    sourceUrl: "https://code.claude.com/docs/en/code-mode",
    summary:
      "Verified 2026-11-18: Code Mode, introduced in 2.1.323, remains experimental and off by default. The 2.1.328 changelog confirms MCP calls from scripts with a fix for servers connected during the previous script, plus MCP prompt caching and server-list notifications. The board now scores Claude Code partial, like Codex's opt-in code mode.",
  },
  {
    slug: "mcp-release-cycle",
    title: "MCP moves to two spec releases a year; next is 2027-03-30",
    publishedAt: "2026-11-11",
    sourceName: "MCP blog",
    sourceUrl: "https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/",
    summary:
      "Specification releases will generally land on the last Tuesday of March and September. The next is targeted for March 30, 2027, as version 2027-03-30.",
  },
  {
    slug: "mcp-files-extension",
    title: "Draft MCP extension for file uploads and downloads",
    publishedAt: "2026-11-10",
    sourceName: "MCP blog",
    sourceUrl:
      "https://blog.modelcontextprotocol.io/posts/exploring-file-uploads-and-downloads-in-mcp/",
    summary:
      "The experimental io.modelcontextprotocol/files extension works with revision 2026-07-28 and later and moves file bytes outside JSON-RPC: a tool returns an upload request, or download targets in _meta. The authors expect it to be stable before the end of the year. No client on this board implements it.",
  },
  {
    slug: "factory-droid-script-mode",
    title: "Factory Droid 1.0 makes code mode the default",
    publishedAt: "2026-10-29",
    sourceName: "Factory",
    sourceUrl: "https://factory.com/news/frontier-harness",
    summary:
      "Droid 1.0 runs most tool calls, MCP included, inside a Script tool: the model writes JavaScript that calls many tools in one request and prints only what it needs. On by default for GPT-6.x, GPT-5.6 Sol, Claude Opus 5 and 5.5, Fable, and Kimi K3. Codex keeps code mode opt-in; OpenCode 2.2 also defaults to Code Mode.",
  },
  {
    slug: "mcp-extension-lifecycle",
    title: "MCP extensions get stages: Apps and Auth Stable, Tasks and Skills Beta",
    publishedAt: "2026-10-29",
    sourceName: "MCP",
    sourceUrl: "https://modelcontextprotocol.io/seps/3392-extension-lifecycle",
    summary:
      "SEP-3392 is Final. Extensions move from Experimental to Beta to Stable or into the core spec, and Experimental and Beta extensions may still break. ext-apps and ext-auth are Stable; ext-skills, ext-tasks, and ext-server-card are Beta.",
  },
  {
    slug: "claude-code-mcp-tasks",
    title: "Claude Code runs MCP Tasks in public beta",
    publishedAt: "2026-10-28",
    sourceName: "Claude Code docs",
    sourceUrl: "https://code.claude.com/docs/en/mcp#mcp-tasks-that-run-on-the-server",
    summary:
      "Claude Code 2.1.304 and later can run a tool call as an MCP task: it polls tasks/get, answers input requests through tasks/update, and cancels with tasks/cancel. On 28 Oct the extension client matrix checked Tasks for Claude Code and Claude.ai. It is the first client on this board with Tasks.",
  },
  {
    slug: "opencode-2-2",
    title: "OpenCode 2.2 defaults MCP to Code Mode and answers elicitation",
    publishedAt: "2026-10-27",
    sourceName: "GitHub",
    sourceUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.2.0",
    summary:
      "OpenCode 2.2.0 is the first 2.x release, installed from opencode.ai/v2/install. MCP tools run through Code Mode by default, with a catalog of about 2,000 tokens in the prompt and search for the rest. Servers can request form or URL input, and a per-server protocol setting opts into 2026-07-28. OpenCode 1 continues as 1.19.5; this board now scores OpenCode 2.",
  },
  {
    slug: "mcp-tasks-events-wg",
    title: "Tasks moves to a new Tasks and Events working group",
    publishedAt: "2026-10-26",
    sourceName: "MCP docs",
    sourceUrl: "https://modelcontextprotocol.io/extensions/client-matrix",
    summary:
      "On 20 Oct the Agents Working Group became an Interest Group, and Tasks moved to a new Tasks and Events Working Group alongside triggers and events. On 26 Oct the extension client matrix gained a Tasks column. MCPJam was the only client checked that day; on 28 Oct the matrix added Claude Code.",
  },
  {
    slug: "mcp-typescript-sdk-http-advisories",
    title: "Three high-severity HTTP advisories in the MCP TypeScript SDK",
    publishedAt: "2026-10-15",
    sourceName: "MCP TypeScript SDK",
    sourceUrl:
      "https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-jm63-cq47-j5jp",
    summary:
      "A shared stateless transport or a single McpServer instance could deliver one HTTP client's responses to another, because messages were matched by JSON-RPC id alone. Separately, servers did not limit body size, batch length, or how many array elements and keys they validated, so one unauthenticated request could exhaust memory. Fixed in @modelcontextprotocol/sdk 1.32.0 and @modelcontextprotocol/server 2.3.0.",
  },
  {
    slug: "mcp-sdk-advisories-2026-10",
    title: "Ten security advisories hit the official MCP SDKs in eight days",
    publishedAt: "2026-10-05",
    sourceName: "MCP TypeScript SDK",
    sourceUrl:
      "https://github.com/modelcontextprotocol/typescript-sdk/security/advisories",
    summary:
      "Six Python and four TypeScript advisories between 28 Sep and 5 Oct. OAuth clients could send credentials to an authorization server the MCP server chose, bearer auth accepted tokens issued for another service, HTTP transports followed cross-origin redirects with custom headers, and TypeScript experimental tasks were not tied to their session. Clients and servers built on these SDKs need the patched releases.",
  },
  {
    slug: "openai-mcp-extensions",
    title: "OpenAI open-sources mcp-extensions for ChatGPT plugins",
    publishedAt: "2026-09-29",
    sourceName: "GitHub",
    sourceUrl: "https://github.com/openai/mcp-extensions",
    summary:
      "OpenAI published openai/mcp-extensions: a toolkit to build MCP-based plugins that feel like native, first-class features of ChatGPT.",
  },
  {
    slug: "mcp-roadmap-2026-08",
    title:
      "MCP roadmap: agentic messaging, HTTP-over-stdio, DPoP, progressive discovery",
    publishedAt: "2026-08-22",
    sourceName: "MCP docs",
    sourceUrl: "https://modelcontextprotocol.io/development/roadmap",
    summary:
      "The 22 Aug 2026 cycle lists Tasks plus server-initiated events, HTTP-over-stdio, DPoP and agent identity, and protocol-level progressive discovery. Those are SEPs. Claude Code runs Tasks in public beta since 28 Oct, and OpenCode 2.3 introduced experimental server-initiated events behind a flag; no client on this board implements HTTP-over-stdio, DPoP, or progressive discovery.",
  },
  {
    slug: "mcp-spec-2026-07-28",
    title: "MCP ships a stateless spec",
    publishedAt: "2026-07-28",
    sourceName: "MCP blog",
    sourceUrl: "https://blog.modelcontextprotocol.io/posts/2026-07-28/",
    summary:
      "Revision 2026-07-28 drops the initialize handshake and session id. Requests carry version and capabilities. Elicitation moves to multi round-trip requests. Tasks and Apps live in the extensions framework. DCR and HTTP+SSE are deprecated.",
  },
  {
    slug: "webmcp-chrome-io-2026",
    title: "Chrome I/O: pages register tools on document.modelContext",
    publishedAt: "2026-05-19",
    sourceName: "Chrome",
    sourceUrl: "https://developer.chrome.com/blog/chrome-at-io26",
    summary:
      "At I/O 2026 Chrome showed WebMCP: a page registers tools for the life of the tab. Origin trial in Chrome 149. The five coding agents on this board do not consume it.",
  },
  {
    slug: "skills-over-mcp-sep-2640",
    title: "SEP-2640: serve Agent Skills as MCP resources",
    publishedAt: "2026-04-16",
    sourceName: "MCP",
    sourceUrl:
      "https://modelcontextprotocol.io/community/working-groups/skills-over-mcp",
    summary:
      "The Skills Over MCP working group is drafting SEP-2640: SKILL.md directories over skill://, listed with skills/list. OpenAI's plugin Scan Tools imports a bounded snapshot.",
  },
  {
    slug: "claude-code-tool-search",
    title: "Claude Code defers MCP schemas until search hits them",
    publishedAt: "2026-04-01",
    sourceName: "Claude Code docs",
    sourceUrl: "https://code.claude.com/docs/en/agent-sdk/tool-search.md",
    summary:
      "Tool Search is native and on by default. Claude Code withholds schemas and hydrates on demand. alwaysLoad keeps a server in context.",
  },
  {
    slug: "cursor-mcp-apps",
    title: "Cursor renders MCP Apps",
    publishedAt: "2026-02-01",
    sourceName: "Cursor docs",
    sourceUrl: "https://docs.grok.com/build/agents-window/mcp",
    summary:
      "Cursor documents Tools, Prompts, Resources, Roots, Elicitation, and the MCP Apps extension. A tool can return interactive UI next to its result.",
  },
  {
    slug: "anthropic-code-execution-with-mcp",
    title: "Anthropic: stop stuffing MCP tools into context, write code instead",
    publishedAt: "2025-11-04",
    sourceName: "Anthropic",
    sourceUrl: "https://www.anthropic.com/research/code-execution-with-mcp",
    summary:
      "Present MCP servers as code APIs. The model loads the tools it needs and filters results in a sandbox. Cloudflare called the same idea Code Mode. Claude Code added experimental, opt-in Code Mode in 2.1.323; the 2.1.328 changelog confirms MCP calls from scripts, so the board scores it partial.",
  },
] satisfies readonly NewsItem[];
