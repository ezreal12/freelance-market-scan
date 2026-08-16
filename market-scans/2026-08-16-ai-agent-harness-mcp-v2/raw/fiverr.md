# Fiverr Raw Data — AI Agent Harness / MCP Market Scan (2026-08-16)

Collected logged out, single browser tab (`tab-1`), per the CAPTCHA-fragility protocol in
`/home/siusiu/.claude/skills/freelance-market-scan/references/fiverr.md`.

Two traps observed and controlled for throughout: (1) `data-gig-id` is `<gigId>_<positionIndex>` —
split on `_` before dedup; (2) the headline "N results" string is only accurate on page 1, never
read from a later page.

Every number below carries its source URL. Phase 1 = one page-1 load per term (headline count,
facets, ~47 gig cards). Phase 2 = 10 gig-detail pages per real term (full tier/price/review data),
done last due to CAPTCHA risk concentration there.

---

## CAPTCHA / block history

Per §7's requirement to keep a running escalation count and return it. Three CAPTCHA events
occurred across this scan's Fiverr work — one in the original collection session, one that
straddled the browser closure that interrupted this run, and one after the resume. All three were
handled per protocol each time: the collecting agent stopped immediately, reported the block
(tabId/url/code) rather than retrying or switching hosts, and waited for the user to clear it
before resuming. This log was added after Checkpoint 2 flagged that none of the three had been
recorded in this raw file — only in transient coordinator messages, which is why it appears here
rather than inline at each term.

| # | Phase / term | Record | URL | Code | Outcome |
|---|---|---|---|---|---|
| 1 | Phase 1, term "MCP" | headline + facet collection | not preserved — this occurred in the original (pre-resume) session; the tab/console state that would carry the exact URL and code was lost when the browser was closed externally, before this log existed to capture it | not preserved | Solved and cleared during the original session (confirmed live by the coordinator at the time). Collection resumed and Phase 1 for "MCP" completed normally — see the "MCP" section above, which carries no gap. |
| 2 | Phase 2, term "coding agent" | ~detail record 4 of 10 | not preserved — same cause as #1: the blocked tab and its URL were lost when the browser closed externally, before the user had a chance to confirm the CAPTCHA had actually cleared | not preserved | **Voided, not solved.** The external browser closure happened before confirmation, so this instance of the CAPTCHA was never verified clear under observation — it simply ceased to exist along with the tab. On resume in a new session, Phase 2 for "coding agent" restarted with fresh navigation from record 4 rather than attempting to reuse or re-verify the old (now-nonexistent) blocked state. |
| 3 | Phase 2, term "MCP" | detail record 9 of 10 | https://www.fiverr.com/sunmeetsingh26/teach-or-help-you-learn-react-nodejs-angular-mongodb-mysql | PXCR10002539 (Fiverr "It needs a human touch" interstitial; ip 175.124.153.75) | **Solved and independently verified.** After the coordinator relayed the user's confirmation, the resuming agent re-checked the page itself (`javascript_tool` read of `document.title` and `document.body.innerText`) before resuming rather than trusting the confirmation alone, confirmed the interstitial was gone and the real gig page ("Teach or help you learn ai development, nextjs, mcp, flutter") was rendering, then continued collection. |

**Total CAPTCHA interruptions this scan (Fiverr only): 3.** Two solved and verified (#1, #3); one
voided by the external browser closure before it could be confirmed either way (#2) — it required
no further action once the resumed session started fresh, since the blocking state it referred to
no longer existed. This count is the number that belongs in the report's Collection Summary per
§7/§9 — do not report "0 CAPTCHA interruptions" or omit the count.

---

## coding agent (Axis A — agent harness)

**Source (page 1, relevance sort):** https://www.fiverr.com/search/gigs?query=coding%20agent

**Headline count:** "1,700+ results" — read from page 1 only, per the trap in the reference doc (the string is not stable on later pages).

### Category facets

| Category | Count |
|---|---|
| AI Development | 900 |
| AI Technology Consulting | 600 |
| Automations & Agents | 400 |
| Software Development | 400 |
| AI Integrations | 100 |
| AI Websites & Software | 90 |
| AI Implementation & Deployment | 60 |
| Development & MVP | 60 |
| AI Chatbot Development | 30 |
| AI Strategy | 10 |

### Seller-details facets

| Facet group | Value | Count |
|---|---|---|
| Seller level | Top Rated Seller | 6 |
| Seller level | Level 2 | 80 |
| Seller level | Level 1 | 100 |
| Seller level | New Seller | 1,500 |
| Hourly rate | Offers hourly rates (New) | 100 |
| Seller type | Agency | 4 |
| Seller availability | Online Now | 200 |
| Seller speaks (top 4 of 23) | English | 900 |
| Seller speaks (top 4 of 23) | Arabic | 100 |
| Seller speaks (top 4 of 23) | Urdu | 80 |
| Seller speaks (top 4 of 23) | Chinese | 70 |
| Seller lives in (top 4 of 47) | United Kingdom | 300 |
| Seller lives in (top 4 of 47) | United States | 200 |
| Seller lives in (top 4 of 47) | Canada | 30 |
| Seller lives in (top 4 of 47) | Argentina | 2 |

### Gig cards (page 1, 47 distinct of 48 slots)

| # | Title | Seller | Level | Rating | Reviews | Price (from, US$) | Fiverr's Choice | Video consult | URL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | I will make an ai agent with claude code, openclaw, hermes or n8n | dario9661 | Level 2 | 5.0 | 20 | 200 |  | Yes | https://www.fiverr.com/dario9661/build-n8n-automation-workflow-n8n-ai-agent-custom-api-integration |
| 2 | I will develop claude code apps ai agents and mcp integrations | susanmetuiwe2 | Level 1 |  |  | 5 |  |  | https://www.fiverr.com/susanmetuiwe2/develop-claude-code-apps-ai-agents-and-mcp-integrations |
| 3 | I will claude code setup claude ai agent, claude website claude cowork ai automation | aus_pelumi | Level 1 | 5.0 | 1 | 10 |  |  | https://www.fiverr.com/aus_pelumi/claude-code-setup-claude-ai-agent-claude-websie-claude-cowork-ai-automation |
| 4 | I will build agentic ai apps with n8n, no code, low code and full stack | sjawad143 | Level 1 | 5.0 | 3 | 150 |  |  | https://www.fiverr.com/sjawad143/high-converting-shopify-landing-page-or-figma-to-shopify |
| 5 | Our agency will be your claude code, claude cowork and claude ai expert | agencies/TECHMA | New Seller (no badge) | 5.0 | 6 | 175 | Yes | Yes | https://www.fiverr.com/masdouk_zoho/set-up-customize-and-automate-your-salesforce |
| 6 | I will claude code setup, claude ai agents, coded apps, claude cowork, ai automation | dev_buldr | Level 1 | 5.0 | 9 | 45 |  |  | https://www.fiverr.com/dev_buldr/teach-you-and-team-how-to-use-claude-code-ai-claude-tutor-claude-ai-trainer |
| 7 | I will build custom claude code skills and agent sdk for your business | shan_designer_1 | Level 1 | 4.7 | 7 | 90 |  |  | https://www.fiverr.com/shan_designer_1/deploy-secure-openclaw-ai-agent-with-multi-platform-integration |
| 8 | I will be your claude code expert, ai agent developer | atishay_jn | Level 1 | 4.9 | 4 | 200 |  |  | https://www.fiverr.com/atishay_jn/be-your-claude-code-expert-for-ai-assisted-development-projects |
| 9 | I will double your earnings with the power of openclaw and claude | pawelstasinski | Vetted Pro |  |  | 300 |  | Yes | https://www.fiverr.com/pawelstasinski/help-you-supercharge-your-business-with-chatgpt |
| 10 | I will claude code expert claude cowork claude ai agent claude coded app claude skill | dami2dami | New Seller (no badge) | 5.0 | 3 | 5 |  |  | https://www.fiverr.com/dami2dami/do-claude-code-automation-fix-claude-cowork-claude-code-setup-claude-ai-agent |
| 11 | I will claude code consultant for ai agents and claude cowork setup | gericolman | Level 1 | 5.0 | 5 | 95 |  |  | https://www.fiverr.com/gericolman/provide-claude-code-setup-and-claude-cowork-training-for-non-technical-teams |
| 12 | I will setup claude code ai agent claude cowork ai automation claude coded app expert | henry_timmie021 | Level 2 | 5.0 | 2 | 40 |  | Yes | https://www.fiverr.com/henry_timmie021/canva-ebook-design-document-design-magazine-manual-guide-notebook-workbook |
| 13 | I will claude code pro whatsapp chatbot n8n multi ai agent jarvis open claw setup | jason_braad | Level 2 |  |  | 40 |  |  | https://www.fiverr.com/jason_braad/claude-code-pro-whatsapp-chatbot-n8n-multi-ai-agent-jarvis-open-claw-setup |
| 14 | I will setup or fix openclaw, hermes agent, claude code or n8n automation | arkstudio2k3 | Level 2 | 4.5 | 27 | 20 |  |  | https://www.fiverr.com/arkstudio2k3/install-and-setup-openclaw-professionally |
| 15 | I will teach you ai agents vibe coding claude code python nextjs and javascript | muhammadhama662 | Level 2 | 4.9 | 271 | 30 |  | Yes | https://www.fiverr.com/muhammadhama662/teach-you-java-script-react-react-native-node-docker |
| 16 | I will do claude code claude coded app claude cowork claude ai agent claude automation | ibraheem_brands | Level 1 | 5.0 | 10 | 30 |  |  | https://www.fiverr.com/ibraheem_brands/setup-install-open-claw-locally-on-vps-automate-with-open-claw-and-open-claw-ai |
| 17 | I will build ai agents using n8n, make com or code from scratch | toleegfx | Level 1 | 5.0 | 1 | 50 |  |  | https://www.fiverr.com/toleegfx/build-ai-agents-using-n8n-make-com-or-code-from-scratch |
| 18 | I will teach claude code setup, build ai apps, websites ai agent | dev_buldr | Level 1 |  |  | 15 |  |  | https://www.fiverr.com/dev_buldr/build-claude-code-app-claude-mvp-saas-website-developer-claude-ai-agent |
| 19 | I will set up claude code expert build claude ai agent, and claude coded app solutions | christ_tinnah | New Seller (no badge) | 5.0 | 1 | 25 |  |  | https://www.fiverr.com/christ_tinnah/reliable-efficient-dataentry-support-detailed-oriented-manage-provide-expert-va |
| 20 | I will fix claude code error debug ai coding agent mcp workflow claude cowork claude ai | richard_rose17 | New Seller (no badge) |  |  | 20 |  |  | https://www.fiverr.com/richard_rose17/develop-full-stack-apps-using-cursor-claude-code-vercel-database-integration |
| 21 | I will build claude code agents, mcp integrations and business automations | websmart2019 | Level 2 |  |  | 100 |  |  | https://www.fiverr.com/websmart2019/build-claude-code-agents-mcp-integrations-and-business-automations |
| 22 | I will build claude code ai agents, claude coded app, claude automation expert | paulsmith097 | New Seller (no badge) |  |  | 20 |  |  | https://www.fiverr.com/paulsmith097/build-claude-code-ai-agents-claude-coded-app-claude-automation-expert |
| 23 | I will ai agent developer spec driven development claude coding | maheenali507 | New Seller (no badge) |  |  | 100 |  |  | https://www.fiverr.com/maheenali507/ai-agent-developer-spec-driven-development-claude-coding |
| 24 | I will claude code setup claude cowork claude ai agent claude automation coded app | seyebigpro0090 | New Seller (no badge) |  |  | 10 |  |  | https://www.fiverr.com/seyebigpro0090/automate-your-business-with-taskmagic-and-zerowork |
| 25 | I will claude ai claude code ai automation ai agent workflow automation ai chatbot n8n | black_bullet | Level 1 |  |  | 15 |  |  | https://www.fiverr.com/black_bullet/build-wix-website-design-redesign-wix-website-wix-online-store-wix-developer |
| 26 | I will be your python ai developer for rag, agents, and automation | adnanit035 | New Seller (no badge) | 5.0 | 122 | 125 |  | Yes | https://www.fiverr.com/adnanit035/python-developer-for-python-programming-script-and-web-scraping-or-automation |
| 27 | I will setup claude code claude cowork cluade ai agent claude fable 5 expert | collinsopeyemi | Level 2 | 5.0 | 1 | 20 |  | Yes | https://www.fiverr.com/collinsopeyemi/setup-claude-code-cluade-ai-agent-claude-fable-5-claude-integrate-ai-automation |
| 28 | I will build a custom ai agent for coding, automation and research | energize7064 | Level 1 |  |  | 350 |  |  | https://www.fiverr.com/energize7064/build-you-a-personal-ai-agent-that-does-your-work-coding-research-automation |
| 29 | I will build your web app, ai agents, and automation as a claude code expert | star_works07 | Level 2 | 5.0 | 2 | 45 |  |  | https://www.fiverr.com/star_works07/build-your-web-app-ai-agents-and-automation-as-a-claude-code-expert |
| 30 | I will do claude code fix claude cowork claude ai agent claude code claude coded app | john_ade21 | New Seller (no badge) |  |  | 25 |  |  | https://www.fiverr.com/john_ade21/create-or-redesign-your-sharetribe-marketplace-responsive-design |
| 31 | I will build production ai agents with claude code, langchain, mcp | oykamal | New Seller (no badge) | 5.0 | 12 | 150 |  |  | https://www.fiverr.com/oykamal/write-a-custom-python-script-for-web-scrapping-data-into-a-csv-file |
| 32 | I will build anthropic claude openclaw ai agent crypto trading bot | dragoldev | Level 1 | 5.0 | 1 | 100 |  |  | https://www.fiverr.com/dragoldev/develop-your-blockchain-and-ai-project-using-solidity-rust-and-python |
| 33 | I will claude code setup ai agent vibe coding web app open claw software developer mcp | hope_jack2 | Level 1 | 5.0 | 1 | 40 |  |  | https://www.fiverr.com/hope_jack2/claude-code-setup-ai-agent-vibe-coding-web-app-open-claw-software-developer-mcp |
| 34 | I will automate your business with claude code and ai agents | alexalex515 | Level 2 |  |  | 110 |  |  | https://www.fiverr.com/alexalex515/automate-your-business-with-claude-code-and-ai-agents |
| 35 | I will teach you how to use ai agents to build app and website without coding knowledge | mukeshjakhar12 | New Seller (no badge) |  |  | 200 |  |  | https://www.fiverr.com/mukeshjakhar12/teach-you-how-to-use-ai-agents-to-build-app-and-website-without-coding-knowledge |
| 36 | I will claude code tutor, claude cowork, ai training, consultant, claude ai agent | merlin_dan | Level 1 | 4.8 | 5 | 30 |  |  | https://www.fiverr.com/merlin_dan/claude-cowork-trainer-claude-cowork-setup-expert-help-setting-up-claude-cowork |
| 37 | I will do claude code ai agent claude cowork claude code fix fable 5 claude website | sapphireman | Level 2 |  |  | 40 |  |  | https://www.fiverr.com/sapphireman/do-claude-code-ai-agent-claude-cowork-claude-code-fix-fable-5-claude-website |
| 38 | I will be your claude code expert for ai assisted development projects | gachengomarugu | Level 2 | 5.0 | 22 | 100 |  |  | https://www.fiverr.com/gachengomarugu/be-your-claude-code-expert-for-ai-assisted-development-projects-0490 |
| 39 | I will fix and setup claude code ai agent, install open claw, n8n mcp automation expert | kenniz_joseph1 | Level 2 | 5.0 | 5 | 100 |  | Yes | https://www.fiverr.com/kenniz_joseph1/build-a-fully-automated-ai-shopify-dropshipping-store-for-dser-zendrop-autods |
| 40 | I will claude code, claude ai agents, app, claude atomation ai trainer expert n8n ai | mercy_remi | Level 1 | 5.0 | 5 | 40 |  |  | https://www.fiverr.com/mercy_remi/audit-your-shopify-store-to-fix-low-conversion-rate-and-increase-sales-fast |
| 41 | I will fix and debug your ai generated code from coding agents | mobiatshi | New Seller (no badge) |  |  | 20 |  |  | https://www.fiverr.com/mobiatshi/fix-and-debug-your-ai-generated-code-from-coding-agents |
| 42 | I will develop openclaw claude ai agent crypto trading bot polymarket solana evm | philibertrosell | Level 2 | 5.0 | 2 | 60 |  |  | https://www.fiverr.com/philibertrosell/develope-the-cross-chain-bridge |
| 43 | I will build custom mcp servers for claude ai | ertaza5 | New Seller (no badge) | 5.0 | 1 | 80 |  |  | https://www.fiverr.com/ertaza5/custom-ai-agent-and-mcp-server-development-for-claude |
| 44 | I will build claude ai agent claude code claude automation vibe coding claude ai app | skillvidspro | Level 2 |  |  | 50 |  |  | https://www.fiverr.com/skillvidspro/build-claude-ai-agent-claude-code-claude-automation-vibe-coding-claude-ai-app |
| 45 | I will be your claude code full stack developer claude cowork claude ai claude agent | olapademma | Level 1 |  |  | 20 |  |  | https://www.fiverr.com/olapademma/build-claude-code-agentic-workflows-claude-cowork-claude-ai-claude-agent |
| 46 | I will claude ai claude code ai automation ai agent workflow automation ai chatbot n8n | angedaw | Level 2 |  |  | 50 |  | Yes | https://www.fiverr.com/angedaw/claude-ai-claude-code-ai-automation-ai-agent-workflow-automation-ai-chatbot-n8n |
| 47 | I will claude code expert claude cowork claude ai agent claude skills claude mcp | bilaldeve_loper | Level 2 |  |  | 10 |  | Yes | https://www.fiverr.com/bilaldeve_loper/be-your-claude-code-expert-claude-cowork-claude-ai-agent-and-automation |

### Phase 2 — gig-detail pages (10 of 10)

**1. I will make an ai agent with claude code, openclaw, hermes or n8n** — [dario9661](https://www.fiverr.com/dario9661/build-n8n-automation-workflow-n8n-ai-agent-custom-api-integration)
- Rating: 5.0 | Reviews: 20 | From: Serbia
- Member since: Dec 2020 | Avg response: 4 hours | Last delivery: 3 weeks
- Tiers (US$): 200, 500, 1,500 | Delivery: 3 days, 5 days, 14 days
- Hourly rate: US$70/hr
- Description: AI agents: Claude Code, Claude Agent SDK (skills, hooks, subagents, MCP); OpenClaw and Hermes agent platforms; AI voice agents Vapi, Retell; AI chatbots WhatsApp/Telegram/Instagram DM; n8n workflow automation with AI integrations. Tech stack: Claude Code, Claude Agent SDK (Python, Opus/Sonnet/Haiku), prompt caching + LRU eviction (50-80% token cut), OpenClaw, Hermes, n8n, Vapi, Retell, OpenAI, Gemini, Supabase, Twilio, WhatsApp API, HubSpot.
- Facets: AI Model Frameworks & Tools: LangChain, AutoGPT / Agent GPT, Baby AGI, Retell AI, Vapi AI, n8n, OpenAI ChatGPT, Anthropic Claude, Google Gemini, Mistral, Meta Llama, Cohere, OpenRouter, xAI Grok, Perplexity; Platform: Automate, HubSpot CRM, Make (Integromat), Microsoft Power Automate, n8n, Slack, SMS/Text Messaging, Telegram, WhatsApp, Zapier; Type: Data syncing, Email automation, CRM workflows, Lead generation, Voice & Calling
- Reviews quoted:
  - adamlupa (United States, 2 months ago, 5★): "Dario and his team have major talent - very fair rates, quality work, and punctual delivery."
  - profilinis (Lithuania, 3 months ago, 5★): "Worked with Dario on a complex automation project involving generation across multiple APIs, and the results exceeded my expectations."

**2. I will develop claude code apps ai agents and mcp integrations** — [susanmetuiwe2](https://www.fiverr.com/susanmetuiwe2/develop-claude-code-apps-ai-agents-and-mcp-integrations)
- From: Nigeria
- Member since: Feb 2025 | Avg response: 1 hour | Last delivery: 2 weeks
- Tiers (US$): 5, 45, 100 | Delivery: 2 days, 5 days, 7 days
- Hourly rate: US$10/hr
- Description: Builds Claude-powered AI agents combining Claude Code, Claude API, MCP, n8n, Make.com. Offers: custom Claude AI agents, agentic workflows with tool use, MCP server setup and integrations, Claude API integrations, AI research/data workflows, customer support assistants, lead qualification/CRM automation.
- Facets: AI engine: Claude, Gemini, DeepSeek, Meta Llama, Perplexity, Ollama, OpenRouter; Tools & frameworks: LangChain, LangGraph, Microsoft AutoGen, OpenAI Agents SDK, Flowise, Langflow, n8n; AI solution type: AI agent, AI chatbot, Rag system, AI workflow, AI copilot, AI assistant, Internal AI tool; Purpose: Customer support, Lead generation, Content creation, Workflow automation, Document processing, Data analysis, Project management, It support
- Note: New gig, no reviews yet — very low price point ($5 basic tier), 1-hour avg response, member since Feb 2025.

**3. I will claude code setup claude ai agent, claude website claude cowork ai automation** — [aus_pelumi](https://www.fiverr.com/aus_pelumi/claude-code-setup-claude-ai-agent-claude-websie-claude-cowork-ai-automation)
- Rating: 5.0 | Reviews: 1 | From: Nigeria
- Member since: Jun 2025 | Avg response: 1 hour | Last delivery: 2 days
- Tiers (US$): 10, 60, 180 | Delivery: 2 days, 4 days, 7 days
- Hourly rate: US$15/hr
- Description: Professional Claude Code setup, Claude AI Agent development, AI automation, Claude website integration. Services: Claude Code setup/troubleshooting, Claude AI Agent dev, Claude Cowork config, Claude website dev/integration, MCP Server setup, AI automation with Make.com and n8n, API integration.
- Reviews quoted:
  - msjasour (Denmark, 1 week ago, 5★): "I worked on four projects with him. Everything was very, very good; he responded very quickly."

**4. I will build agentic ai apps with n8n, no code, low code and full stack** — [sjawad143 (Syed Jawad)](https://www.fiverr.com/sjawad143/high-converting-shopify-landing-page-or-figma-to-shopify)
- Rating: 5.0 | Reviews: 3 (gig) / 15 (seller overall) | From: Pakistan
- Member since: Dec 2024 | Avg response: 1 hour | Last delivery: 1 month
- Tiers (US$): 150, 500, 2,000 | Delivery: 2 days, 7 days, 21 days
- Hourly rate: US$25/hr
- Description: Builds agentic AI with n8n no-code/low-code and full-stack code. Offers: Lead Concierge (qualifies leads, books meetings, updates CRM), Support Copilot (reads docs/tickets, drafts replies), Ops Automations (reporting bots, invoice reminders, churn alerts, ETL), Research Agents (monitor sources, summarize), Custom Agents (tool/function-calling, RAG, multi-step reasoning). Uses OpenAI Python SDK, n8n, Make.
- Facets: AI engine: GPT, Gemini, Claude; Programming language: Python, JavaScript, TypeScript

**5. Our agency will be your claude code, claude cowork and claude ai expert** — [agencies/TECHMA (TECHMA AI)](https://www.fiverr.com/masdouk_zoho/set-up-customize-and-automate-your-salesforce)
- Level: Vetted Pro | Rating: 5.0 | Reviews: 6 | From: Canada
- Orders completed: 1,400
- Tiers (US$): 175, 550, 3,000 | Delivery: 5 days, 14 days, 21 days
- Hourly rate: US$175/hr
- Description: Claude Code / Claude Cowork / Claude.ai consulting agency. Offers: Claude Code setup (CLAUDE.md files, custom slash commands, sub-agents, MCP integrations, hooks, agentic workflows), Claude Cowork Desktop setup for file/Excel/PowerPoint/Outlook automation, Claude.ai Projects with context engineering, Skills, Artifacts, MCP connectors (Gmail, Drive, Zoho, Airtable). Positions itself against generic ChatGPT-style use: 'Most people use Claude like it's just another ChatGPT. They're leaving 80% of the value on the table.' Client-facing tone: production builds, not tutorials/demos.
- Facets: Purpose: Ideation, Project assistance, Strategy; AI engine: Claude; Industry: Construction, E-Commerce, Legal
- Note: Vetted Pro agency, broader CRM/automation shop (Zoho, HubSpot, Salesforce) that packages Claude Code/Cowork consulting as one of several service lines.

**6. I will claude code setup, claude ai agents, coded apps, claude cowork, ai automation** — [dev_buldr (Eddy E)](https://www.fiverr.com/dev_buldr/teach-you-and-team-how-to-use-claude-code-ai-claude-tutor-claude-ai-trainer)
- Level: Level 1 | Rating: 5.0 | Reviews: 9
- Member since: Jun 2025 | Avg response: 1 hour | Last delivery: 2 weeks | Orders in queue: 2
- Tiers (US$): 45, 150, 400 | Delivery: 2 days, 5 days, 7 days
- Hourly rate: US$35/hr
- Description: Builds custom Claude AI agents, apps, and automation systems. Offers: custom coded apps/full-stack AI tools (Claude websites, mobile/web apps, SaaS), AI agents & business automation & chatbots, custom MCP servers & Claude Code integration, Claude Cowork setup/operational workspaces, API integrations (Claude API, Stripe, GoHighLevel, CRM, n8n, Make), 1-on-1 Claude AI training/tutoring. Framing: 'Claude Code is changing how businesses operate, and most companies are still behind... Don't be the company trying to catch up next year.'
- Facets: Programming language: JavaScript, Python, TypeScript, React; Language: English, German, Spanish; Industry: Art & design, Audio & video, Crypto & blockchain, Data analytics, Financial services, Legal, Marketing & advertising, Real estate
- Reviews quoted:
  - good_vibes83 (United States, 4 weeks ago, 5★): "Eddie understood my goals even though I didn't! I know nothing about claude and this man was a genius!"
  - richmarkets (United Kingdom, 2 weeks ago, 5★): "Ed was so easy to work with. he took time to understand what i wanted."
  - rigelmarketing (Saudi Arabia, 1 month ago, 5★): "He is very competent and master in his Area...eager to support."
  - lianesang (Canada, 1 month ago, 5★): "Eddy will go an extra mile to help you out."
  - sbsboots (United Kingdom, 1 month ago, 5★): "Eddy did a great job setting up the Higgsfield AI x Claude Code integration for me."

**7. I will build custom claude code skills and agent sdk for your business** — [shan_designer_1 (Ai Inshal / Inshal Amir)](https://www.fiverr.com/shan_designer_1/deploy-secure-openclaw-ai-agent-with-multi-platform-integration)
- Level: Level 1 | Rating: 4.7 | Reviews: 7 | From: Pakistan
- Member since: Jun 2023 | Avg response: 1 hour | Last delivery: 1 month
- Tiers (US$): 90, 150, 200 | Delivery: 1 day, 1-2 days, 1-2 days (+US$20 for 1 day)
- Hourly rate: not offered
- Description: Claude AI specialist offering custom Claude Skills (SKILL.md structure), Claude Agent SDK setup (Python/TypeScript), MCP server integrations (Gmail, Slack, Notion, Airtable, custom APIs), multi-agent systems with subagent patterns, Claude Code + Cowork setup. Claims 5+ years AI engineering experience, 'Trusted by 22k+ followers', 50+ projects. Opens with 'PLEASE CONTACT ME BEFORE PLACING AN ORDER'.
- Facets: AI engine: GPT, Claude, Other; Programming language: C++, Go, Java, JavaScript, Python, TypeScript, React, PyTorch, Tensorflow, Other

**8. I will be your claude code expert, ai agent developer** — [atishay_jn (Atishay J.)](https://www.fiverr.com/atishay_jn/be-your-claude-code-expert-for-ai-assisted-development-projects)
- Level: Level 1 | Rating: 4.9 | Reviews: 4 (gig) / 19 (seller overall, 5.0) | From: India
- Member since: Jun 2025 | Avg response: 4 hours | Last delivery: 3 weeks
- Tiers (US$): 200, 600, 3,500 | Delivery: 2 days, 7 days, 21 days
- Hourly rate: US$120/hr
- Description: AI-assisted development using Claude Code, positioned against 'traditional development is slow and expensive'. Offers AI-powered applications, SaaS MVPs, API integrations/backend systems, business automation tools, AI agents/workflows, custom scripts. Pitch centers on speed and cost reduction vs conventional dev cycles, not agent-platform depth.
- Facets: Programming language: C#, C++, Go, Java, JavaScript, Python, React, PyTorch, Tensorflow, Keras; Industry: Data analytics, Financial services, Food & beverage, Legal, Marketing & advertising, Real estate, Transportation & automotive

**9. I will double your earnings with the power of openclaw and claude** — [pawelstasinski (Pawel Stasinski)](https://www.fiverr.com/pawelstasinski/help-you-supercharge-your-business-with-chatgpt)
- Level: Vetted Pro / Level 2 | Rating: 4.9 | Reviews: 11 (seller overall) | From: United Kingdom
- Member since: Aug 2021 | Avg response: 1 hour | Last delivery: 1 week
- Tiers (US$): 300 | Delivery: 7 days
- Hourly rate: US$75/hr
- Description: OpenClaw + Claude 'digital employee' setup: agent runs on user's own hardware, executes actions (manages inbox, books flights, runs code), controllable via WhatsApp/Telegram, proactive calendar checks and 'heartbeat' updates. Explicitly framed against passive chat: 'Stop wasting time chatting with AI. Deploy a digital employee that actually does the work.' Pitches privacy (runs on your machine, no walled gardens) and cost-efficiency (reuse existing subscriptions as API endpoints).
- Facets: AI Model Frameworks & Tools: LangChain, AutoGPT / Agent GPT, Baby AGI, CrewAI, Retell AI, Vapi AI, n8n, OpenAI ChatGPT, Anthropic Claude, Google Gemini, Mistral, Meta Llama, Cohere, OpenRouter, xAI Grok, Perplexity; Platform: Custom, Discord, Make (Integromat), Telegram, Viber, WhatsApp, Other; Type: Email automation, Social media posting, CRM workflows, Lead generation, Customer Support

**10. I will claude code expert claude cowork claude ai agent claude coded app claude skill** — [dami2dami (Blessing Dami)](https://www.fiverr.com/dami2dami/do-claude-code-automation-fix-claude-cowork-claude-code-setup-claude-ai-agent)
- Rating: 5.0 | Reviews: 3 | From: Nigeria
- Member since: May 2026 | Avg response: 1 hour | Last delivery: 1 month
- Tiers (US$): 5, 30, 45 | Delivery: 2 days, ?, ?
- Hourly rate: not offered
- Description: Claude AI automation builder. Offers custom Claude AI agents for multi-step workflows, business automations connecting existing tools, AI assistants trained on docs/SOPs, integrations with Gmail, Slack, Notion, HubSpot, Google Workspace, n8n, Make. Pain-point framing: 'Most businesses don't lose money from lack of effort, they lose it from...' (repetitive manual tasks). Very low entry price point ($5 diagnostic call).
- Facets: Programming language: C#, C++, Go, Java, JavaScript, Objective-C, PHP, Python, Ruby, TypeScript; Industry: Biotech, Cyber security, Financial services, Food & beverage, Legal, Real estate, Sports & fitness, Transportation & automotive
- Reviews quoted:
  - calloway_mercer (United States, 1 month ago, 5★): "She was really easy to work with and knew exactly what she was doing. Fixed the issue much faster than I expected."
  - aubrey_mil (United States, 1 month ago, 5★): "She quickly identified the configuration issues, fixed my Claude Code environment, and got all of my MCP servers working correctly."

---

## AI agent framework (Axis A — agent harness)

**Source (page 1, relevance sort):** https://www.fiverr.com/search/gigs?query=AI%20agent%20framework

**Headline count:** "2,300+ results" — read from page 1 only, per the trap in the reference doc (the string is not stable on later pages).

### Category facets

| Category | Count |
|---|---|
| Chatbot Development | 1,000 |
| AI Chatbot Development | 900 |
| Software Development | 300 |
| AI Integrations | 200 |
| Automations & Agents | 200 |
| AI Websites & Software | 200 |
| Rule Based Chatbots | 80 |
| AI Implementation & Deployment | 80 |
| Web Application Development | 60 |
| AI Mobile Apps | 60 |

### Seller-details facets

| Facet group | Value | Count |
|---|---|---|
| Seller level | Top Rated Seller | 30 |
| Seller level | Level 2 | 200 |
| Seller level | Level 1 | 200 |
| Seller level | New Seller | 1,800 |
| Hourly rate | Offers hourly rates (New) | 400 |
| Seller type | Agency | 10 |
| Seller availability | Online Now | 100 |
| Seller speaks (top 4 of 31) | English | 1,600 |
| Seller speaks (top 4 of 31) | Urdu | 500 |
| Seller speaks (top 4 of 31) | Hindi | 200 |
| Seller speaks (top 4 of 31) | Arabic | 100 |
| Seller lives in (top 4 of 77) | United States | 200 |
| Seller lives in (top 4 of 77) | United Kingdom | 200 |
| Seller lives in (top 4 of 77) | Canada | 20 |
| Seller lives in (top 4 of 77) | South Korea | 1 |

### Gig cards (page 1, 45 distinct of 48 slots)

| # | Title | Seller | Level | Rating | Reviews | Price (from, US$) | Fiverr's Choice | Video consult | URL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Our agency will develop custom ai agent chatbot with rag and custom knowledge base | agencies/sprintx | New Seller (no badge) | 4.8 | 5 | 300 |  | Yes | https://www.fiverr.com/mhassanbaig/develop-custom-ai-chatbots-for-websites-whatsapp-in-n8n-workflows |
| 2 | I will do rag application chatbot ai agent llms in langchain crew ai openai for ai saas | rukh_sa | Level 1 | 4.9 | 12 | 300 |  |  | https://www.fiverr.com/rukh_sa/develop-scalable-rag-application-chatbot-agent-with-langchain-claude-and-openai |
| 3 | I will build your agentic ai saas web app or ai agent | laithabbadi | Level 2 | 5.0 | 45 | 450 |  |  | https://www.fiverr.com/laithabbadi/build-you-the-website-you-need |
| 4 | I will build autonomous ai agents and multi agent workflows | mzparacha | Level 2 | 4.9 | 74 | 50 |  |  | https://www.fiverr.com/mzparacha/create-react-website-and-admin-panels |
| 5 | I will build ai agents,ai workflows and ai automation with python and n8n | danyalalam514 | New Seller (no badge) | 4.8 | 32 | 100 | Yes |  | https://www.fiverr.com/danyalalam514/build-ai-agents-ai-workflows-and-ai-automation-with-python-and-n8n |
| 6 | I will build automation agents with agentic ai frameworks | qamarkarim786 | New Seller (no badge) | 5.0 | 1 | 90 |  |  | https://www.fiverr.com/qamarkarim786/develop-ai-chatbots-and-automation-agents |
| 7 | I will build a zendesk customer support ai agent | spiritk | Vetted Pro | 5.0 | 1 | 150 |  | Yes | https://www.fiverr.com/spiritk/find-issues-in-your-zendesk-that-are-costing-you-time-and-money |
| 8 | I will build a custom ai agent using llm and frameworks | yuval728 | New Seller (no badge) |  |  | 180 |  |  | https://www.fiverr.com/yuval728/build-a-custom-ai-agent-using-llm-and-frameworks |
| 9 | I will build ai agents microsoft agent framework and microsoft ai foundry | freelance26oeen | New Seller (no badge) |  |  | 40 |  |  | https://www.fiverr.com/freelance26oeen/build-custom-ai-agents-using-microsoft-semantic-kernel-and-llms |
| 10 | I will build custom ai agent development, workflow based agent, responsive ai dashboard | mustafakhan779 | Level 1 |  |  | 100 |  |  | https://www.fiverr.com/mustafakhan779/build-custom-ai-agent-development-workflow-based-agent-responsive-ai-dashboard |
| 11 | I will build chatbots, audiobots, ai agents with advance search, data nd voice training | m_abubakrr | Level 1 | 5.0 | 2 | 80 |  |  | https://www.fiverr.com/m_abubakrr/build-ai-system-that-fetches-live-web-data-and-makes-expert-insights-and-reports |
| 12 | I will build ai agent chatbot and n8n workflow automation for your business | aajeyemby | Level 1 | 5.0 | 1 | 500 |  |  | https://www.fiverr.com/aajeyemby/provide-business-solutions-using-privategpt-llama-hugging-face |
| 13 | I will build ai chatbots rag systems and ai integrations | entspos | Level 2 | 5.0 | 1 | 100 |  | Yes | https://www.fiverr.com/entspos/integrate-ai-into-your-systems-using-chatgpt-openai-claude-and-gemini |
| 14 | I will build smart microsoft copilot studio ai agents chatbot fixes business consultant | dr_microsoft | Level 1 | 5.0 | 16 | 50 |  |  | https://www.fiverr.com/dr_microsoft/fix-setup-build-smart-ai-agent-expert-copilot-bots-consultant-technical-support |
| 15 | I will build custom ai agents, ai automation and set up openclaw or hermes agent | unique_coders | Level 2 |  |  | 295 |  | Yes | https://www.fiverr.com/unique_coders/build-custom-ai-agents-like-voice-calling-agents-using-n8n-vapi-relevance-ai |
| 16 | I will create ai agents and ai automation workflows from a to z | alibasit07 | New Seller (no badge) | 5.0 | 2 | 100 |  |  | https://www.fiverr.com/alibasit07/build-and-integrate-advanced-ai-solutions-with-hugging-face |
| 17 | I will develop ai powered web and mobile apps and agentic workflows | abubakar_111 | Level 2 | 4.9 | 61 | 100 |  | Yes | https://www.fiverr.com/abubakar_111/be-your-frontend-and-backend-developer-php-mysql-laravel |
| 18 | I will build ai agents, ai chatbots, ai apps, and automation systems | a_wassayy | Level 1 | 5.0 | 20 | 80 |  |  | https://www.fiverr.com/a_wassayy/develop-ai-agents-ai-chatbots-and-workflow-automation-solutions |
| 19 | Our agency will do ai website development and ai agent | agencies/lipl | Level 2 | 4.4 | 10 | 315 |  | Yes | https://www.fiverr.com/kikaninilesh/develop-website-and-apps-with-artificial-intelligent |
| 20 | I will do n8n automation make com ai automation vapi retell ai receptionist elevenlabs | temmybusy | Level 2 | 5.0 | 12 | 20 |  |  | https://www.fiverr.com/temmybusy/do-make-com-automation-made-com-n8n-automation-zapier-ai-automation-ai-agent |
| 21 | I will build ai agent automation pipelines | depassionstudio | Level 2 |  |  | 75 |  |  | https://www.fiverr.com/depassionstudio/build-ai-agent-automation-pipelines |
| 22 | I will develop custom dynamics 365, powerapps,copilot agents | saketh_reddy12 | Level 1 | 5.0 | 10 | 30 |  |  | https://www.fiverr.com/saketh_reddy12/develop-custom-dynamics-365-powerapps-copilot-agents |
| 23 | I will build microsoft copilot studio ai chatbot and automation agent | minam_r4 | Level 1 | 4.8 | 19 | 50 |  |  | https://www.fiverr.com/minam_r4/develop-and-integrate-power-virtual-agents-chatbot |
| 24 | I will build agentic ai voice agents multilingual, custom and integratable | sparlikhan102 | Level 2 | 5.0 | 8 | 80 |  | Yes | https://www.fiverr.com/sparlikhan102/do-any-sort-of-python-program-project-and-task |
| 25 | I will build custom ai agent for automation, chatbot, or workflow solution | hamza_majeed_ | Level 1 | 5.0 | 1 | 240 |  |  | https://www.fiverr.com/hamza_majeed_/custom-ai-agent-for-automation-chatbot-or-workflow-solution |
| 26 | I will whatsapp ai chatbot whatsapp automation ai agent business api | mustafamusa786 | Level 2 | 5.0 | 2 | 40 |  |  | https://www.fiverr.com/mustafamusa786/automate-business-with-ai-agents-crewai-autogen-langgraph |
| 27 | I will make an ai voice agent for appointment booking and lead gen using vapi,retell | mohsin_iqbal92 | Level 2 | 5.0 | 24 | 25 |  |  | https://www.fiverr.com/mohsin_iqbal92/make-an-ai-voice-agent-for-appointment-booking-and-lead-gen-using-vapi-retell-baf6 |
| 28 | I will build and deploy agentic ai applications | pankajvatwan805 | New Seller (no badge) | 5.0 | 7 | 200 |  | Yes | https://www.fiverr.com/pankajvatwan805/build-and-securely-deploy-agentic-apps |
| 29 | I will build ai voice agent, ai calling agent, ai receptionist for cold calling | nexcore23 | New Seller (no badge) | 5.0 | 9 | 50 |  |  | https://www.fiverr.com/nexcore23/build-ai-voice-agent-cold-calling-bot-vapi-retell-n8n-ai-automation-for-business |
| 30 | I will build smart microsoft copilot studio ai agents chatbot fix business consultation | nancy_okeh2 | New Seller (no badge) | 5.0 | 3 | 30 |  |  | https://www.fiverr.com/nancy_okeh2/build-smart-microsoft-copilot-studio-ai-agents-chatbot-fix-business-consultation |
| 31 | Our agency will develop ai web application custom software development saas developer ai agents | agencies/Zenkoders | Vetted Pro | 5.0 | 130 | 200 |  | Yes | https://www.fiverr.com/zeeshansikander/be-your-react-next-node-next-developer |
| 32 | I will build custom ai agents and advanced browser automation | sir4k_zen | Level 2 | 5.0 | 4 | 150 |  | Yes | https://www.fiverr.com/sir4k_zen/build-custom-ai-agents-and-advanced-browser-automation |
| 33 | I will do n8n ai workflow, n8n automation, n8n ai agent | naseemakhtar133 | Level 1 | 5.0 | 4 | 25 |  |  | https://www.fiverr.com/naseemakhtar133/do-n8n-ai-workflow-n8n-automatio-n8n-ai-agent |
| 34 | Our agency will develop desktop application and ai agents | agencies/TechMonkeys | Vetted Pro | 5.0 | 22 | 250 |  | Yes | https://www.fiverr.com/desho_110/make-any-project-that-you-need-using-csharp-and-dotnet |
| 35 | I will be ai voice agent,ai calling agent,vapi ai agent developer with n8n automation | dinesh0012 | Level 2 |  |  | 90 |  | Yes | https://www.fiverr.com/dinesh0012/be-ai-voice-agent-ai-calling-agent-vapi-ai-agent-developer-with-n8n-automation |
| 36 | I will build a vapi ai voice agent for calls with twilio and livekit | shhahhussain | Level 1 | 5.0 | 9 | 80 |  |  | https://www.fiverr.com/shhahhussain/help-you-in-kubernetes-docker-and-any-devops-related-work |
| 37 | I will build an ai chatbot, voice agent, and n8n automation for your business | gleniis | Level 1 | 5.0 | 73 | 650 |  |  | https://www.fiverr.com/gleniis/install-and-integrate-plugins-for-wordpress |
| 38 | I will twilio n8n whatsapp chatbot n8n automation ai telegram bot ai agent business api | lucihale | Level 1 | 5.0 | 12 | 10 |  |  | https://www.fiverr.com/lucihale/n8n-whatsapp-automation-email-automation-social-media-n8n-automation-ai-bot |
| 39 | Our agency will ai websites and software development, ai website development ai agency, ai agent | agencies/weballures | New Seller (no badge) | 5.0 | 26 | 115 |  |  | https://www.fiverr.com/tajindersaini28/build-your-site-with-react-and-laravel |
| 40 | I will build ai agents for your business | noboxerrr | New Seller (no badge) | 5.0 | 10 | 500 |  |  | https://www.fiverr.com/noboxerrr/develop-custom-ai-agents-ai-saas-ai-chatbots-and-fine-tune-ai-models |
| 41 | I will be ai software developer for ai website development, full stack website ai agent | henderson_marco | New Seller (no badge) |  |  | 5 |  |  | https://www.fiverr.com/henderson_marco/be-ai-software-developer-for-ai-website-development-full-stack-website-ai-agent |
| 42 | I will build ai agents using n8n, make com or code from scratch | toleegfx | Level 1 | 5.0 | 1 | 50 |  |  | https://www.fiverr.com/toleegfx/build-ai-agents-using-n8n-make-com-or-code-from-scratch |
| 43 | I will develop ai agent, ai chatbot, using rag python llms, vapi, voice agent solution | hasibul_amin | Level 2 | 5.0 | 1 | 75 |  | Yes | https://www.fiverr.com/hasibul_amin/develop-ai-agent-ai-chatbot-using-rag-python-llms-vapi-voice-agent-solution |
| 44 | I will build ai chatbot, ai agent, rag chatbot, openai chatgpt, n8n automation | pitch_deck | New Seller (no badge) | 5.0 | 1 | 100 |  | Yes | https://www.fiverr.com/pitch_deck/build-ai-chatbot-ai-agent-rag-chatbot-openai-chatgpt-n8n-automation |
| 45 | I will setup vapi ai calling agent, retell ai voice agent, gohighlevel n8n ai agent | joyteam5 | Level 1 |  |  | 80 |  |  | https://www.fiverr.com/joyteam5/setup-vapi-ai-calling-agent-retell-ai-voice-agent-gohighlevel-n8n-ai-agent |

### Phase 2 — gig-detail pages (10 of 10)

**1. Our agency will develop custom ai agent chatbot with rag and custom knowledge base** — [agencies/sprintx (SprintX)](https://www.fiverr.com/mhassanbaig/develop-custom-ai-chatbots-for-websites-whatsapp-in-n8n-workflows)
- Level: Top Rated / Agency (20 employees) | Rating: 4.8 | Reviews: 5 (gig) / 211 (agency overall, 4.9) | From: Pakistan
- Member since: Feb 2019 | Avg response: 1 hour | Last delivery: 1 week | Orders in queue: 1
- Tiers (US$): 300, 1,000, 2,500 | Delivery: 7 days (3 days +US$150), 14 days (7 days +US$350), 30 days (14 days +US$1,000)
- Hourly rate: US$30/hr
- Description: Production-grade RAG AI agent chatbots trained on business data (PDFs, websites, SQL, SharePoint) to eliminate hallucinated answers. Custom RAG pipeline with Pinecone/Qdrant, agent with tool calling/lead qualification/CRM sync, GPT-5.5 or Claude-powered responses with citations, Next.js/React embedded widget. Claims 10,000+ projects delivered, $10K+/month AI chatbots & agents for clients, 300+ projects zero failures, 7+ years in market.
- Facets: Bot type: Customer Service & Support, E-commerce & Payments, Social Media & Content, Scheduling & Assistance, Entertainment & Gaming, Learning & Development, Health & Wellness, Travel & Transportation, Food & Restaurant Services, News & Information Updates, Survey & Feedback Collection, Real Estate Assistance; AI engine: BERT, DALL·E, Falcon, DeepSeek, Gemini, GANs, Open AI GPT, Grok, LangChain, LLaMA, MidJourney, Stable Diffusion, Claude.ai, ChatGPT, Retell AI, Ollama; Programming language: JavaScript, Python, TypeScript, React, PyTorch

**2. I will do rag application chatbot ai agent llms in langchain crew ai openai for ai saas** — [rukh_sa (Zubair)](https://www.fiverr.com/rukh_sa/develop-scalable-rag-application-chatbot-agent-with-langchain-claude-and-openai)
- Level: Level 1 | Rating: 4.9 | Reviews: 12 | From: Pakistan
- Member since: Aug 2024 | Avg response: 1 hour | Last delivery: 3 weeks
- Tiers (US$): 300, 1,200, 5,000 | Delivery: 6 days, 14 days, 45 days
- Hourly rate: US$22/hr
- Description: RAG application/chatbot development, LLM fine-tuning (Claude, OpenAI, Mistral, Gemini), BERT/Transformers, Codex, Huggingface. Self-described 'Senior ML Engineer', 5 years experience leading AI teams in Pakistan. Portfolio project cited at $10,000+ / 1-3 months duration.
- Facets: Bot type: Customer Service & Support, E-commerce & Payments, Social Media & Content, Scheduling & Assistance, Entertainment & Gaming, Learning & Development, Health & Wellness, Travel & Transportation, Food & Restaurant Services, News & Information Updates, Survey & Feedback Collection, Real Estate Assistance; Programming language: C, JavaScript, Keras, Python, PyTorch, R, React, TensorFlow, TypeScript

**3. I will build your agentic ai saas web app or ai agent** — [laithabbadi (Laith)](https://www.fiverr.com/laithabbadi/build-you-the-website-you-need)
- Level: Level 2 | Rating: 5.0 | Reviews: 45 (gig) / 238 (seller overall, 4.8) | From: Jordan
- Member since: Aug 2015 | Avg response: 1 hour | Last delivery: 1 month
- Tiers (US$): 450, 950, 2,200 | Delivery: 5 days (2 days +US$100), 10 days (6 days +US$500), 21 days (14 days +US$1,000)
- Hourly rate: US$50/hr
- Description: AI SaaS apps and AI agents; conversational chatbots to AI-enhanced website features (sales, support, inventory tracking). Founder of 'GEN AI Labs'. Helps clients set up self-hosted AI assistants (ClawdBot, MoltBot, OpenClaw), build AI-powered SaaS, automation workflows. Stack: LangChain, CopilotKit, Docker/VPS/AWS, n8n/Make/Zapier, React/Node/Python.
- Facets: Frameworks: Flutter, React Native; Application Type: Chat, Shopping, Delivery, Booking, Restaurant, Health & Fitness, Education, Social Networking; AI engine: GPT; Programming language: Python, TypeScript
- Reviews quoted:
  - iggygullstrand (Sweden, 3 years ago, 5★): "Seller is highly capable and it was a breeze communicating with someone of that intelligence level."
  - ross_goodwin_72 (United Kingdom, 10 months ago, 5★): "We continue to enjoy working with Laith on our complex project. He has all the skills necessary."
  - terry144k (United States, 3 years ago, 5★): "i dont know code and broke it. he knew exactly what to do and fixed it for me."

**4. I will build autonomous ai agents and multi agent workflows** — [mzparacha (Malik)](https://www.fiverr.com/mzparacha/create-react-website-and-admin-panels)
- Level: Level 2 | Rating: 4.9 | Reviews: 74 (gig) / 102 (seller overall) | From: Pakistan
- Member since: Apr 2020 | Avg response: 8 hours | Last delivery: 3 months | Orders in queue: 1
- Tiers (US$): 50, 250, 480 | Delivery: 3 days, 7 days, 10 days
- Hourly rate: US$20/hr
- Description: Production-grade autonomous AI agents and multi-agent workflows using CrewAI/LangGraph, explicitly pitched as replacing Zapier with n8n automation. 'Eliminate manual overhead. Deploy an autonomous digital workforce designed for maximum business ROI. Stop basic prompting.' Stack: CrewAI, LangGraph, LangChain, Python, OpenAI API, Gemini, Next.js, Node.js, n8n, Make.com, GoHighLevel. Emphasizes backend CRM sync via webhooks and 'enterprise security / fail-safe architecture'.
- Facets: Programming Language: JavaScript, Python, TypeScript, React, PyTorch, Tensorflow, Keras; Web Frameworks: React, Angular, Svelte, Express.js (Node.js), Django, Next.js, Nuxt.js; No & Low-Code Builders: Lovable, Retool, Replit
- Reviews quoted:
  - frederickgrego (United States, 8 months ago, 5★): "The seller was super cooperative and delivered a beautiful web app with everything working perfectly."
  - benjaminswails (United States, 7 months ago, 5★): "Malik is the man! He truly put himself in my shoes and completely understood what I was hoping to build."
  - mmiralaie (United States, 1 year ago, 5★): "Malik continues to amaze me with his professionalism and quality of work in software development."

**5. I will build ai agents,ai workflows and ai automation with python and n8n** — [danyalalam514 (Danyal A)](https://www.fiverr.com/danyalalam514/build-ai-agents-ai-workflows-and-ai-automation-with-python-and-n8n)
- Level: Level 2 | Rating: 4.8 | Reviews: 32 (gig) / 44 (seller overall) | From: Pakistan
- Member since: Nov 2020 | Avg response: 1 hour | Last delivery: 1 month | Orders in queue: 4
- Tiers (US$): 100, 400, 1,000 | Delivery: 3 days, 7 days, 14 days
- Hourly rate: US$20/hr
- Description: Custom AI agents: agentic workflows (multi-step, tool use, self-correct), conversational interfaces (GPT-4o/Claude/Gemini), task automation (Calendar/CRM/email/Slack/Notion), RAG & knowledge bases, memory/context, explicit 'MCP Integrations — plug-and-play tool connectivity via Model Context Protocol', flexible deployment (Docker/AWS Lambda/cloud-native). Frameworks: CrewAI, LangChain, PydanticAI, Agno, Google ADK, LlamaIndex; observability via LangSmith/Langfuse; vector stores Pinecone/Qdrant/Supabase pgvector.
- Facets: AI Model Frameworks & Tools: LangChain, AutoGPT / Agent GPT, Baby AGI, CrewAI, Retell AI, Vapi AI, n8n, OpenAI ChatGPT, Anthropic Claude, Google Gemini, Mistral, Meta Llama, Cohere, OpenRouter, xAI Grok, Perplexity; Platform: IFTTT, Integrately, Make (Integromat), Microsoft Power Automate, SureTriggers, Tray.io, Zapier, Zoho Flow; Type: Data syncing, Email automation, Lead generation, Voice & Calling, Web Scraping & Data Entry

**6. I will build automation agents with agentic ai frameworks** — [qamarkarim786 (Qamar K)](https://www.fiverr.com/qamarkarim786/develop-ai-chatbots-and-automation-agents)
- Rating: 5.0 | Reviews: 1 | From: Pakistan
- Member since: Oct 2025 | Avg response: 8 hours | Last delivery: 4 months
- Tiers (US$): 90, 180, 500 | Delivery: 2 days (1 day +US$30), 2 days (1 day +US$55), 4 days (3 days +US$100)
- Hourly rate: not offered
- Description: AI chatbot / AI-powered automation / custom agentic systems using GPT, Claude, Gemini, Mistral. Generalist positioning: SaaS app development, AI recommendation systems, AI voice assistant/calling agent (Vapi). Stack: Python, PyTorch, TensorFlow, Django, NodeJS, Flutter, ReactJS. New seller (member since Oct 2025), only 1 review.
- Facets: Programming language: Python; Bot type: Customer Service & Support, Social Media & Content, Scheduling, Health & Wellness, Travel & Transportation, News & Information Updates, Automation

**7. I will build a zendesk customer support ai agent** — [spiritk (Tamir Bashkin)](https://www.fiverr.com/spiritk/find-issues-in-your-zendesk-that-are-costing-you-time-and-money)
- Level: Vetted Pro / Level 2 | Rating: 5.0 | Reviews: 1 (gig) / 31 (seller overall) | From: Israel
- Member since: Nov 2013 | Avg response: 1 hour | Last delivery: 5 months | Orders in queue: 1
- Tiers (US$): 150 | Delivery: 7 days
- Hourly rate: US$150/hr
- Description: Zendesk Premier Partner building AI customer service agents that take real actions (process refunds, explain promotions), not just answer FAQs. Explicit pain point: 'Tired of angry comments because customers don't get fast answers?' and 'You tried a chatbot once. It told a customer their order was canceled when it wasn't. Now instead of running your business, you're managing a bot.' Claims 300+ Zendesk implementations, deep Shopify/WooCommerce integrations. Client quotes cited directly in gig copy (Papaya, Fold, Modibodi).
- Facets: Bot type: Customer Service & Support, E-commerce & Payments; AI engine: DALL·E, DeepSeek, FastChat, Gemini, Open AI GPT, Grok, LangChain, LLaMA, Claude.ai, Vapi.ai, ChatGPT, Retell AI; Tools & frameworks: Microsoft Bot Framework, Botpress, Dialogflow, QnA Maker, n8n

**8. I will build a custom ai agent using llm and frameworks** — [yuval728 (Yuval M)](https://www.fiverr.com/yuval728/build-a-custom-ai-agent-using-llm-and-frameworks)
- From: India
- Member since: Sept 2021 | Avg response: 1 hour
- Tiers (US$): 180, 420, 900 | Delivery: 7 days (3 days +US$100), 14 days (7 days +US$180), 21 days (14 days +US$260)
- Hourly rate: not offered
- Description: Production-grade AI agents built with LangGraph, explicitly contrasted with 'a fragile prototype that breaks on real inputs'. Background architecting AI agents for a regulated industry requiring traceable/correct decisions. Multi-agent workflows with tool calling, memory, reasoning. Deliverable includes clean documented source code fully owned by client, testing against real scenarios, independent setup instructions.
- Facets: AI engine: ChatGPT, Claude, Hugging Face, OpenRouter; Tools & frameworks: LangChain, LangGraph, Google ADK; Purpose: Research, Workflow automation, Document processing, Data analysis, Internal operations, It support
- Note: No rating/review count visible on gig — appears to be a brand-new gig with zero orders yet, despite seller having been a member since 2021.

**9. I will build ai agents microsoft agent framework and microsoft ai foundry** — [freelance26oeen (Moeen Ahmed)](https://www.fiverr.com/freelance26oeen/build-custom-ai-agents-using-microsoft-semantic-kernel-and-llms)
- From: Pakistan
- Member since: Jun 2026 | Avg response: 1 hour
- Tiers (US$): 40 | Delivery: 3 days
- Hourly rate: not offered
- Description: Custom AI agents with Microsoft Semantic Kernel and .NET: tool/function calling, REST/CRM/ERP integration, RAG, vector DB, document processing, workflow automation, multi-agent systems, agent-to-agent communication, MCP server/client integrations. Single flat-price gig ($40), no tiered packages. Brand-new gig/seller, no reviews.
- Facets: Domain: Programming

**10. I will build custom ai agent development, workflow based agent, responsive ai dashboard** — [mustafakhan779 (Mustafa Khan)](https://www.fiverr.com/mustafakhan779/build-custom-ai-agent-development-workflow-based-agent-responsive-ai-dashboard)
- Level: Level 1 | Reviews: 0 (gig) / 47 (seller overall, 4.9) | From: Pakistan
- Member since: Jan 2023 | Avg response: 1 hour | Last delivery: 2 weeks
- Tiers (US$): 100, 310, 820 | Delivery: 6 days, 14 days, 21 days
- Hourly rate: US$15/hr
- Description: Generic AI agent / chatbot / dashboard gig (GPT, LangChain, Python, API integrations). No reviews on this specific gig.
- Facets: AI engine: GPT, Gemini, Langchain; Programming language: JavaScript, PHP, Python, TypeScript
- Note: MISMATCH: seller's own bio and portfolio identify them primarily as a Fiverr Gig-Creation/SEO expert and 3D/graphic designer ('Expert in Fiver Gig Creation SEO Optimization Stunning Graphic Design'), not an AI/agent specialist — the 47 seller-level reviews almost certainly attach to that different service line, not this AI agent gig. Illustrates search-term noise: broad-category sellers relabeling a template gig with AI-agent keywords.


---

## MCP (Axis B — MCP)

**Source (page 1, relevance sort):** https://www.fiverr.com/search/gigs?query=MCP

**Headline count:** "1,500+ results" — read from page 1 only, per the trap in the reference doc (the string is not stable on later pages).

### Category facets

| Category | Count |
|---|---|
| Automations & Agents | 300 |
| AI Integrations | 300 |
| Software Development | 300 |
| AI Technology Consulting | 200 |
| Email Automations | 100 |
| AI Implementation & Deployment | 60 |
| AI Websites & Software | 50 |
| AI Chatbot Development | 30 |
| Web Traffic | 30 |
| Email Platform Support | 30 |

### Seller-details facets

| Facet group | Value | Count |
|---|---|---|
| Seller level | Top Rated Seller | 10 |
| Seller level | Level 2 | 80 |
| Seller level | Level 1 | 70 |
| Seller level | New Seller | 1,300 |
| Hourly rate | Offers hourly rates (New) | 100 |
| Seller type | Agency | 7 |
| Seller availability | Online Now | 200 |
| Seller speaks (top 4 of 26) | English | 700 |
| Seller speaks (top 4 of 26) | Urdu | 100 |
| Seller speaks (top 4 of 26) | Hindi | 90 |
| Seller speaks (top 4 of 26) | Arabic | 80 |
| Seller lives in (top 4 of 57) | United Kingdom | 300 |
| Seller lives in (top 4 of 57) | United States | 200 |
| Seller lives in (top 4 of 57) | Canada | 20 |
| Seller lives in (top 4 of 57) | Algeria | 3 |

### Gig cards (page 1, 43 distinct of 48 slots)

| # | Title | Seller | Level | Rating | Reviews | Price (from, US$) | Fiverr's Choice | Video consult | URL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | I will power bi dashboard pro developer using claude ai mcp | dutch_mcse_bi | Vetted Pro | 5.0 | 16 | 2,100 |  | Yes | https://www.fiverr.com/dutch_mcse_bi/be-your-power-bi-consultant |
| 2 | I will develop ai solutions using langgraph crewai claude sdk openai sdk and mcps etc | tanveerkhan__ | Level 2 | 5.0 | 18 | 50 |  | Yes | https://www.fiverr.com/tanveerkhan__/do-programming-in-python |
| 3 | I will build full stack saas web app ai chatbot with mern react node nextjs mcp server | huzaifasaad697 | Level 2 | 4.8 | 41 | 100 |  | Yes | https://www.fiverr.com/huzaifasaad697/be-your-mern-stack-react-js-node-js-developer |
| 4 | I will create custom mcp servers, claude skills and openclaw ai agents | gachengomarugu | Level 2 | 4.9 | 5 | 250 |  |  | https://www.fiverr.com/gachengomarugu/create-lead-generation-custom-ai-gpts-to-whatsapp-and-instagram |
| 5 | I will architect mcp servers and multi agent ai orchestration | rupendrakrishna | New Seller (no badge) | 5.0 | 4 | 150 | Yes |  | https://www.fiverr.com/rupendrakrishna/architect-mcp-servers-and-multi-agent-ai-orchestration |
| 6 | I will build custom mcp servers for claude ai | ertaza5 | New Seller (no badge) | 5.0 | 1 | 80 |  |  | https://www.fiverr.com/ertaza5/custom-ai-agent-and-mcp-server-development-for-claude |
| 7 | I will build ai agents, ai apps, ai websites, ai software or saas, mcp server, rag, n8n | zeeshan1177 | Level 1 | 4.9 | 5 | 90 |  |  | https://www.fiverr.com/zeeshan1177/build-ai-agents-ai-software-or-saas-mcp-server-rag-with-a2a-n8n-solution |
| 8 | I will security review your ai agent and mcp server setup | taimur74 | Vetted Pro |  |  | 500 |  | Yes | https://www.fiverr.com/taimur74/conduct-a-cloud-security-assessment-of-your-aws-cloud |
| 9 | I will teach or help you learn ai development, nextjs, mcp, flutter | sunmeetsingh26 | Level 2 | 4.8 | 105 | 30 |  |  | https://www.fiverr.com/sunmeetsingh26/teach-or-help-you-learn-react-nodejs-angular-mongodb-mysql |
| 10 | I will teach you ai powered development with cursor claude code and mcp jira workflow | bakhtali1 | Level 1 | 5.0 | 3 | 150 |  |  | https://www.fiverr.com/bakhtali1/teach-you-ai-powered-development-with-cursor-claude-code-and-mcp-jira-workflow |
| 11 | I will create custom mcp tools powered by ai, model context protocol | bhaveshpamecha | Level 1 | 5.0 | 12 | 50 |  |  | https://www.fiverr.com/bhaveshpamecha/create-custom-mcp-tools-ai-solutions-powered-by-claude |
| 12 | I will build claude ai agents and mcp server integrations for your workflow | hassanien1 | Level 2 |  |  | 640 |  |  | https://www.fiverr.com/hassanien1/build-claude-ai-agents-and-mcp-server-integrations-for-your-workflow |
| 13 | I will claude fable 5 claude design webapp ai marketing claude bot claude mcp n8n api | adebolaakins | Level 2 | 4.9 | 10 | 40 |  |  | https://www.fiverr.com/adebolaakins/custom-wix-velo-code-wix-studio-design-custom-wix-velo-functions-wix-code-velo |
| 14 | I will develop claude code apps ai agents and mcp integrations | susanmetuiwe2 | Level 1 |  |  | 5 |  |  | https://www.fiverr.com/susanmetuiwe2/develop-claude-code-apps-ai-agents-and-mcp-integrations |
| 15 | I will build ai agents with n8n, adk, a2a, ag ui, mcp, openai, gemini | umairrkhn | Level 2 | 5.0 | 1 | 90 |  | Yes | https://www.fiverr.com/umairrkhn/build-ai-agents-with-n8n-adk-mcp-openai-and-gemini |
| 16 | I will build ai agents, multiagent systems, and mcp servers using langgraph crewai | hassan1830 | Level 2 |  |  | 40 |  | Yes | https://www.fiverr.com/hassan1830/do-your-custom-python-projects-bots-task-automation-machine-learning |
| 17 | I will develop ai saas mvp, ai agent, mcp, ai web using react, next, python, node js | masud_rana_121 | New Seller (no badge) | 5.0 | 31 | 50 |  | Yes | https://www.fiverr.com/masud_rana_121/build-ai-web-application-chatbot-and-image-generator |
| 18 | I will claude code claude cowork ai agent claude mcp api claude website claude design | mariamexcel | New Seller (no badge) | 5.0 | 6 | 30 |  |  | https://www.fiverr.com/mariamexcel/claude-code-claude-cowork-ai-agent-claude-mcp-api-claude-website-claude-design |
| 19 | I will setup fix hermes agent openclaw jarvis ai claude code n8n mcp automation ubuntu | oluwanifemi6 | New Seller (no badge) | 4.9 | 5 | 50 |  |  | https://www.fiverr.com/oluwanifemi6/n8n-automation-n8n-workflow-n8n-ai-agent-n8n-whatsapp-chatbot-api-integration |
| 20 | I will build mcp servers for you | aiintegration | Level 1 | 5.0 | 5 | 1,000 |  |  | https://www.fiverr.com/aiintegration/build-mcp-servers-for-you |
| 21 | I will build ai agents, ai voice agent, rag pipelines, mcp server and deploy on AWS | ranafaraznaru | Level 1 | 5.0 | 18 | 100 |  |  | https://www.fiverr.com/ranafaraznaru/make-full-stack-website-using-mern-stack-and-deploy-on-aws |
| 22 | I will build mcp integrations for claude, n8n, and custom business workflows | ahmi03 | Level 2 | 5.0 | 1 | 90 |  | Yes | https://www.fiverr.com/ahmi03/build-mcp-integrations-for-claude-n8n-and-custom-business-workflows |
| 23 | I will build ai agents using mcp, n8n and python | umairsiddique01 | New Seller (no badge) | 5.0 | 9 | 90 |  | Yes | https://www.fiverr.com/umairsiddique01/build-ai-agents-using-mcp-n8n-and-python |
| 24 | I will live vibe coding session using claude code mcp jira and figma to build apps | bakhtali1 | Level 1 | 5.0 | 5 | 150 |  |  | https://www.fiverr.com/bakhtali1/live-vibe-coding-session-using-claude-code-mcp-jira-and-figma-to-build-apps |
| 25 | I will create data management connecter or mcp server for claude | moin_248 | Level 2 |  |  | 90 |  |  | https://www.fiverr.com/moin_248/create-mcp-server-for-data-processing-and-database-management |
| 26 | I will claude code setup fix hermes agent claude cowork open claw fix claude mcp tutor | sapphireman | Level 2 | 5.0 | 1 | 10 |  |  | https://www.fiverr.com/sapphireman/install-claude-code-ai-agent-setup-claude-cowork-open-claw-fix-n8n-claude-tutor |
| 27 | I will build an mcp server to connect your API with claude, chatgpt, cursor | aghoraguru | New Seller (no badge) |  |  | 150 |  |  | https://www.fiverr.com/aghoraguru/build-an-mcp-server-to-connect-your-api-with-claude-chatgpt-cursor |
| 28 | I will build custom mcp servers, ai agents and python automation | urs_mak | Vetted Pro | 5.0 | 3 | 100 |  | Yes | https://www.fiverr.com/urs_mak/build-python-automation-web-scraping-and-backend-solutions |
| 29 | I will fix setup hermes agent openclaw jarvis ai claude code ollama n8n mcp ubuntu vps | centralsarah | New Seller (no badge) | 5.0 | 2 | 50 |  |  | https://www.fiverr.com/centralsarah/build-multi-ai-agent-system-crew-ai-lindy-ai-notion-ai-n8n-ai-automation |
| 30 | I will fix your gohighlevel, ai chatbot, or mcp server issue in a live session | kendra_jethrom | New Seller (no badge) | 5.0 | 5 | 100 |  |  | https://www.fiverr.com/kendra_jethrom/fix-your-gohighlevel-ai-chatbot-or-mcp-server-issue-in-a-live-session |
| 31 | I will make ai agent website using nlweb mcp nextjs yjs lang graph env | iamayshk | Level 2 | 5.0 | 2 | 150 |  |  | https://www.fiverr.com/iamayshk/ai-agent-website-using-nlweb-mcp-nextjs-yjs-lang-graph-env |
| 32 | I will install setup openclaw clawdbot mcp server paperclip multi ai agent on vps PC | jason_braad | Level 2 | 5.0 | 3 | 15 |  |  | https://www.fiverr.com/jason_braad/install-setup-openclaw-clawdbot-moltbot-moltbook-ai-agent-on-vps-pc |
| 33 | I will build a custom mcp server for claude, cursor or ai agents | kicsitke | Level 2 | 5.0 | 2 | 195 |  | Yes | https://www.fiverr.com/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents |
| 34 | I will develop secure enterprise mcp servers with advanced stride security auditing | luisassist | Level 2 |  |  | 90 |  |  | https://www.fiverr.com/luisassist/develop-secure-enterprise-mcp-servers-with-advanced-stride-security-auditing |
| 35 | I will develop ai agents, mcp, laravel, vue, react applications | netflixtech | Level 2 | 5.0 | 84 | 100 |  | Yes | https://www.fiverr.com/netflixtech/develop-laravel-and-react-website |
| 36 | I will claude code developer for ai agent mcp server setup automation and claude ai app | phiilipsss | Level 1 |  |  | 50 |  |  | https://www.fiverr.com/phiilipsss/claude-code-developer-for-ai-agens-mcp-server-setup-automation-and-claude-ai-app |
| 37 | I will claude mcp servers audit mcp setups and claude ai workflows | sams_001 | New Seller (no badge) | 5.0 | 7 | 90 |  |  | https://www.fiverr.com/sams_001/build-n8n-automation-workflows-and-made-com-solutions |
| 38 | I will build a custom mcp server for claude, cursor or ai agents | smartmind_ai | New Seller (no badge) | 4.8 | 2 | 250 |  |  | https://www.fiverr.com/smartmind_ai/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents |
| 39 | I will automate your business using ai agents, multiagents, dynamic agents, mcp servers | muzamilh607 | Level 2 | 5.0 | 2 | 100 |  |  | https://www.fiverr.com/muzamilh607/build-advanced-ai-systems-llm-apps-rag-pipelines-ai-agents-ocr-automations-mcp |
| 40 | I will fix claude code errors mcp issues and build custom ai agents claude code fix | freddie_baaker | New Seller (no badge) | 4.8 | 3 | 20 |  |  | https://www.fiverr.com/freddie_baaker/build-ur-high-converting-stan-store-sale-funnel-with-email-automation-stan-store |
| 41 | I will build ai agents and mcp integrations for gohighlevel | simamemon | Level 2 | 5.0 | 1 | 120 |  | Yes | https://www.fiverr.com/simamemon/build-a-custom-ai-dashboard-automation-with-mcp |
| 42 | I will connect claude code to gohighlevel shopify claude mcp claude to wordpress ai web | covee_a | Level 1 |  |  | 80 |  |  | https://www.fiverr.com/covee_a/do-gohighlevel-website-ghl-sales-funnel-gohighlevel-landing-page-ghl-automation |
| 43 | I will build model context protocol mcp server for claude, chatgpt, cursor | ahmad_raza47 | Level 2 | 5.0 | 2 | 90 |  | Yes | https://www.fiverr.com/ahmad_raza47/build-custom-mcp-server-to-connect-your-data-and-apis-to-ai-agent |

### Phase 2 — gig-detail pages (10 of 10)

**1. I will power bi dashboard pro developer using claude ai mcp** — [dutch_mcse_bi (Power BiSon)](https://www.fiverr.com/dutch_mcse_bi/be-your-power-bi-consultant)
- Level: Vetted Pro | Rating: 5.0 | Reviews: 16 | From: Netherlands
- Avg response: 1 hour (stated in copy) | Orders completed: 34
- Tiers (US$): 2,100, 4,100, 9,600 | Delivery: 3 days, 7 days, 14 days
- Hourly rate: US$125/hr
- Description: Power BI / data model / DAX consulting. Uses 'Claude AI as part of my build process' for fewer errors and faster iteration — no actual MCP server work. High-ticket enterprise Power BI gig ($2,100-$9,600), 100+ projects/45+ companies, $630,000+ delivered value claimed.
- Facets: Technology: Excel, Power BI, Other; Programming language: Python, SQL, Other
- Note: QUERY NOISE: 'mcp' in the title/keywords refers to Claude used as a build tool for Power BI dashboards, not Model Context Protocol server development. Confirms the skill's flagged false-positive pattern for the bare 'MCP' term on Fiverr — this gig is off-topic for MCP-server demand despite ranking #1 on relevance sort.

**2. I will develop ai solutions using langgraph crewai claude sdk openai sdk and mcps etc** — [tanveerkhan__ (Tanveer)](https://www.fiverr.com/tanveerkhan__/do-programming-in-python)
- Level: Level 2 | Rating: 5.0 | Reviews: 18 | From: Pakistan
- Orders completed: 36
- Tiers (US$): 50, 250, 500 | Delivery: 7 days, ?, ?
- Hourly rate: US$35/hr
- Description: Production-ready AI agents using LangGraph, CrewAI, Claude SDK, OpenAI SDK, MCP (Model Context Protocol), Python, FastAPI. Explicit services list: 'MCP Server & Tool Integration'. Premium tier includes 'MCP Integration, Advanced Tool Calling, Cloud Deployment'. Claims 8+ years Python/AI experience, Master's in Data Science + PhD in AI.
- Facets: Domain: Machine Learning, Natural Language Processing; Programming language: Python, R, SQL, Colab, Amazon SageMaker
- Note: Genuinely on-topic for MCP (unlike record 1 in this term).

**3. I will build full stack saas web app ai chatbot with mern react node nextjs mcp server** — [huzaifasaad697 (Huzaifa Saad)](https://www.fiverr.com/huzaifasaad697/be-your-mern-stack-react-js-node-js-developer)
- Level: Level 2 | Rating: 4.8 | Reviews: 41 (gig) / 71 (seller overall) | From: Pakistan
- Member since: May 2021 | Avg response: 1 hour | Last delivery: 4 days | Orders in queue: 1
- Tiers (US$): 100 | Delivery: 1 day
- Hourly rate: US$30/hr
- Description: Full-stack SaaS/web apps with AI chatbots, agents, search, automation; explicit 'Rescue & rebuild broken AI-generated / vibe-coded apps (Lovable, Cursor, Bolt, Replit)'. Pain-point framing: 'AI tools built you a prototype that breaks with real users? I build production-ready full stack SaaS & web apps that actually scale — not demos.' Stack: JS/TS, React, Next.js, Node, Express, Python, FastAPI, MongoDB, PostgreSQL, Supabase, OpenAI/Claude/Gemini, LangChain, n8n, AWS/GCP, Docker, Kubernetes.
- Facets: Frontend framework: AngularJS, Bootstrap, React.js, Tailwind CSS, Vue.js; Backend framework: Django, Express.js, Flask, Node.js, Spring; AI & low/no code builders: Lovable, Bolt.new, Firebase Studio, Cursor, Replit, Webflow
- Reviews quoted:
  - hilakirshenfeld (Israel, 2 months ago, 4.3★): "Huzaifa has become our go-to developer, and we're very happy with both his work and his service."
  - bbhall (South Africa, 2 months ago, 5★): "We hired Huzaifa Saad to build a full-stack SaaS web app. All 4 milestones were completed on time with excellent communication."

**4. I will create custom mcp servers, claude skills and openclaw ai agents** — [gachengomarugu (Gachengoh)](https://www.fiverr.com/gachengomarugu/create-lead-generation-custom-ai-gpts-to-whatsapp-and-instagram)
- Level: Level 2 | Rating: 4.9 | Reviews: 5 (gig) / 110 (seller overall) | From: Kenya
- Member since: Feb 2021 | Avg response: 1 hour | Last delivery: 4 days
- Tiers (US$): 250, 850, 2,500 | Delivery: 5 days (3 days +US$80), ?, ?
- Hourly rate: not offered
- Description: Custom MCP servers connecting Claude/ChatGPT to CRM/database/internal APIs, custom Claude Skills, OpenClaw AI agents on AWS. Pain point: 'Most companies use Claude and ChatGPT like a chat tool. I build the integrations that turn them into real business infrastructure.' / 'Most companies pay for Claude or ChatGPT but use 5% of it. I close that gap.' Claims 1,500+ hours with Claude Code, 15+ years in tech, live production deployments in procurement/ecommerce/real estate/content automation.
- Facets: AI Model Frameworks & Tools: LangChain, AutoGPT / Agent GPT, CrewAI, Retell AI, Vapi AI, n8n, OpenAI ChatGPT, Anthropic Claude, Google Gemini; Type: Email automation, CRM workflows, Lead generation, Task automation, CRM & Internal Workflows

**5. I will architect mcp servers and multi agent ai orchestration** — [rupendrakrishna (Rupendra K)](https://www.fiverr.com/rupendrakrishna/architect-mcp-servers-and-multi-agent-ai-orchestration)
- Level: Vetted Pro / Level 1 | Rating: 5.0 | Reviews: 4 | From: Canada
- Member since: Jul 2022 | Avg response: 6 hours | Last delivery: 1 month
- Tiers (US$): 150, 550, 1,450 | Delivery: 5 days, ?, ?
- Hourly rate: US$70/hr
- Description: Deploys custom MCP-compatible servers bridging AI models with APIs/databases/documentation. Core services: hardened scalable MCP server setup, multi-agent orchestration (Google ADK) across multiple MCP endpoints, real-time data integration (streaming, scraping, financial feeds), ETL pipelines/caching/connectors. Deployment on AWS/GCP/DigitalOcean with canary rollouts, zero-downtime upgrades, encryption/access controls. Self-described 'Senior Agentic AI Engineer (MSc CS, 5+ yrs) specializing in multi-agent orchestration and Model Context Protocol (MCP) systems' — one of the most specifically MCP-focused profiles seen across all Fiverr terms.
- Facets: AI engine: GPT, Gemini, DeepSeek; Programming language: Python, JavaScript, TypeScript

**6. I will build custom mcp servers for claude ai** — [ertaza5 (Muhammad Ertaza)](https://www.fiverr.com/ertaza5/custom-ai-agent-and-mcp-server-development-for-claude)
- Rating: 5.0 | Reviews: 1 | From: Pakistan
- Orders completed: 2
- Tiers (US$): 80, 155, 220 | Delivery: 2 days, 4 days, 6 days
- Hourly rate: not offered
- Description: Custom MCP (Model Context Protocol) servers for Claude, ChatGPT, Cursor. Services: custom MCP servers, Claude Desktop MCP integration, AI agent tool development, REST API/GraphQL integration, database connectors (MySQL, PostgreSQL, MongoDB, Supabase), file system/local tool access, OAuth, deployment/config, bug fixes. Low price entry ($80-$220), very new/small track record (2 orders completed, 1 review).
- Facets: Expertise: API integration, Automations, Classification; Technology: Excel, Google Sheets, Julia, Python, SAS, SQL

**7. I will build ai agents, ai apps, ai websites, ai software or saas, mcp server, rag, n8n** — [zeeshan1177 (M Zeeshan)](https://www.fiverr.com/zeeshan1177/build-ai-agents-ai-software-or-saas-mcp-server-rag-with-a2a-n8n-solution)
- Level: Level 1 | Rating: 4.9 | Reviews: 5 | From: Pakistan
- Orders completed: 66
- Tiers (US$): 90, 200, 400 | Delivery: 5 days (3 days +US$30), 10 days (6 days), ?
- Hourly rate: US$20/hr
- Description: AI apps/agents/SaaS with OpenAI API, Claude Code API, MCP, RAG, n8n. Services: AI integration (GPT/Llama/Claude/Gemini/DeepSeek), MCP server & client setup for RAG/live data access, n8n workflow automation, multi-agent A2A systems, AI SaaS with FastAPI, cloud deployment.
- Facets: Frameworks: Scikit-learn, Google ML Kit, Keras, PyTorch, Panda; Programming language: Python, SQL, Colab, NoSQL, Other
- Note: Basic tier description reads 'I will build frontend UI of app with code' — a generic template mismatched with the MCP/agent title, another instance of a broad-category gig relabeled with trending AI-agent/MCP keywords rather than built around them.

**8. I will security review your ai agent and mcp server setup** — [taimur74 (Taimur)](https://www.fiverr.com/taimur74/conduct-a-cloud-security-assessment-of-your-aws-cloud)
- Level: Vetted Pro | From: United Kingdom
- Orders completed: 301
- Tiers (US$): 500, 1,000, 1,500 | Delivery: 7 days, 14 days, 21 days
- Hourly rate: US$100/hr
- Description: Security review of AI agent and MCP server setups. Distinct sub-niche: agentic-AI security auditing. Pain point: 'Your AI agent is only as secure as the tools you give it... A single poisoned tool description, an over-permissioned server, or untrusted content fetched mid-task can hijack your agent into leaking data or running commands you never intended. Most teams wire these up for capability, not safety.' Checks: prompt injection/tool poisoning, over-permissioned MCP servers, cross-server privilege escalation (confused-deputy attacks), tool-call hijacking, untrusted third-party servers/unpinned versions, secrets exposed in MCP configs. Deliverable mapped to OWASP LLM Top 10. 21+ years cybersecurity experience, multi-award-winning CISO, best-selling author. High price point ($500-$1,500), no discount/basic tier.
- Facets: Expertise: Configuration management, Gap analysis, Risk assessment; Technology: Cloud - IaaS, Other
- Note: Distinct and clearly on-topic candidate sub-niche: 'MCP/agent security audit'. Rating/review count for this specific gig not visible on page (301 orders completed is seller-level, likely spans multiple gigs); recommend treating as SAMPLED/unclear revenue evidence for this specific service line despite strong seller reputation signals.

**9. I will teach or help you learn ai development, nextjs, mcp, flutter** — [sunmeetsingh26 (Sunmeet S)](https://www.fiverr.com/sunmeetsingh26/teach-or-help-you-learn-react-nodejs-angular-mongodb-mysql)
- Level: Level 2 | Rating: 4.8 | Reviews: 105 | From: India
- Orders completed: 256
- Tiers (US$): 30 | Delivery: 1 day
- Hourly rate: US$30/hr
- Description: 1-on-1 web development mentoring/tutoring (React, Node.js, TypeScript, MongoDB, MySQL, Angular, 'AI-Assisted Development'). Not MCP-server or agent-building work — general coding lessons gig where 'mcp' in the title is essentially incidental keyword-stuffing alongside 'nextjs, flutter'.
- Facets: Development technology: HTML, CSS, Bootstrap, JavaScript, TypeScript
- Note: QUERY NOISE: another false-positive for bare 'MCP' term — this is a general coding-lessons/tutoring gig, not MCP-server or agent development work, despite ranking on relevance sort for 'MCP'.

**10. I will teach you ai powered development with cursor claude code and mcp jira workflow** — [bakhtali1 (Claude Aleem)](https://www.fiverr.com/bakhtali1/teach-you-ai-powered-development-with-cursor-claude-code-and-mcp-jira-workflow)
- Level: Level 1 | Rating: 5.0 | Reviews: 3 | From: Pakistan
- Orders completed: 202
- Tiers (US$): 150, 400, 750 | Delivery: 3 days, 7 days, 21 days
- Hourly rate: US$50/hr
- Description: 1-on-1 live training on Cursor IDE + Claude AI + Jira workflow (not MCP-server building itself — 'mcp' in title refers to workflow name, actual content is AI-assisted-coding-tool tutoring). Personalized live screen-sharing sessions, hands-on practice on client's real projects.
- Facets: Development technology: Flutter
- Note: Borderline query noise: title mentions MCP but gig content is coding-tool tutoring (Cursor/Claude/Jira), not MCP server/agent development work.


---

## MCP server (Axis B — MCP)

**Source (page 1, relevance sort):** https://www.fiverr.com/search/gigs?query=MCP%20server

**Headline count:** "735 results" — read from page 1 only, per the trap in the reference doc (the string is not stable on later pages).

### Category facets

| Category | Count |
|---|---|
| AI Development | 300 |
| AI Integrations | 200 |
| Email Automations | 100 |
| Automations & Agents | 90 |
| AI Technology Consulting | 80 |
| Web Traffic | 30 |
| AI Websites & Software | 20 |
| Email Platform Support | 20 |
| AI Implementation & Deployment | 20 |
| API & Integrations | 10 |

### Seller-details facets

| Facet group | Value | Count |
|---|---|---|
| Seller level | Top Rated Seller | 8 |
| Seller level | Level 2 | 40 |
| Seller level | Level 1 | 30 |
| Seller level | New Seller | 600 |
| Hourly rate | Offers hourly rates (New) | 80 |
| Seller type | Agency | 3 |
| Seller availability | Online Now | 100 |
| Seller speaks (top 4 of 24) | English | 300 |
| Seller speaks (top 4 of 24) | Urdu | 70 |
| Seller speaks (top 4 of 24) | Hindi | 40 |
| Seller speaks (top 4 of 24) | Arabic | 30 |
| Seller lives in (top 4 of 50) | United Kingdom | 100 |
| Seller lives in (top 4 of 50) | United States | 100 |
| Seller lives in (top 4 of 50) | Canada | 7 |
| Seller lives in (top 4 of 50) | Algeria | 3 |

### Gig cards (page 1, 44 distinct of 48 slots)

| # | Title | Seller | Level | Rating | Reviews | Price (from, US$) | Fiverr's Choice | Video consult | URL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | I will build claude ai agents and mcp server integrations for your workflow | hassanien1 | Level 2 |  |  | 640 |  |  | https://www.fiverr.com/hassanien1/build-claude-ai-agents-and-mcp-server-integrations-for-your-workflow |
| 2 | I will build full stack saas web app ai chatbot with mern react node nextjs mcp server | huzaifasaad697 | Level 2 | 4.8 | 41 | 100 |  | Yes | https://www.fiverr.com/huzaifasaad697/be-your-mern-stack-react-js-node-js-developer |
| 3 | I will create custom mcp servers, claude skills and openclaw ai agents | gachengomarugu | Level 2 | 4.9 | 5 | 250 |  |  | https://www.fiverr.com/gachengomarugu/create-lead-generation-custom-ai-gpts-to-whatsapp-and-instagram |
| 4 | I will develop secure enterprise mcp servers with advanced stride security auditing | luisassist | Level 2 |  |  | 90 |  |  | https://www.fiverr.com/luisassist/develop-secure-enterprise-mcp-servers-with-advanced-stride-security-auditing |
| 5 | I will architect mcp servers and multi agent ai orchestration | rupendrakrishna | New Seller (no badge) | 5.0 | 4 | 150 | Yes |  | https://www.fiverr.com/rupendrakrishna/architect-mcp-servers-and-multi-agent-ai-orchestration |
| 6 | I will build custom mcp servers for claude ai | ertaza5 | New Seller (no badge) | 5.0 | 1 | 80 |  |  | https://www.fiverr.com/ertaza5/custom-ai-agent-and-mcp-server-development-for-claude |
| 7 | I will build mcp servers for you | aiintegration | Level 1 | 5.0 | 5 | 1,000 |  |  | https://www.fiverr.com/aiintegration/build-mcp-servers-for-you |
| 8 | I will build custom mcp servers, ai agents and python automation | urs_mak | Vetted Pro | 5.0 | 3 | 100 |  | Yes | https://www.fiverr.com/urs_mak/build-python-automation-web-scraping-and-backend-solutions |
| 9 | I will security review your ai agent and mcp server setup | taimur74 | Vetted Pro |  |  | 500 |  | Yes | https://www.fiverr.com/taimur74/conduct-a-cloud-security-assessment-of-your-aws-cloud |
| 10 | I will build a custom mcp server for claude, cursor or ai agents | kicsitke | Level 2 | 5.0 | 2 | 195 |  | Yes | https://www.fiverr.com/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents |
| 11 | I will build a custom mcp server for claude, cursor or ai agents | smartmind_ai | New Seller (no badge) | 4.8 | 2 | 250 |  |  | https://www.fiverr.com/smartmind_ai/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents |
| 12 | I will custom ai agent and mcp server development for claude | touseef_khaan | New Seller (no badge) | 5.0 | 3 | 80 |  |  | https://www.fiverr.com/touseef_khaan/custom-ai-agent-and-mcp-server-development-for-claude-97f4 |
| 13 | I will build ai agents with n8n, adk, a2a, ag ui, mcp, openai, gemini | umairrkhn | Level 2 | 5.0 | 1 | 90 |  | Yes | https://www.fiverr.com/umairrkhn/build-ai-agents-with-n8n-adk-mcp-openai-and-gemini |
| 14 | Our agency will develop a custom mcp server to connect your API with claude, gpt, or cursor | agencies/fuziondev | New Seller (no badge) |  |  | 150 |  | Yes | https://www.fiverr.com/usmanasif11/develop-a-custom-mcp-server-to-connect-your-api-with-claude-gpt-or-cursor |
| 15 | I will claude code mcp server setup ai agent integration claude ai configuration | phiilipsss | Level 1 |  |  | 90 |  |  | https://www.fiverr.com/phiilipsss/claude-code-mcp-server-setup-ai-agent-integration-claude-ai-configuration |
| 16 | I will build a custom mcp server to connect claude or chatgpt to your systems | cherifkhalifah | Level 2 |  |  | 400 |  |  | https://www.fiverr.com/cherifkhalifah/build-a-custom-mcp-server-to-connect-claude-or-chatgpt-to-your-systems |
| 17 | I will build your custom mcp server for ai, agents, and rag | sam_the_builder | Level 1 | 5.0 | 6 | 25 |  |  | https://www.fiverr.com/sam_the_builder/build-your-custom-mcp-server-for-ai-agents-and-rag-9979 |
| 18 | I will develop ai agent, rag, and mcp server for business and saas | ridoysheikh778 | Level 2 |  |  | 100 |  |  | https://www.fiverr.com/ridoysheikh778/build-ai-powered-web-apps-and-mcp-servers-using-python-fastapi-and-next-js |
| 19 | I will develop custom ai agents and mcp server integrations | musawir__ahmed | New Seller (no badge) |  |  | 100 |  |  | https://www.fiverr.com/musawir__ahmed/develop-custom-ai-agents-and-mcp-server-integrations |
| 20 | I will create mcp servers for you | a_saboor7 | New Seller (no badge) |  |  | 100 |  |  | https://www.fiverr.com/a_saboor7/connect-ai-to-your-database-stripe-and-apis-using-mcp |
| 21 | I will custom ai agent and mcp server development for claude | shoaibakhter749 | New Seller (no badge) |  |  | 100 |  |  | https://www.fiverr.com/shoaibakhter749/custom-ai-agent-and-mcp-server-development-for-claude |
| 22 | I will create an mcp client and server for you | abbasiggggggg | Level 2 | 5.0 | 1 | 100 |  | Yes | https://www.fiverr.com/abbasiggggggg/create-an-mcp-client-and-server-for-you |
| 23 | I will create mcp servers for you | dipankar143 | Level 2 | 4.9 | 5 | 100 |  |  | https://www.fiverr.com/dipankar143/create-mcp-servers-for-you |
| 24 | I will create custom mcp servers and clients | suraj_airi_ | New Seller (no badge) |  |  | 75 |  |  | https://www.fiverr.com/suraj_airi_/create-custom-mcp-servers-and-clients |
| 25 | I will build you an ai mcp server | ryancanadadev | New Seller (no badge) |  |  | 90 |  | Yes | https://www.fiverr.com/ryancanadadev/build-you-an-ai-mcp-server |
| 26 | I will build ai agents, ai voice agent, rag pipelines, mcp server and deploy on AWS | ranafaraznaru | Level 1 | 5.0 | 18 | 100 |  |  | https://www.fiverr.com/ranafaraznaru/make-full-stack-website-using-mern-stack-and-deploy-on-aws |
| 27 | I will automate your business using ai agents, multiagents, dynamic agents, mcp servers | muzamilh607 | Level 2 | 5.0 | 2 | 100 |  |  | https://www.fiverr.com/muzamilh607/build-advanced-ai-systems-llm-apps-rag-pipelines-ai-agents-ocr-automations-mcp |
| 28 | I will build and integrate model context protocol mcp servers for you | asheshgoplan509 | New Seller (no badge) | 5.0 | 1 | 3,000 |  |  | https://www.fiverr.com/asheshgoplan509/build-and-integrate-model-context-protocol-mcp-servers-for-you |
| 29 | I will build mcp server and client for ai agents using claude ai and anthropic | usama_malik15 | New Seller (no badge) |  |  | 100 |  |  | https://www.fiverr.com/usama_malik15/build-mcp-server-and-client-for-ai-agents |
| 30 | I will build a custom mcp server for claude, cursor, or ai agents | muhammadhashim_ | New Seller (no badge) |  |  | 250 |  | Yes | https://www.fiverr.com/muhammadhashim_/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents |
| 31 | I will custom ai agent and mcp server for you | aiintegration | Level 1 |  |  | 515 |  |  | https://www.fiverr.com/aiintegration/create-an-mcp-client-and-server-for-you |
| 32 | I will build mcp servers, rag and multi agent ai orchestration for claude code cowork | patiencemize | New Seller (no badge) |  |  | 80 |  |  | https://www.fiverr.com/patiencemize/create-and-boost-amazing-famous-birthdays-profile-for-your-name-and-your-family |
| 33 | I will set up claude code cowork , mcp servers, for your business | umerr121 | Level 1 |  |  | 90 |  |  | https://www.fiverr.com/umerr121/set-up-claude-code-cowork-mcp-servers-for-your-business |
| 34 | I will make ai powered workflows and integrate mcp servers | saadhtaj | Level 1 |  |  | 90 |  |  | https://www.fiverr.com/saadhtaj/make-ai-powered-workflows |
| 35 | I will build custom mcp servers to connect ai agents to your data and apps | ahmedrazafaridi | Level 1 |  |  | 120 |  |  | https://www.fiverr.com/ahmedrazafaridi/build-custom-mcp-servers-to-connect-ai-agents-to-your-data-and-apps |
| 36 | I will build ai agent using openai API, claude API, gemini API, mcp server, claude code | macos_brown11 | Level 1 |  |  | 90 |  |  | https://www.fiverr.com/macos_brown11/build-ai-agent-using-openai-api-claude-api-gemini-api-mcp-server-claude-code |
| 37 | I will build model context protocol mcp server for claude, chatgpt, cursor | ahmad_raza47 | Level 2 | 5.0 | 2 | 90 |  | Yes | https://www.fiverr.com/ahmad_raza47/build-custom-mcp-server-to-connect-your-data-and-apis-to-ai-agent |
| 38 | I will build a custom mcp server for your ai agent and rag system | nishantwebdev | Level 1 | 5.0 | 3 | 100 |  |  | https://www.fiverr.com/nishantwebdev/create-a-next-gen-mcp-server-with-typescript |
| 39 | I will build a custom mcp server for your website, API or wordpress | kamran608 | Level 2 |  |  | 90 |  |  | https://www.fiverr.com/kamran608/build-a-custom-mcp-server-for-your-website-api-or-wordpress |
| 40 | I will build ai agents, ai apps, ai websites, ai software or saas, mcp server, rag, n8n | zeeshan1177 | Level 1 | 4.9 | 5 | 90 |  |  | https://www.fiverr.com/zeeshan1177/build-ai-agents-ai-software-or-saas-mcp-server-rag-with-a2a-n8n-solution |
| 41 | I will build a custom mcp server and ai agent client | jigarthakkhar | New Seller (no badge) |  |  | 100 |  |  | https://www.fiverr.com/jigarthakkhar/build-a-custom-mcp-server-and-ai-agent-client |
| 42 | I will create custom mcp tools powered by ai, model context protocol | bhaveshpamecha | Level 1 | 5.0 | 12 | 50 |  |  | https://www.fiverr.com/bhaveshpamecha/create-custom-mcp-tools-ai-solutions-powered-by-claude |
| 43 | I will build a custom mcp server to connect your ai to any API, data or tool | zain_abbas25 | Level 1 |  |  | 120 |  |  | https://www.fiverr.com/zain_abbas25/build-a-custom-mcp-server-to-connect-your-ai-to-any-api-data-or-tool |
| 44 | I will advanced rag ai chatbot claude mcp server ghl voice agent automation | mukhtar_ahmad1 | Level 1 |  |  | 150 |  |  | https://www.fiverr.com/mukhtar_ahmad1/advanced-rag-ai-chatbot-claude-ghl-mcp-server-workflow-voice-agent-automation |

### Phase 2 — gig-detail pages (10 of 10)

**1. I will build claude ai agents and mcp server integrations for your workflow** — [hassanien1 (Magnus Studio)](https://www.fiverr.com/hassanien1/build-claude-ai-agents-and-mcp-server-integrations-for-your-workflow)
- Level: Level 2 | Rating: 5.0 | Reviews: 85 (seller overall) | From: Sweden
- Member since: Jan 2023 | Avg response: 1 hour | Last delivery: 4 days | Orders completed: 134
- Tiers (US$): 640, 1,225, 1,960 | Delivery: 4 days, 7 days, 14 days
- Hourly rate: US$150/hr
- Description: MCP servers for internal systems, integrations with Gmail/Sheets/Slack/Shopify/databases/APIs, multi-step scheduled agents. Pain point: 'Off the shelf AI tools stop where your real stack begins. Custom agents and MCP integrations are how you get Claude working inside the tools you already run.' Higher price tier ($640-$1,960). 134 completed orders claimed, 5-star record.
- Facets: AI engine: ChatGPT, Claude; Tools & frameworks: n8n, Other; Purpose: Workflow automation, Document processing, Employee productivity, Internal operations
- Note: MISMATCH: seller's account bio/portfolio ('Magnus Studio') identifies them as a Swedish multilingual voiceover duo, not an AI/agent developer — the 85 seller-level reviews almost certainly belong to voiceover work, not this MCP gig. Another instance of an unrelated-service seller relisting a template gig under trending AI-agent/MCP keywords.

**2. I will develop secure enterprise mcp servers with advanced stride security auditing** — [luisassist (Luis Ens)](https://www.fiverr.com/luisassist/develop-secure-enterprise-mcp-servers-with-advanced-stride-security-auditing)
- Level: Level 2 | Rating: 4.9 | Reviews: 32 | From: Germany
- Member since: Jul 2025 | Avg response: 1 hour | Last delivery: 6 days
- Tiers (US$): 90, 390, 1,150 | Delivery: 3 days (1 day +US$50), 7 days, ?
- Hourly rate: not offered
- Description: Secure, enterprise-grade MCP infrastructure using official Python/TypeScript SDKs. Pain point: 'Standard MCP reference servers lack production-grade security. They expose your network to indirect prompt injection, tool poisoning, and localhost breaches. If an agent processes a malicious document or payload, unhardened MCP integrations can be exploited to execute unauthorized internal queries or leak access tokens.' Services: STRIDE security hardening, input validation middleware, control plane isolation, sandboxed runtimes (E2B Firecracker microVMs). Stack: Python, TypeScript, JSON-RPC 2.0, OAuth 2.0, E2B, Postgres, n8n.
- Facets: AI engine: GPT, Llama, Claude; Programming language: Go, JavaScript, Python, TypeScript
- Note: SECOND independent gig confirming the MCP/agent-security sub-niche (see mcp_08.json 'taimur74' from the MCP term) — different seller, same specialized pain point (prompt injection / tool poisoning / unhardened MCP servers), both charging premium prices relative to generic MCP-build gigs. Strengthens this as a real candidate niche, not a one-off.

**3. I will build mcp servers for you** — [aiintegration (Rahees Ahmed)](https://www.fiverr.com/aiintegration/build-mcp-servers-for-you)
- Level: Level 1 | Rating: 5.0 | Reviews: 5 | From: Pakistan
- Member since: Oct 2025 | Avg response: 1 hour | Last delivery: 2 months
- Tiers (US$): 1,000, 2,000, 3,500 | Delivery: 2 days, ?, ?
- Hourly rate: US$45/hr
- Description: Production-ready MCP servers connecting AI agents to real tools/APIs/databases. Custom MCP servers from scratch, API/SaaS integrations, PostgreSQL/MySQL/MongoDB/SQLite, CRM integrations, file/document tools, auth, testing/deployment. Bio: 'AI Agent Engineer specializing in production AI agents, MCP servers, RAG systems, and business automation.' High-ticket pricing ($1,000-$3,500) despite very new seller (member since Oct 2025) and low review count (5).
- Facets: Domain: Writing, Productivity, Research, Programming, Marketing, SEO, Image generation

**4. I will build custom mcp servers, ai agents and python automation** — [urs_mak (Mohd K)](https://www.fiverr.com/urs_mak/build-python-automation-web-scraping-and-backend-solutions)
- Level: Vetted Pro / Level 2 | Rating: 5.0 | Reviews: 3 (gig) / 27 (seller overall) | From: India
- Member since: Jan 2026 | Avg response: 1 hour | Last delivery: 1 day
- Tiers (US$): 100, 200, 300 | Delivery: 2 days, ?, ?
- Hourly rate: US$15/hr
- Description: MCP server development, custom MCP tools, AI agent development, OpenAI/Claude/Gemini integration, FastAPI/Flask, RAG systems, vector DB integration, CRM/Stripe/Slack/Gmail integrations. Content is genuinely MCP-focused and detailed.
- Facets: Programming language: Dart, Java, Kotlin, Objective-C, PHP, Ruby, Swift, TypeScript, React Native, Flutter; Frameworks: Flutter, NativeScript, MAUI, Angular, SwiftUI, Node.js, React Native
- Note: MISMATCH: seller's Fiverr Pro vetting category is 'Mobile App Development' and bio says 'Mobile App Developer with 10+ years experience... Swift, SwiftUI, Kotlin' — this MCP gig appears bolted onto a mobile-dev profile, another relisting pattern (though the gig copy itself is substantive, not boilerplate).

**5. I will build a custom mcp server for claude, cursor or ai agents** — [kicsitke (Adam T)](https://www.fiverr.com/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents)
- Level: Level 2 | Rating: 5.0 | Reviews: 2 (gig) / 13 (seller overall, 4.9) | From: Hungary
- Member since: Jul 2022 | Avg response: 1 hour | Last delivery: 1 day
- Tiers (US$): 195, 595, 1,500 | Delivery: 3 days (2 days +US$95), 5 days (3 days +US$195), 10 days (6 days +US$500)
- Hourly rate: US$55/hr
- Description: Custom MCP server development and setup connecting Claude/Cursor/OpenAI agents to real tools/APIs/databases. Clearly scoped, explicitly excludes 'full SaaS app, unlimited AI agents, complex enterprise security, legal compliance, production hosting unless agreed in a custom offer' — one of the more precisely-scoped MCP gigs seen, positioned for 'founders, developers, operators, SaaS teams, and AI power users.'
- Facets: AI engine: ChatGPT, Claude, Gemini, Grok, DeepSeek, Perplexity, Hugging Face, Ollama; Tools & frameworks: LangChain, LangGraph, LlamaIndex, OpenAI Agents SDK, n8n; AI solution type: AI agent, AI chatbot, Rag system, AI workflow, AI copilot, AI assistant, Internal AI tool
- Note: Bio identifies seller primarily as a 'Job Automation Specialist' (auto-apply job agents, logistics email automation) — MCP is a newer, secondary offering, but unlike some other mismatches the gig copy itself is precise and well-scoped rather than generic template text.

**6. I will build a custom mcp server for claude, cursor or ai agents** — [smartmind_ai (Gabin Padonou)](https://www.fiverr.com/smartmind_ai/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents)
- Level: Top Rated | Rating: 4.8 | Reviews: 2 (gig) / 55 (seller overall, 4.9) | From: Benin
- Member since: Nov 2023 | Avg response: 1 hour | Last delivery: about 19 hours
- Tiers (US$): 250, 750, 2,000 | Delivery: 5 days, 10 days, 21 days
- Hourly rate: US$75/hr
- Description: Custom MCP servers (Python/TypeScript) connecting Claude/Cursor to APIs, databases, CRMs, file systems. Pain point: 'Your AI should do more than chat. It should connect to your real tools, access live data, and take action.' Positioned for 'founders, product teams, and businesses that want AI to move from conversation to execution.' Self-described 'AI Automation Architect' with broader n8n/Zapier/Make automation background.
- Facets: AI engine: GPT, Gemini, Claude; Programming language: JavaScript, Python, TypeScript

**7. I will custom ai agent and mcp server development for claude** — [touseef_khaan (Touseef Khan)](https://www.fiverr.com/touseef_khaan/custom-ai-agent-and-mcp-server-development-for-claude-97f4)
- Rating: 5.0 | Reviews: 3 | From: Pakistan
- Orders completed: 7
- Tiers (US$): 80, 155, 220 | Delivery: 1 day, 1 day, 2 days
- Hourly rate: not offered
- Description: AI agents and MCP servers using Hugging Face models, Claude, ChatGPT. Portfolio case study: 'Shopify + Claude AI Automation using MCP Server' — custom MCP server connecting Shopify to Claude for AI-generated product descriptions, sales/customer insights, product research, explicitly 'No Zapier or third-party tools required'. Concrete real-world MCP use case, not just boilerplate service list.
- Facets: Expertise: Business automation, Deep learning, Natural language processing (NLP), Hugging Face

**8. I will build ai agents with n8n, adk, a2a, ag ui, mcp, openai, gemini** — [umairrkhn (Umair Ali Khan)](https://www.fiverr.com/umairrkhn/build-ai-agents-with-n8n-adk-mcp-openai-and-gemini)
- Level: Level 2 | Rating: 5.0 | Reviews: 1 (gig) / 27 (seller overall) | From: Pakistan
- Member since: Aug 2021 | Avg response: 1 hour | Last delivery: 4 months
- Tiers (US$): 90, 750, 2,500 | Delivery: 3 days, ?, ?
- Hourly rate: US$30/hr
- Description: Autonomous AI agents using n8n, Google ADK, MCP. Explicit pain point: 'You are wasting hours on repetitive tasks like data entry or CRM updates. Simple tools like Make aren't smart enough to handle the complexity, and manual work is costing you money.' Multi-agent architectures, deep CRM/database integrations with GDPR/security compliance framing, autonomous 24/7 operation. Premium tier explicitly named 'complex MCP system where specialized agents (OpenAI/Gemini) collaborate on workflows' — MCP framed as the enterprise multi-agent tier, not the base offering.
- Facets: AI Model Frameworks & Tools: LangChain, Retell AI, Vapi AI, n8n, OpenAI ChatGPT, Google Gemini, Mistral, xAI Grok, Perplexity; Type: Data syncing, Email automation, Sales & Lead Generation, CRM & Internal Workflows, E-commerce / Order Automation

**9. Our agency will develop a custom mcp server to connect your API with claude, gpt, or cursor** — [agencies/fuziondev (FuzionDev)](https://www.fiverr.com/usmanasif11/develop-a-custom-mcp-server-to-connect-your-api-with-claude-gpt-or-cursor)
- Level: Top Rated / Agency (25 employees) | Rating: 4.9 | Reviews: 223 (gig) / 543 (agency overall) | From: Pakistan
- Member since: May 2018 | Avg response: 1 hour | Last delivery: 1 week
- Tiers (US$): 150 (135 promo), 350, 700 | Delivery: 5 days, 7 days, 10 days
- Hourly rate: US$25/hr
- Description: Production MCP servers (Python/TypeScript) connecting APIs to Claude/ChatGPT/Cursor. Strong pain-point framing: 'Your API works. Your AI agent can't use it. That's what MCP fixes... Without it, your product is invisible to every AI agent, AI automation, and agentic AI workflow your clients are building.' Handles OAuth/API key/bearer/custom auth, multi-agent orchestration for teams running several MCP endpoints, unit/integration tests, Docker/cloud/on-prem deployment. One of the highest-review-count, most established MCP-focused listings found across all Fiverr terms (223 gig reviews, 25-employee agency since 2018).
- Facets: AI engine: GPT, Grok, Claude; Programming language: JavaScript, PHP, Python, TypeScript, React
- Note: STRONG REVENUE EVIDENCE: 223 reviews on this specific MCP gig is by far the highest review count seen for a genuinely on-topic MCP-server gig across all terms — a key data point for the Path B revenue test.

**10. I will claude code mcp server setup ai agent integration claude ai configuration** — [phiilipsss (Phill)](https://www.fiverr.com/phiilipsss/claude-code-mcp-server-setup-ai-agent-integration-claude-ai-configuration)
- Level: Level 1 | Rating: 5.0 | Reviews: 5 | From: Nigeria
- Member since: Mar 2026 | Avg response: 1 hour | Last delivery: 3 weeks
- Tiers (US$): 90, 180, 295 | Delivery: 2 days, 4 days, 7 days
- Hourly rate: US$15/hr
- Description: MCP server setup/troubleshooting for Claude Code specifically — a support/debugging angle rather than greenfield build. Pain point: 'Getting stuck with Claude Code because your MCP server won't connect or your tools refuse to work can quickly bring development to a halt. If you're dealing with connection errors, authentication issues, broken integrations, or an MCP setup that simply won't cooperate...' Services include existing MCP migration/fixes, authentication/permission fixes.
- Facets: AI engine: Langchain, Zapier, Claude; Programming language: C, C#, C++, Java, JavaScript, Kotlin, PHP, Python, TypeScript, React
- Note: MISMATCH-adjacent but on-topic: seller's own bio centers on Replit/vibe-coding app debugging ('replit vibe coding replit ai lovable base44 supabase replit debugging mvp'), not MCP specifically, but this gig's copy is specific and genuinely about MCP troubleshooting, not boilerplate. Distinct demand signal: MCP setup/debugging support (not just new builds) is itself a recurring pain point across multiple sellers in this term.


---

## Model Context Protocol (Axis B — MCP)

**Source (page 1, relevance sort):** https://www.fiverr.com/search/gigs?query=Model%20Context%20Protocol

**Headline count:** "686 results" — read from page 1 only, per the trap in the reference doc (the string is not stable on later pages).

### Category facets

| Category | Count |
|---|---|
| AI Development | 400 |
| AI Integrations | 200 |
| Software Development | 100 |
| AI Technology Consulting | 100 |
| Automations & Agents | 80 |
| AI Websites & Software | 30 |
| Email Automations | 30 |
| AI Implementation & Deployment | 30 |
| AI Chatbot Development | 10 |
| Web Application Development | 10 |

### Seller-details facets

| Facet group | Value | Count |
|---|---|---|
| Seller level | Top Rated Seller | 10 |
| Seller level | Level 2 | 30 |
| Seller level | Level 1 | 30 |
| Seller level | New Seller | 500 |
| Hourly rate | Offers hourly rates (New) | 100 |
| Seller type | Agency | 5 |
| Seller availability | Online Now | 60 |
| Seller speaks (top 4 of 28) | English | 400 |
| Seller speaks (top 4 of 28) | Urdu | 90 |
| Seller speaks (top 4 of 28) | Hindi | 70 |
| Seller speaks (top 4 of 28) | Arabic | 30 |
| Seller lives in (top 4 of 53) | United Kingdom | 90 |
| Seller lives in (top 4 of 53) | United States | 70 |
| Seller lives in (top 4 of 53) | Canada | 9 |
| Seller lives in (top 4 of 53) | South Korea | 1 |

### Gig cards (page 1, 40 distinct of 48 slots)

| # | Title | Seller | Level | Rating | Reviews | Price (from, US$) | Fiverr's Choice | Video consult | URL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | I will build full stack saas web app ai chatbot with mern react node nextjs mcp server | huzaifasaad697 | Level 2 | 4.8 | 41 | 100 |  | Yes | https://www.fiverr.com/huzaifasaad697/be-your-mern-stack-react-js-node-js-developer |
| 2 | I will build model context protocol mcp server for claude, chatgpt, cursor | ahmad_raza47 | Level 2 | 5.0 | 2 | 90 |  | Yes | https://www.fiverr.com/ahmad_raza47/build-custom-mcp-server-to-connect-your-data-and-apis-to-ai-agent |
| 3 | I will build custom ai model development outperform generic llms | sanyam80 | Level 1 |  |  | 2,000 |  |  | https://www.fiverr.com/sanyam80/train-open-source-model-which-you-can-host-locally |
| 4 | I will create custom mcp tools powered by ai, model context protocol | bhaveshpamecha | New Seller (no badge) | 5.0 | 12 | 50 | Yes |  | https://www.fiverr.com/bhaveshpamecha/create-custom-mcp-tools-ai-solutions-powered-by-claude |
| 5 | I will build custom mcp servers, ai agents and python automation | urs_mak | Vetted Pro | 5.0 | 3 | 100 |  | Yes | https://www.fiverr.com/urs_mak/build-python-automation-web-scraping-and-backend-solutions |
| 6 | I will build and integrate model context protocol mcp servers for you | asheshgoplan509 | New Seller (no badge) | 5.0 | 1 | 3,000 |  |  | https://www.fiverr.com/asheshgoplan509/build-and-integrate-model-context-protocol-mcp-servers-for-you |
| 7 | I will build a model context protocol mcp server for your ai app | keshavgargiam | New Seller (no badge) |  |  | 150 |  |  | https://www.fiverr.com/keshavgargiam/build-a-model-context-protocol-mcp-server-for-your-ai-app |
| 8 | I will make your saas agent ready with model context protocol mcp | maikel7 | New Seller (no badge) |  |  | 50 |  |  | https://www.fiverr.com/maikel7/make-your-saas-agent-ready-with-model-context-protocol-mcp |
| 9 | I will make model context protocol mcp, agentic ai chatbot, docker, kubernetes | mdbikasuzzaman | Level 1 |  |  | 25 |  |  | https://www.fiverr.com/mdbikasuzzaman/do-data-science-machine-learning-projects-deep-learning |
| 10 | I will develop ai agents, mcp, laravel, vue, react applications | netflixtech | Level 2 | 5.0 | 84 | 100 |  | Yes | https://www.fiverr.com/netflixtech/develop-laravel-and-react-website |
| 11 | I will build you an ai mcp server | ryancanadadev | New Seller (no badge) |  |  | 90 |  | Yes | https://www.fiverr.com/ryancanadadev/build-you-an-ai-mcp-server |
| 12 | I will build a custom mcp server for your ai agent and rag system | nishantwebdev | Level 1 | 5.0 | 3 | 100 |  |  | https://www.fiverr.com/nishantwebdev/create-a-next-gen-mcp-server-with-typescript |
| 13 | I will build mcp servers for you | aiintegration | Level 1 | 5.0 | 5 | 1,000 |  |  | https://www.fiverr.com/aiintegration/build-mcp-servers-for-you |
| 14 | I will fix your gohighlevel, ai chatbot, or mcp server issue in a live session | kendra_jethrom | New Seller (no badge) | 5.0 | 5 | 100 |  |  | https://www.fiverr.com/kendra_jethrom/fix-your-gohighlevel-ai-chatbot-or-mcp-server-issue-in-a-live-session |
| 15 | I will build powerful ai website, ai agents, mcp server, ai mvp, ai b2b saas | muneeb_ahmed43 | Level 2 | 5.0 | 23 | 40 |  |  | https://www.fiverr.com/muneeb_ahmed43/train-chatgpt-on-your-large-documents-for-discord-telegram |
| 16 | I will build your custom mcp server for ai, agents, and rag | sam_the_builder | Level 1 | 5.0 | 6 | 25 |  |  | https://www.fiverr.com/sam_the_builder/build-your-custom-mcp-server-for-ai-agents-and-rag-9979 |
| 17 | I will develop custom model context protocol mcp servers for your ai app, agent or rag | ayushbairagi32 | Level 1 | 5.0 | 4 | 90 |  |  | https://www.fiverr.com/ayushbairagi32/develop-custom-model-context-protocol-mcp-servers-for-your-ai-application |
| 18 | [UNRELATED - 3D modeling keyword match] I will do 3d cad design, 3d product design and 3d modeling in solidworks and fusion 360 | zainthepr0 | Level 2 | 4.9 | 247 | 25 |  |  | https://www.fiverr.com/zainthepr0/do-luxury-modern-minimalist-logo-design-for-your-business |
| 19 | [UNRELATED - financial 'model' keyword match] I will certified startup valuations for investor trust saas model, valuation | laura_450 | Level 1 | 5.0 | 6 | 150 |  |  | https://www.fiverr.com/laura_450/certified-startup-valuations-for-investor-trust-saas-model-valuation |
| 20 | [UNRELATED - financial 'model' keyword match] I will create an investor pitch deck with financial model business plan for startups | bilalazhar1 | Level 2 | 5.0 | 4 | 200 |  |  | https://www.fiverr.com/bilalazhar1/cpa-chartered-accountant-to-get-ein-social-security-no-itin |
| 21 | [UNRELATED - 3D model keyword match] I will 3d print and paint mask custom 3d mask stl model helmet props for cosplay | oyeeasy1 | Level 1 | 4.9 | 3 | 25 |  |  | https://www.fiverr.com/oyeeasy1/3d-print-and-hand-paint-mask-or-hollowing-helmet-for-cosplay |
| 22 | I will build custom mcp servers, ai agents, chatbots, rag, mvps, saas apps | m_tahir_sundhu | Level 1 | 5.0 | 2 | 90 |  |  | https://www.fiverr.com/m_tahir_sundhu/build-custom-mcp-servers-ai-agents-chatbots-rag-mvps-saas-apps-vapi-n8n |
| 23 | I will create mcp servers for you | dipankar143 | Level 2 | 4.9 | 5 | 100 |  |  | https://www.fiverr.com/dipankar143/create-mcp-servers-for-you |
| 24 | I will connect your ai agents any app using model context protocol automation | kayodekayeeh | New Seller (no badge) |  |  | 700 |  |  | https://www.fiverr.com/kayodekayeeh/connect-your-ai-agents-any-app-using-model-context-protocol-automation |
| 25 | I will create custom mcp servers and clients | suraj_airi_ | New Seller (no badge) |  |  | 75 |  |  | https://www.fiverr.com/suraj_airi_/create-custom-mcp-servers-and-clients |
| 26 | I will build a custom mcp model context protocol server for your ai | patil_mohit_22 | New Seller (no badge) |  |  | 100 |  |  | https://www.fiverr.com/patil_mohit_22/build-a-custom-mcp-model-context-protocol-server-for-your-ai |
| 27 | I will custom ai agent and mcp server for you | aiintegration | Level 1 |  |  | 515 |  |  | https://www.fiverr.com/aiintegration/create-an-mcp-client-and-server-for-you |
| 28 | I will build an ai agent an mcp server or build mcp integrations | bluebearai | New Seller (no badge) |  |  | 200 |  |  | https://www.fiverr.com/bluebearai/build-an-ai-agent-an-mcp-server-or-build-mcp-integrations |
| 29 | [UNRELATED - 3D character modeling] I will sculpt and model stylized or realistic 3d characters | haris022 | Level 2 | 4.2 | 17 | 15 |  | Yes | https://www.fiverr.com/haris022/sculpt-and-model-stylized-or-realistic-3d-characters |
| 30 | [UNRELATED - 3D print modeling] I will edit 3d file stl scan cleanup repair mesh 3d modify, optimize 3d model printing | abeeb_aoy | Level 1 | 5.0 | 7 | 15 |  |  | https://www.fiverr.com/abeeb_aoy/sculpt-a-high-detailed-3d-model-from-scan-or-3mf-miniature-for-3d-printing |
| 31 | [UNRELATED - 3D CAD modeling] I will do 3d cad design 3d product design 3d models in solidworks and fusion 360 | ekjstudio513 | Level 2 | 4.7 | 267 | 30 |  |  | https://www.fiverr.com/ekjstudio513/do-3d-cad-design-3d-product-design-3d-models-in-solidworks-and-fusion-360 |
| 32 | [UNRELATED - 3D character modeling] I will create 3d character model, sculpting for games, 3d printing, animation rendering | stellaryz | Level 2 | 4.9 | 49 | 30 |  |  | https://www.fiverr.com/stellaryz/create-3d-character-model-sculpting-for-games-3d-printing-animation-rendering |
| 33 | I will build mcp server ai agent and mcp integration | usman_ashrf | New Seller (no badge) |  |  | 100 |  |  | https://www.fiverr.com/usman_ashrf/build-mcp-server-ai-agent-and-mcp-integration |
| 34 | I will set up claude ai workspace, build custom mcp servers, and train your team | edwards48 | New Seller (no badge) |  |  | 90 |  |  | https://www.fiverr.com/edwards48/set-up-claude-ai-workspace-build-custom-mcp-servers-and-train-your-team |
| 35 | I will develop a custom mcp server and client for your ai models | qamar_editor_10 | New Seller (no badge) |  |  | 250 |  |  | https://www.fiverr.com/qamar_editor_10/develop-a-custom-mcp-server-and-client-for-your-ai-models |
| 36 | I will build custom mcp server for apis databases and ai tools | zamad_developer | New Seller (no badge) |  |  | 90 |  |  | https://www.fiverr.com/zamad_developer/build-custom-mcp-servers-to-connect-ai-agents-to-your-database-and-apis |
| 37 | [UNRELATED - CAD reverse engineering] I will do reverse engineering, convert 3d scan to solid cad model | grigorian1983 | Level 2 | 4.9 | 23 | 15 |  |  | https://www.fiverr.com/grigorian1983/do-reverse-engineering-convert-3d-scan-to-solid-cad-model |
| 38 | [UNRELATED - 3D print STL model] I will design stl model for printing in fusion 360 cad | idk_9090 | Level 2 | 4.9 | 77 | 25 |  |  | https://www.fiverr.com/idk_9090/make-stl-model-for-printing-in-fusion-360 |
| 39 | [UNRELATED - furniture 3D model] I will do technical drawing interior furniture design and 3d model | akm_store | New Seller (no badge) | 4.8 | 454 | 10 |  |  | https://www.fiverr.com/akm_store/draft-any-furniture-design-in-2d-drawing-using-autocad |
| 40 | [UNRELATED - 3D CAD modeling] I will do 3d cad design and 3d product modeling in solidworks | asuadesigns | Level 1 | 4.9 | 716 | 100 |  |  | https://www.fiverr.com/asuadesigns/do-3d-cad-modeling-photo-realistic-rendering-and-2d-drawing |

### Phase 2 — gig-detail pages (10 of 10)

**1. I will build model context protocol mcp server for claude, chatgpt, cursor** — [ahmad_raza47 (Ahmad Raza)](https://www.fiverr.com/ahmad_raza47/build-custom-mcp-server-to-connect-your-data-and-apis-to-ai-agent)
- Level: Level 2 | Rating: 5.0 | Reviews: 2 (gig) / 53 (seller overall, 4.9) | From: Pakistan
- Member since: Feb 2025 | Avg response: 1 hour | Last delivery: about 19 hours
- Tiers (US$): 90, 300, 800 | Delivery: 5 days (3 days +US$50), ?, ?
- Hourly rate: US$25/hr
- Description: Clear, well-articulated MCP-server pitch: 'AI assistants are powerful but blind to your data. They cannot see your database, your CRM, your APIs or your files unless you connect them. The Model Context Protocol (MCP) is how you give Claude, ChatGPT, Cursor and other AI tools secure access to your systems.' Connects Postgres/MySQL/MongoDB/Supabase, HubSpot/Salesforce/GHL, file systems. Explicitly frames MCP as 'the standard major AI providers are adopting to solve the integration problem.' Stack: Python, TypeScript, MCP SDK, FastAPI, Node.js, JSON-RPC, OAuth, Docker.
- Facets: AI engine: GPT, Grok, Claude; Programming language: C#, Java, JavaScript, Python, TypeScript, React, PyTorch, Tensorflow, Keras, Julia

**2. I will build custom ai model development outperform generic llms** — [sanyam80 (Sanyam)](https://www.fiverr.com/sanyam80/train-open-source-model-which-you-can-host-locally)
- Level: Level 1 | Rating: 5.0 | Reviews: 16 (seller overall) | From: India
- Member since: May 2020 | Avg response: 1 hour | Last delivery: 4 months
- Tiers (US$): 2,000, 4,000, 6,000 | Delivery: 21 days, ?, ?
- Hourly rate: US$50/hr
- Description: Self-hosted open-source LLM training/fine-tuning (LLaMA, Mistral, Gemma, Phi, Falcon) for privacy/cost reasons. High-ticket ($2,000-$6,000). Not Model Context Protocol work at all.
- Facets: Programming Language: Dart, Go, Java, JavaScript, Kotlin, Objective-C, PHP, Python, Swift, TypeScript
- Note: QUERY NOISE: this is 'AI model' training/fine-tuning (self-hosted LLM training), not 'Model Context Protocol' — a false-positive from the bare word 'model' in the search term, same pattern the skill flagged for other MCP-adjacent terms and consistent with the [UNRELATED] rows already noted on this term's Phase-1 gig-card table (3D modeling, financial modeling).

**3. I will create custom mcp tools powered by ai, model context protocol** — [bhaveshpamecha (Bhavesh)](https://www.fiverr.com/bhaveshpamecha/create-custom-mcp-tools-ai-solutions-powered-by-claude)
- Level: Level 1 | Rating: 5.0 | Reviews: 12 | From: India
- Orders completed: 14
- Tiers (US$): 50, 80, 120 | Delivery: 1 day, 3 days, 5 days
- Hourly rate: US$30/hr
- Description: Custom Model Context Protocol (MCP) server securely connecting Claude and other LLMs to business systems for context-aware functionality. Low-cost entry ($50-$120), fast delivery (1 day basic). Use cases: AI interacting with files/databases/documentation, task/workflow automation, insights from private data.
- Reviews quoted:
  - manuvee (Australia, 2 weeks ago, 5★): "It was great to work with Bhavesh to build a custom MCP for us that plugs into Claude. This is going to save us hundreds of hours every month."
  - igorexpt (Israel, 1 week ago, 5★): "I don't hand out praise lightly, but this freelancer absolutely earned it. What looked like a complex challenge was handled with impressive technical depth."

**4. I will build and integrate model context protocol mcp servers for you** — [asheshgoplan509 (Ashesh Goplani)](https://www.fiverr.com/asheshgoplan509/build-and-integrate-model-context-protocol-mcp-servers-for-you)
- Rating: 5.0 | Reviews: 1 (gig) / 40 (seller overall, 4.9) | From: Pakistan
- Member since: Dec 2017 | Last delivery: 8 months
- Tiers (US$): 3,000 | Delivery: 10 days
- Hourly rate: US$80/hr
- Description: Standards-compliant MCP server implementations 'per the Nov 2024 spec & SDKs', TypeScript or Python 3.12, containerized (Docker/OCI) for Kubernetes/ECS, automated tests/linting, optional IaC & CI/CD. Single-tier, high-ticket gig ($3,000) — the most technically specific/precise MCP gig description seen across all terms (references the actual protocol spec date).
- Facets: AI engine: GPT; Programming language: Python, JavaScript

**5. I will build a model context protocol mcp server for your ai app** — [keshavgargiam (Keshav G)](https://www.fiverr.com/keshavgargiam/build-a-model-context-protocol-mcp-server-for-your-ai-app)
- From: India
- Member since: Jul 2026 | Avg response: 2 hours
- Tiers (US$): 150, 450, 1,000 | Delivery: 3 days, ?, ?
- Hourly rate: not offered
- Description: Custom MCP servers connecting Claude/GPT-4/Gemini to databases/APIs/internal tools. Notably differentiates on quality: 'You get a real, spec-compliant server, not a rushed script from someone who just learned the term' — an explicit dig at low-quality competitors flooding this term, which itself is evidence of perceived market saturation/noise among sellers.
- Facets: AI engine: GPT, Gemini, Claude; Programming language: Java, JavaScript, Python, TypeScript, React
- Note: No rating/reviews — brand-new gig/seller (member since Jul 2026).

**6. I will make your saas agent ready with model context protocol mcp** — [maikel7 (Onyeka Nwokike)](https://www.fiverr.com/maikel7/make-your-saas-agent-ready-with-model-context-protocol-mcp)
- From: Nigeria
- Member since: Mar 2025
- Tiers (US$): 50, 100, 150 | Delivery: 4 days, ?, ?
- Hourly rate: not offered
- Description: Django/Python-specific MCP bridge: maps existing REST API endpoints into standard MCP tools, or builds MCP endpoints from scratch for Django apps. Strong pain-point framing: 'Traditional SaaS is dying. The next billion internet users will be AI Agents... If your SaaS only has a frontend GUI, it is invisible to them. If you only have a REST API, developers still have to write custom integration code. You need the Model Context Protocol (MCP).' Also offers 'Vibe-Code Rescue & Audits' for AI-generated codebases.
- Facets: Expertise: Security, Databases, Source control, Other; Backend framework: Django, FastAPI, Flask
- Note: No rating/reviews visible — appears to be a new/unreviewed gig despite substantive, technically specific copy.

**7. I will make model context protocol mcp, agentic ai chatbot, docker, kubernetes** — [mdbikasuzzaman (Md Bikasuzzaman)](https://www.fiverr.com/mdbikasuzzaman/do-data-science-machine-learning-projects-deep-learning)
- Level: Level 1 | Rating: 4.9 | Reviews: 14 | From: Bangladesh
- Member since: Nov 2021 | Avg response: 1 hour | Last delivery: 6 months
- Tiers (US$): 25, 35, 60 | Delivery: 3 days, ?, ?
- Hourly rate: not offered
- Description: MCP implementation for 'enhanced agent memory and reasoning', agentic AI chatbot development, Docker containerization, Kubernetes orchestration for ML deployment. Low price point ($25-$60), general ML/data-science generalist positioning.
- Facets: Programming Language: Python; Web Frameworks: Django, Flask; Desktop Frameworks: PyQt
- Note: Package tier names ('Machine Learning', 'Standard Package', 'Professional Package') are generic and don't reference MCP specifically — likely a broad ML/data-science gig template with MCP appended to the title to catch this search term.

**8. I will develop ai agents, mcp, laravel, vue, react applications** — [netflixtech (Bharat)](https://www.fiverr.com/netflixtech/develop-laravel-and-react-website)
- Level: Level 2 | Rating: 5.0 | Reviews: 84 | From: India
- Member since: Aug 2016 | Avg response: 1 hour | Last delivery: 3 weeks
- Tiers (US$): 100, 450, 800 | Delivery: 2 days, ?, ?
- Hourly rate: US$25/hr
- Description: Full-stack developer offering AI agents, MCP-based automation systems, SaaS platforms alongside general web development (Laravel/Vue/React/Node). Pain point: 'Tired of developers who overpromise and underdeliver?' Claims 10+ years experience, 450+ successful Fiverr projects, 5-star ratings. MCP is one line item among broader full-stack services, not the primary specialty.
- Facets: Programming language: PHP
- Note: STRONG REVENUE EVIDENCE: 84 reviews is among the highest review counts for any gig across all 5 target terms, though MCP is a secondary offering bundled with general full-stack web dev rather than the seller's primary specialty.

**9. I will build you an ai mcp server** — [ryancanadadev (Ryan W)](https://www.fiverr.com/ryancanadadev/build-you-an-ai-mcp-server)
- Level: Top Rated / Vetted Pro | Rating: 5.0 | Reviews: 85 (gig) / 334 (seller overall) | From: Canada
- Member since: Jan 2021 | Avg response: 7 hours | Last delivery: 1 week
- Tiers (US$): 90, 1,000, 2,000 | Delivery: 2 days, 3 days, 4 days
- Hourly rate: US$75/hr
- Description: MCP server installation/configuration service — installation, security setup, performance optimization, functionality testing, free proof-of-concept option. Large price jump from Basic ($90, install-only) to Standard ($1,000, install+secure+optimize). Positions on reliability/trust: 'The Last Developer You Ever Need To Hire.'
- Facets: AI engine: GPT, Gemini, Llama; Programming language: Java, JavaScript, PHP, Python
- Note: STRONG REVENUE EVIDENCE: 85 reviews on this specific MCP gig — one of the two highest review counts found for a genuinely on-topic MCP gig across all terms (tied closely with FuzionDev's 223 and netflixtech's 84), reinforcing that real, repeat-order revenue exists for MCP server work specifically, not just adjacent broader AI-agent services.

**10. I will build a custom mcp server for your ai agent and rag system** — [nishantwebdev (Nishant P)](https://www.fiverr.com/nishantwebdev/create-a-next-gen-mcp-server-with-typescript)
- Level: Level 1 | Rating: 5.0 | Reviews: 3 (gig) / 234 (seller overall) | From: India
- Member since: Aug 2016 | Avg response: 2 hours | Last delivery: 1 week
- Tiers (US$): 100, 200, 1,000 | Delivery: 3 days, 7 days, 14 days
- Hourly rate: US$25/hr
- Description: MCP server setup (TypeScript/Node.js/Python), AI agent tool orchestration (OpenAI/Claude/Gemini/Ollama), database/REST/GraphQL integrations, secure configs/rate-limiting/Docker deployment. Positions itself as bridging 'the gap between static models and your production data.'
- Facets: AI engine: GPT, Gemini, Claude; Programming language: JavaScript, PHP, Python, TypeScript
- Note: STRONG REVENUE EVIDENCE: seller has 234 reviews overall (10-year full-stack SaaS engineer) though only 3 specifically on this MCP gig — established seller adding MCP as a new offering onto a proven track record, distinct from brand-new sellers chasing the same keyword.


---

## python (reference niche — mature market, Phase 1 only)

**Source (page 1, relevance sort):** https://www.fiverr.com/search/gigs?query=python

**Headline count:** "21,000+ results" — read from page 1 only, per the trap in the reference doc (the string is not stable on later pages).

### Category facets

| Category | Count |
|---|---|
| Software Development | 7,400 |
| Script Development | 2,200 |
| Data Analytics | 1,900 |
| Data Scraping | 1,800 |
| Desktop Applications | 1,700 |
| Data Science & ML | 1,400 |
| Other | 1,400 |
| Web Application Development | 1,400 |
| Surveys & Research Analytics | 1,000 |
| Website Development | 900 |

### Seller-details facets

| Facet group | Value | Count |
|---|---|---|
| Seller level | Top Rated Seller | 100 |
| Seller level | Level 2 | 1,400 |
| Seller level | Level 1 | 1,400 |
| Seller level | New Seller | 18,000 |
| Hourly rate | Offers hourly rates (New) | 2,900 |
| Seller type | Agency | 30 |
| Seller availability | Online Now | 1,000 |
| Seller speaks (top 4 of 29) | English | 15,000 |
| Seller speaks (top 4 of 29) | Urdu | 5,000 |
| Seller speaks (top 4 of 29) | Hindi | 2,800 |
| Seller speaks (top 4 of 29) | Arabic | 1,300 |
| Seller lives in (top 4 of 149) | United States | 1,100 |
| Seller lives in (top 4 of 149) | United Kingdom | 600 |
| Seller lives in (top 4 of 149) | Canada | 90 |
| Seller lives in (top 4 of 149) | South Korea | 10 |

### Gig cards (page 1, 52 distinct of 48 slots)

| # | Title | Seller | Level | Rating | Reviews | Price (from, US$) | Fiverr's Choice | Video consult | URL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | I will coding python java cpp web database automation bot programming project developer | python2020 | New Seller (no badge) |  |  | 25 | Yes |  | https://www.fiverr.com/python2020/be-java-python-cpp-c-data-scraping-extraction-bot-programming-project-developer |
| 2 | I will create python bots, scripts,automate jobs | samridhsrivasta | New Seller (no badge) |  |  | 50 | Yes | Yes | https://www.fiverr.com/samridhsrivasta/create-python-bots-scripts-automate-jobs |
| 3 | I will create bot , automate job, scripts in python , python project | cristiancindrea | Level 2 |  |  | 60 | Yes |  | https://www.fiverr.com/cristiancindrea/create-bots-automate-jobs-web-scraping-scripts-in-python |
| 4 | I will build custom python programs, scripts, and desktop applications | jasoncrowe | New Seller (no badge) |  |  | 300 | Yes | Yes | https://www.fiverr.com/jasoncrowe/create-custom-python-program |
| 5 | I will create python based ai and machine learning solutions | asadmehar311 | Level 2 | 5.0 | 1 | 150 |  |  | https://www.fiverr.com/asadmehar311/create-python-based-ai-and-machine-learning-solutions |
| 6 | I will build a python desktop app to automate your business workflow | awaismaz | Level 2 | 4.9 | 7 | 150 |  | Yes | https://www.fiverr.com/awaismaz/develop-custom-python-gui-desktop-apps-with-pyqt |
| 7 | I will build a custom python desktop application for windows, mac, or linux | adilonam | Level 2 | 4.4 | 7 | 100 |  | Yes | https://www.fiverr.com/adilonam/automate-document-workflows-for-law-accounting-or-real-estate-firms |
| 8 | I will build python automation script, web scraper, and bot for your business | anooppatel1 | Level 2 | 4.8 | 28 | 150 |  |  | https://www.fiverr.com/anooppatel1/make-scraping-and-automation-script-with-python |
| 9 | I will debug, fix and improve your python code | salvatoretosti | Vetted Pro | 5.0 | 23 | 120 |  |  | https://www.fiverr.com/salvatoretosti/improve-your-python-code |
| 10 | I will code python applications, programs, and scripts for you | samridhsrivasta | New Seller (no badge) | 5.0 | 557 | 25 |  | Yes | https://www.fiverr.com/samridhsrivasta/write-python-programming-assignments |
| 11 | I will do anything in python | jonathanselman | New Seller (no badge) | 5.0 | 6 | 100 |  |  | https://www.fiverr.com/jonathanselman/do-anything-in-python |
| 12 | I will do auto purchase bot, auto buying bot on any webiste with python | kgojhih | Level 2 | 5.0 | 8 | 15 |  | Yes | https://www.fiverr.com/kgojhih/do-auto-purchase-bot-auto-buying-bot-on-any-webiste-with-python |
| 13 | I will develop custom windows desktop software application in c, python or java | salman_ameer | Level 2 |  |  | 1,000 |  | Yes | https://www.fiverr.com/salman_ameer/develop-custom-windows-desktop-software-application-in-c-python-or-java |
| 14 | I will develop python programs, design algorithms and custom scripts | malaikasheik966 | Level 2 | 5.0 | 80 | 50 |  | Yes | https://www.fiverr.com/malaikasheik966/publish-your-app-on-google-play-store |
| 15 | I will develop python applications or scripts for your needs | binarysculptor | Level 2 | 4.8 | 40 | 50 |  | Yes | https://www.fiverr.com/binarysculptor/make-application-programming-in-python |
| 16 | I will automate repetitive tasks, excel, and business processes using python rpa | abrar_h_ | Level 2 | 4.9 | 24 | 95 |  | Yes | https://www.fiverr.com/abrar_h_/automate-repetitive-tasks-excel-and-business-processes-using-python-rpa |
| 17 | I will tutor and teach you python, beginner to advanced USA | botechcode | Level 2 | 5.0 | 459 | 30 |  |  | https://www.fiverr.com/botechcode/teach-python-beginner-to-advanced |
| 18 | I will develop python scripts, automation, gui, coding, python, assignment, scraping | ayeshamirza2913 | Level 2 | 5.0 | 4 | 10 |  |  | https://www.fiverr.com/ayeshamirza2913/develop-python-scripts-automation-and-gui-apps-for-your-project |
| 19 | I will create web automation bot in 4 hours using python selenium | pk_creations | Level 1 | 4.9 | 34 | 30 |  |  | https://www.fiverr.com/pk_creations/create-web-automation-bot-in-4-hours-using-python-selenium |
| 20 | I will develop custom python scripts, applications and automation projects | badrooxe | New Seller (no badge) |  |  | 50 |  |  | https://www.fiverr.com/badrooxe/develop-custom-python-scripts-projects-and-tasks |
| 21 | I will code python programs, scripts, coding tasks | garurprani | New Seller (no badge) | 4.9 | 5 | 10 |  |  | https://www.fiverr.com/garurprani/make-any-type-of-python-script |
| 22 | I will do python jobs, ,automation,gui apps , scripts | shahroz_dhillon | New Seller (no badge) | 3.7 | 49 | 30 |  |  | https://www.fiverr.com/shahroz_dhillon/python-related-jobs-scripts |
| 23 | I will professionally code your python projects | trainedpro | New Seller (no badge) |  |  | 30 |  |  | https://www.fiverr.com/trainedpro/code-your-python-projects |
| 24 | I will develop computer vision and deep learning solutions in python | aiwithamar | New Seller (no badge) | 5.0 | 1 | 20 |  |  | https://www.fiverr.com/aiwithamar/develop-computer-vision-and-deep-learning-solutions-in-pytorch |
| 25 | I will do data scraping, automate job, scripts in python, python project | kazim12345 | Level 2 | 4.9 | 6 | 55 |  |  | https://www.fiverr.com/kazim12345/create-bot-automate-job-scripts-in-python-python-project |
| 26 | I will script java python bot c sql database coding programming project developer coder | ali_zain123 | Level 2 | 4.9 | 308 | 25 |  |  | https://www.fiverr.com/ali_zain123/gui-python-java-cpp-sql-database-programming-assignment-task-project |
| 27 | I will create custom python automation and web scraping scripts | techprogram9991 | Level 1 | 4.7 | 54 | 50 |  |  | https://www.fiverr.com/techprogram9991/code-c-sharp-and-javascript-programs-tasks-and-project |
| 28 | I will code python softwares, applications and scripts | damozy_design | Level 2 | 5.0 | 15 | 50 |  | Yes | https://www.fiverr.com/damozy_design/design-and-develop-all-kinds-of-website-using-html-css-javascript-django |
| 29 | I will do python projects, scripts, automation and data analysis | pyanddatapro | Level 1 | 4.5 | 2 | 10 |  |  | https://www.fiverr.com/pyanddatapro/be-your-dedicated-python-developer-and-coder |
| 30 | I will do perfect python code in artificial intelligence and machine learning projects | ar_rehman7886 | Level 2 | 5.0 | 15 | 50 |  |  | https://www.fiverr.com/ar_rehman7886/do-machine-learning-projects |
| 31 | I will do data analysis and interpretation report by spss analysis,r , python excel | nemo0088 | Level 1 | 4.8 | 15 | 5 |  |  | https://www.fiverr.com/nemo0088/do-data-analysis-and-interpretation-report-by-spss-analysis-r-python-excel |
| 32 | I will do machine learning, data science and python tasks | mr_taha_saqib | Level 2 | 4.7 | 3 | 40 |  | Yes | https://www.fiverr.com/mr_taha_saqib/perform-data-science-and-data-analysis-with-python |
| 33 | I will do machine learning ,deep learning ,nlp ,data analysis projects in python,r | ai_eng_ehtisham | Level 2 | 5.0 | 20 | 10 |  |  | https://www.fiverr.com/ai_eng_ehtisham/do-machine-learning-nlp-data-analysis-projects-in-python-r |
| 34 | I will do deep learning, data science and machine learning python | mxneebb | Level 1 | 5.0 | 4 | 20 |  |  | https://www.fiverr.com/mxneebb/develop-ai-chatbots-machine-learning-and-deep-learning-projects-using-python |
| 35 | I will do machine learning data science nlp kaggle python ai automation projects | shan_004 | New Seller (no badge) | 5.0 | 5 | 20 |  |  | https://www.fiverr.com/shan_004/do-machine-learning-data-science-nlp-and-kaggle-projects-in-python |
| 36 | Our agency will be your expert python developer for web app development | agencies/kretoss | Vetted Pro | 5.0 | 27 | 150 |  | Yes | https://www.fiverr.com/ramani007/develop-custom-web-apps-with-python-django-and-flask-will-also-create-apis |
| 37 | I will do python cpp java c tasks and projects | dev_hamzakhan | Level 1 | 5.0 | 2 | 20 |  |  | https://www.fiverr.com/dev_hamzakhan/do-python-cpp-java-c-tasks-and-projects |
| 38 | I will do python scripting, coding, automation task, web scraping | haider_ali03210 | Level 2 | 4.9 | 79 | 5 |  |  | https://www.fiverr.com/haider_ali03210/python-scripting-coding-web-scraping-and-web-automation |
| 39 | I will do python automation, web scraping and api integration | hafizaqibg | Level 2 | 4.8 | 16 | 60 |  | Yes | https://www.fiverr.com/hafizaqibg/fix-debug-and-write-python-2-python-3-script |
| 40 | I will do python programing projects,tasks and software developing | hannahbaker859 | Level 2 | 4.8 | 156 | 25 |  |  | https://www.fiverr.com/hannahbaker859/do-python-programing-projects-tasks-and-software-developing |
| 41 | I will be your python developer custom software programmer and automation expert | abdulawan989 | Level 2 | 4.9 | 27 | 40 |  | Yes | https://www.fiverr.com/abdulawan989/be-your-python-javascript-c-plus-plus-and-java-php-github-programmer |
| 42 | I will design scalable etl pipelines, data workflows and automation in python | mhamzaanwar1 | Vetted Pro | 5.0 | 3 | 150 |  | Yes | https://www.fiverr.com/mhamzaanwar1/design-scalable-etl-pipelines-data-workflows-and-automation-in-python |
| 43 | I will teach python programming with real world projects and 1 on 1 mentoring | akshayneekhra02 | New Seller (no badge) |  |  | 5 |  |  | https://www.fiverr.com/akshayneekhra02/teach-python-programming-with-real-world-projects-and-1-on-1-mentoring-4dc0 |
| 44 | I will do task of python pandas numpy matplotlib jupyter opencv ai | palwashaali124 | Level 2 | 4.8 | 17 | 10 |  | Yes | https://www.fiverr.com/palwashaali124/do-task-of-python-pandas-numpy-matplotlib-jupyter-opencv-ai |
| 45 | I will computer science assigned, report writing, java, cpp python programming project | salman_757 | Level 2 | 4.8 | 47 | 15 |  |  | https://www.fiverr.com/salman_757/design-custom-electrical-pcb-boards-circuit-schematic-in-altium-eagle-kicad |
| 46 | I will ai and n8n automation, n8n workflows, python programming modern websites and app | expertsattu892 | Level 2 | 5.0 | 70 | 50 |  |  | https://www.fiverr.com/expertsattu892/do-java-python-programming-flutter-html-css-javascript-projects-apps |
| 47 | I will do machine learning and data science python projects | kash_develop | Level 1 | 5.0 | 13 | 40 |  |  | https://www.fiverr.com/kash_develop/do-machine-learning-and-deep-learning-python-projects |
| 48 | I will assist you in python coding and physics problems | mohsincsc1 | New Seller (no badge) | 4.1 | 3 | 10 |  |  | https://www.fiverr.com/mohsincsc1/be-your-best-physics-tutor-and-python-expert |
| 49 | I will do custom desktop application development python gui tkinter pyqt | zaidbinharis293 | Level 2 | 4.9 | 7 | 50 |  |  | https://www.fiverr.com/zaidbinharis293/build-a-desktop-app-for-windows-with-pyqt-kivy-and-tkinter |
| 50 | I will provide python programming tasks and software development | saiflive | Level 1 | 5.0 | 57 | 100 |  |  | https://www.fiverr.com/saiflive/provide-help-in-python-programming-solutions |
| 51 | I will build desktop software with ai and python for windows | mhasssanit | Level 1 | 4.7 | 25 | 100 |  |  | https://www.fiverr.com/mhasssanit/do-assembly-language-projects-for-all-architectures |
| 52 | I will script java python bot c cpp sql database coding programming project developer | anaswaheed909 | Level 2 | 5.0 | 1 | 100 |  | Yes | https://www.fiverr.com/anaswaheed909/script-java-python-bot-c-cpp-sql-database-coding-programming-project-developer |

---

## claude code (reference niche — emerging market, Phase 1 only)

**Source (page 1, relevance sort):** https://www.fiverr.com/search/gigs?query=claude%20code

**Headline count:** "3,400+ results" — read from page 1 only, per the trap in the reference doc (the string is not stable on later pages).

### Category facets

| Category | Count |
|---|---|
| AI Technology Consulting | 1,200 |
| Software Development | 600 |
| Automations & Agents | 500 |
| Development & MVP | 300 |
| AI Integrations | 200 |
| AI Websites & Software | 200 |
| Troubleshooting & Improvements | 100 |
| AI Implementation & Deployment | 100 |
| Web Application Development | 50 |
| Online Coding Lessons | 20 |

### Seller-details facets

| Facet group | Value | Count |
|---|---|---|
| Seller level | Top Rated Seller | 20 |
| Seller level | Level 2 | 200 |
| Seller level | Level 1 | 200 |
| Seller level | New Seller | 2,900 |
| Hourly rate | Offers hourly rates (New) | 400 |
| Seller type | Agency | 10 |
| Seller availability | Online Now | 400 |
| Seller speaks (top 4 of 31) | English | 1,900 |
| Seller speaks (top 4 of 31) | Arabic | 200 |
| Seller speaks (top 4 of 31) | Urdu | 200 |
| Seller speaks (top 4 of 31) | Hindi | 100 |
| Seller lives in (top 4 of 68) | United Kingdom | 700 |
| Seller lives in (top 4 of 68) | United States | 500 |
| Seller lives in (top 4 of 68) | Canada | 50 |
| Seller lives in (top 4 of 68) | Afghanistan | 1 |

### Gig cards (page 1, 45 distinct of 48 slots)

| # | Title | Seller | Level | Rating | Reviews | Price (from, US$) | Fiverr's Choice | Video consult | URL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | I will be your claude code expert for ai websites, ai apps, saas, mvp, design, skill | jasper_flow | Level 1 | 5.0 | 12 | 50 |  |  | https://www.fiverr.com/jasper_flow/elevate-your-flutterflow-app-with-custom-widgets-actions-and-functions |
| 2 | I will be your claude code expert, ai agent developer | atishay_jn | Level 1 | 4.9 | 4 | 200 |  |  | https://www.fiverr.com/atishay_jn/be-your-claude-code-expert-for-ai-assisted-development-projects |
| 3 | I will setup claude code claude cowork cluade ai agent claude fable 5 expert | collinsopeyemi | Level 2 | 5.0 | 1 | 20 |  | Yes | https://www.fiverr.com/collinsopeyemi/setup-claude-code-cluade-ai-agent-claude-fable-5-claude-integrate-ai-automation |
| 4 | I will claude code shopify claude ai website claude mcp API claude coworking claude pro | adebolaakins | Level 2 | 5.0 | 1 | 50 |  |  | https://www.fiverr.com/adebolaakins/claude-code-claude-ai-claude-mcp-api-claude-coworking-claude-pro-claude-code-fix |
| 5 | I will teach you ai agents vibe coding claude code python nextjs and javascript | muhammadhama662 | New Seller (no badge) | 4.9 | 271 | 30 | Yes | Yes | https://www.fiverr.com/muhammadhama662/teach-you-java-script-react-react-native-node-docker |
| 6 | I will do claude code claude coded app claude cowork claude ai agent claude automation | ibraheem_brands | Level 1 | 5.0 | 10 | 30 |  |  | https://www.fiverr.com/ibraheem_brands/setup-install-open-claw-locally-on-vps-automate-with-open-claw-and-open-claw-ai |
| 7 | I will claude code setup, claude ai agents, coded apps, claude cowork, ai automation | dev_buldr | Level 1 | 5.0 | 9 | 45 |  |  | https://www.fiverr.com/dev_buldr/teach-you-and-team-how-to-use-claude-code-ai-claude-tutor-claude-ai-trainer |
| 8 | I will teach you how to use claude code ai | engnr_saad | Level 2 | 4.9 | 19 | 25 |  | Yes | https://www.fiverr.com/engnr_saad/teach-you-to-build-real-projects-using-claude-code-and-ai-coding-agents |
| 9 | I will do claude coded app claude cowork claude code claude ai agent claude automation | eyiaro_fav | Level 2 | 5.0 | 16 | 25 |  |  | https://www.fiverr.com/eyiaro_fav/setup-open-claw-open-claw-tutorial-open-claw-fix-clawdbot-setup-open-claw-tutor |
| 10 | I will be your claude code expert tutor for vibe coding ai | fahad_ziaa | Level 2 | 4.8 | 22 | 30 |  |  | https://www.fiverr.com/fahad_ziaa/be-tutor-for-machine-learning-ai-agents-and-automation-with-vibe-coding |
| 11 | I will claude design claude pro open claw setup claude code design expert claude cowork | elizzy57 | New Seller (no badge) | 5.0 | 3 | 40 |  |  | https://www.fiverr.com/elizzy57/claude-design-claude-pro-open-claw-setup-claude-code-design-expert-claude-cowork |
| 12 | I will help you to connect claude code with your software for ai automation prompts | bakhtali1 | Level 1 | 5.0 | 12 | 150 |  |  | https://www.fiverr.com/bakhtali1/help-you-to-connect-claude-code-with-your-software-for-ai-automation-prompts |
| 13 | I will onboard your company to claude ,cowork and code with workflows and integrations | gachengomarugu | Level 2 | 5.0 | 5 | 500 |  |  | https://www.fiverr.com/gachengomarugu/create-an-ai-chatbot-for-your-business-using-chatgpt-openai-and-manychat |
| 14 | I will connect claude code to gohighlevel claude ai integration claude cowork to slack | dian_jane | Level 2 | 5.0 | 3 | 15 |  | Yes | https://www.fiverr.com/dian_jane/build-n8n-youtube-automation-and-n8n-linkedin-automation-workflows |
| 15 | I will provide expert claude code consulting | creat_ivecopy | Level 2 | 5.0 | 1 | 100 |  |  | https://www.fiverr.com/creat_ivecopy/provide-expert-claude-code-consulting |
| 16 | I will be your claude code expert for ai assisted projects | yassir_01 | Level 2 | 5.0 | 12 | 100 |  |  | https://www.fiverr.com/yassir_01/use-my-ai-script-to-automate-your-wordpress-website |
| 17 | I will be your claude code tutor, claude training, and claude ai expert | khanaisolutions | Level 1 | 5.0 | 13 | 15 |  |  | https://www.fiverr.com/khanaisolutions/be-your-claude-code-tutor-claude-training-and-claude-ai-expert |
| 18 | I will claude code setup claude ai agent, claude website claude cowork ai automation | aus_pelumi | Level 1 | 5.0 | 1 | 10 |  |  | https://www.fiverr.com/aus_pelumi/claude-code-setup-claude-ai-agent-claude-websie-claude-cowork-ai-automation |
| 19 | I will claude cowork claude code trainer claude ai code mentor claude code setup help | ola_ik | New Seller (no badge) | 5.0 | 4 | 50 |  |  | https://www.fiverr.com/ola_ik/provide-claude-code-setup-and-claude-cowork-training-for-non-technical-teams |
| 20 | I will setup claude ai claude code claude web app claude cowork claude website claude | emmanuelluke727 | New Seller (no badge) | 5.0 | 2 | 30 |  |  | https://www.fiverr.com/emmanuelluke727/provide-20-testers-app-testing-for-google-play-app-close-testing-for-14-days |
| 21 | I will claude website redesign claude agent claude code fix claude ai claude automation | blessingspri456 | Level 2 |  |  | 30 |  |  | https://www.fiverr.com/blessingspri456/set-up-open-claw-claude-code-cowork-ai-agent-system-hermes-mac-mini-automation |
| 22 | I will be claude code expert claude website developer claude code tutor cowork setup | david_a01 | Level 2 | 5.0 | 1 | 20 |  | Yes | https://www.fiverr.com/david_a01/be-claude-code-expert-claude-website-developer-claude-code-tutor-cowork-setup |
| 23 | I will teach you ai assisted development with claude, build your app in one session | squirrelrun | Level 1 | 5.0 | 2 | 115 |  |  | https://www.fiverr.com/squirrelrun/teach-you-how-to-build-a-desktop-app-with-claude-code |
| 24 | I will claude code expert claude cowork claude ai agent claude coded app claude skill | dami2dami | New Seller (no badge) | 5.0 | 3 | 5 |  |  | https://www.fiverr.com/dami2dami/do-claude-code-automation-fix-claude-cowork-claude-code-setup-claude-ai-agent |
| 25 | I will expert claude ai developer integrate automate claude website claude code tutor | robl_deves | Level 1 | 5.0 | 3 | 30 |  |  | https://www.fiverr.com/robl_deves/expert-claude-ai-developer-integrate-automate-claude-website-claude-code-tutor |
| 26 | I will build claude code cdande ai expert fix claude cowork skill claude app | olusola_33 | Level 1 |  |  | 15 |  |  | https://www.fiverr.com/olusola_33/build-claude-code-cdande-ai-expert-fix-claude-cowork-skill-claude-app |
| 27 | I will claude code setup ai agent vibe coding web app open claw software developer mcp | hope_jack2 | Level 1 | 5.0 | 1 | 40 |  |  | https://www.fiverr.com/hope_jack2/claude-code-setup-ai-agent-vibe-coding-web-app-open-claw-software-developer-mcp |
| 28 | I will do claude code, claude coded app, claude cowork shopify claude automation | jacob12312 | New Seller (no badge) | 5.0 | 3 | 20 |  |  | https://www.fiverr.com/jacob12312/do-claude-code-claude-coded-app-claude-cowork-for-you |
| 29 | I will claude code claude ai agent claude webapp claude website design claude workflows | ttechysolution | New Seller (no badge) | 5.0 | 1 | 30 |  |  | https://www.fiverr.com/ttechysolution/claude-code-claude-ai-agent-claude-webapp-claude-website-design-claude-workflows |
| 30 | I will claude code claude ai agent claude tradingview claude webapp claude api plugin | mariamexcel | New Seller (no badge) |  |  | 20 |  |  | https://www.fiverr.com/mariamexcel/claude-code-claude-ai-agent-claude-automation-claude-webapp-claude-api-integrate |
| 31 | I will build claude code claudedesign claude to gohighlevel claude wordpress claude ai | moyosore_j | New Seller (no badge) |  |  | 5 |  |  | https://www.fiverr.com/moyosore_j/build-claude-code-claude-design-claude-to-gohighlevel-claude-wordpress-claude-ai |
| 32 | I will debug claude code claude pro claude coworker claude agent claude website design | rejoicejohn149 | New Seller (no badge) |  |  | 30 |  |  | https://www.fiverr.com/rejoicejohn149/debug-claude-code-claude-pro-claude-coworker-claude-agent-claude-website-design |
| 33 | I will claude cowork claude code claude consultant claude setup claudedesign website | lily07_designs | New Seller (no badge) |  |  | 5 |  |  | https://www.fiverr.com/lily07_designs/claude-cowork-claude-setup-claude-consultant-claude-trainer-claudedesign-website |
| 34 | I will claude code claude expert claude cowork installing claude mcp API claude skill | alexisbrooklin | New Seller (no badge) |  |  | 30 |  |  | https://www.fiverr.com/alexisbrooklin/claude-code-claude-expert-claude-cowork-installing-claude-mcp-api-claude-skill |
| 35 | I will build claude code ai agents, claude coded app, claude automation expert | paulsmith097 | New Seller (no badge) |  |  | 20 |  |  | https://www.fiverr.com/paulsmith097/build-claude-code-ai-agents-claude-coded-app-claude-automation-expert |
| 36 | I will teach you how to use claude code ai | chrisnowlan | Level 2 | 5.0 | 20 | 150 |  | Yes | https://www.fiverr.com/chrisnowlan/teach-and-help-you-learn-python |
| 37 | I will be your claude code expert for website claude code pro ai coworking claude ai | dinesh0012 | Level 2 |  |  | 50 |  | Yes | https://www.fiverr.com/dinesh0012/do-ai-mobile-app-and-web-apps-vibe-coding-lovable-replit-bolt-ai-app-developer |
| 38 | I will claude website design claude code claude animated website claude api integration | daniel_ayomi001 | Level 1 |  |  | 10 |  |  | https://www.fiverr.com/daniel_ayomi001/claude-website-design-claude-code-claude-animated-website-claude-api-integration |
| 39 | I will claude video editing claude website claude code claude developer claude cowork | richmilly4131 | New Seller (no badge) |  |  | 10 |  |  | https://www.fiverr.com/richmilly4131/claude-video-editing-claude-website-claude-code-claude-developer-claude-cowork |
| 40 | I will teach claude, claude code, website, cowork, shopify | thoneey89 | New Seller (no badge) | 5.0 | 3 | 10 |  |  | https://www.fiverr.com/thoneey89/shopify-claude-code-claude-cowork-website-v0-cursur-ai-claude-design-automation |
| 41 | I will claude code setup claude cowork claude ai agent claude automation coded app | seyebigpro0090 | New Seller (no badge) |  |  | 10 |  |  | https://www.fiverr.com/seyebigpro0090/automate-your-business-with-taskmagic-and-zerowork |
| 42 | I will claude code build website claude code automate daily tasks claude code setup | gericolman | Level 1 |  |  | 80 |  |  | https://www.fiverr.com/gericolman/automate-your-desktop-tasks-using-claude-cowork-so-you-save-hours-every-week |
| 43 | I will be your claude code full stack developer claude cowork claude ai claude agent | olapademma | Level 1 |  |  | 20 |  |  | https://www.fiverr.com/olapademma/build-claude-code-agentic-workflows-claude-cowork-claude-ai-claude-agent |
| 44 | I will claude code claude cowork expert claude fable5 claude ai agent open claw setup | light_zebra | Level 2 | 5.0 | 12 | 15 |  | Yes | https://www.fiverr.com/light_zebra/made-com-automation-n8n-automation-make-com-n8n-api-integration |
| 45 | I will build claude code fix claude cowork claude API make com automation n8n expert | james_willi01 | Level 2 | 4.9 | 6 | 15 |  |  | https://www.fiverr.com/james_willi01/setup-n8n-youtube-automation-n8n-automation-fix-n8n-tutor-n8n-ai-agent-made-com |

---

