# Freelancer.com — Demand-Side Data: AI Agent Harness / CLI Tools & MCP Server Development

**Scan date:** 2026-08-16
**Source script:** `/home/siusiu/.claude/skills/freelance-market-scan/scripts/freelancer_api.py`
**Reference doc:** `/home/siusiu/.claude/skills/freelance-market-scan/references/freelancer-com.md`
**Method:** Freelancer.com's open, unauthenticated REST API (`https://www.freelancer.com/api/projects/0.1/`). `active_total` is a rolling ~7-day window (projects expire after their bid period), not a lifetime total. All calls throttled to the script's built-in 1s minimum interval; no concurrency added.

## Reference-skill breakdown (recon baseline vs. live re-measure)

Both queried explicitly **by numeric skill id** (not by name) to avoid resolution ambiguity, per instructions.

| Skill (id) | Recon baseline (active/7d/24h) | Live (active/7d/24h) | Live velocity (24h/active) | Source URL (active_total) |
|---|---|---|---|---|
| python (13) | 212 / 206 / 29 | 212 / 203 / 29 | 13.68% | https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=13 |
| claude_code (3159) | 5 / 5 / 3 | 5 / 5 / 3 | 60.00% | https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3159 |

Note: python drifted from 212 active (recon) to 212 active (live) — within normal churn given the rolling-window nature of "active". claude_code stayed close to baseline (5 active vs recon's 5).

## Platform-wide stats (market-wide denominators)

- Source (24h volume): https://www.freelancer.com/ajax/count-24h.php
- Source (general vars): https://www.freelancer.com/ajax/_general_vars.php
- Source (active, all skills): https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1

- **Registered users:** 89,531,792
- **Users online right now:** 37,886
- **Total projects posted (all time):** 25,782,309
- **Projects posted in last 24h (all skills, regardless of current state):** 1,688
- **New users in last 24h:** 12,173
- **Currently-active projects, all skills (rolling ~7d window):** 6,046

## Term resolution log

The skill matcher (`freelancer_api.py skills <term>`) does a plain substring match on the lowercased phrase (spaces kept, hyphens→underscores) against skill `name` and `seo_url`. It does **not** do word-overlap matching, so multi-word phrases that don't appear verbatim in any single skill name/seo_url resolve to zero.

### 1. "mcp server"
- Direct phrase match: **0 results** (query: `python3 freelancer_api.py skills "mcp server" --json`, source `https://www.freelancer.com/api/projects/0.1/jobs/`).
- Word-split retry: `"mcp"` → resolved to **Model Context Protocol (MCP)**, id **3104** (same skill as term 2 below — deduped, not double-counted).
- Word-split retry: `"server"` → matched **many unrelated skills** (Windows Server id 358, VPS/"Virtual Private Server" id 568, Microsoft SQL Server id 695, SSIS id 1099, generic "Server" id 1257, and more) — none specific to "MCP server" as a concept. This branch is logged as **not a usable match**; it is excluded from demand/project analysis to avoid conflating generic server-administration demand with MCP-server-development demand.
- **Net resolution: id 3104**, via word-split only, not via the phrase itself.

### 2. "model context protocol"
- Direct phrase match: **resolved cleanly**, 1 hit: **Model Context Protocol (MCP)**, id **3104**, category Artificial Intelligence.
- Source: `https://www.freelancer.com/api/projects/0.1/jobs/` (query `python3 freelancer_api.py skills "model context protocol" --json`)

### 3. "ai agent development"
- Direct phrase match: **0 results** (source `https://www.freelancer.com/api/projects/0.1/jobs/`).
- Word-split retries (as prescribed by task):
  - `"ai_development"` → **AI Development**, id **2986** ✅
  - `"autonomous_ai"` → **Autonomous AI**, id **2801** ✅
  - `"ai_agent"` → **AI Agents**, id **3028**, AND **AI Agent Swarms**, id **3106** ✅ (2 hits)
  - `"agent_development"` → **0 results**
- **Net resolution: 4 distinct skill ids** — 2986, 2801, 3028, 3106 — all in the Artificial Intelligence category, treated as the closest real skill tags for "ai agent development" since no single skill tag covers that exact phrase.

### 4. "claude code"
- Direct phrase match: **resolved cleanly**, 1 hit: **Claude Code**, id **3159**, category Artificial Intelligence.
- Source: `https://www.freelancer.com/api/projects/0.1/jobs/` (query `python3 freelancer_api.py skills "claude code" --json`)

**Summary: all 4 term phrasings resolved to at least one real skill id.** None truly failed (zero results even after word-splitting), so the §6.1 free-text `query=` fallback was not needed for any term.

## Per-skill demand + full project enumeration

### Model Context Protocol (MCP) (id 3104)
**Matched term(s):** "mcp server" (via word-split "mcp") and "model context protocol" (direct)

**Demand:**
- Active total: **1** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3104
- Posted last 7 days: **1** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3104&from_time=1786269648
- Posted last 24h: **0** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3104&from_time=1786788048
- Velocity ratio (24h/active_total): **0.00%**

**Project enumeration** — `projects <id> --limit 100 --json`, source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=100&jobs%5B%5D=3104&job_details=true&full_description=true
- Records captured: **1** (active_total at demand-query time was 1; small drift between the two calls is expected — the API is live and each call runs ~1s apart per the script's built-in throttle, so projects can post/expire in between).
- `active_total` ≤ 100, so `--limit 100` is expected to capture the full active set (no `offset` param exists on this CLI's `projects` command, so full enumeration beyond 100 would not be possible, but that ceiling was not hit here).

| # | Title | Budget | Currency | Bids | Submitted (UTC) | Skill tags | URL |
|---|---|---|---|---|---|---|---|
| 1 | Backend .NET AI Integration | 30.0-250.0 | USD | 125 | 2026-08-13 20:27 | .NET, C# Programming, Software Architecture, ASP.NET, Microsoft SQL Server, Backend Development, .NET Core, API Development, Model Context Protocol (MCP), AI Integration | https://www.freelancer.com/projects/dot-net-core/Backend-NET-Integration |


### Claude Code (id 3159)
**Matched term(s):** "claude code" (direct)

**Demand:**
- Active total: **5** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3159
- Posted last 7 days: **5** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3159&from_time=1786269651
- Posted last 24h: **3** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3159&from_time=1786788051
- Velocity ratio (24h/active_total): **60.00%**

**Project enumeration** — `projects <id> --limit 100 --json`, source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=100&jobs%5B%5D=3159&job_details=true&full_description=true
- Records captured: **4** (active_total at demand-query time was 5; small drift between the two calls is expected — the API is live and each call runs ~1s apart per the script's built-in throttle, so projects can post/expire in between).
- `active_total` ≤ 100, so `--limit 100` is expected to capture the full active set (no `offset` param exists on this CLI's `projects` command, so full enumeration beyond 100 would not be possible, but that ceiling was not hit here).

| # | Title | Budget | Currency | Bids | Submitted (UTC) | Skill tags | URL |
|---|---|---|---|---|---|---|---|
| 1 | Vibe Coder and Rapid GitHub Coding Assistance | 600.0-1500.0 | INR | 12 | 2026-08-16 09:01 | Agile Development, Debugging, Software Development, Backend Development, Continuous Integration, GitHub, OpenAI Codex, AI Development, Vibe Coding, Claude Code | https://www.freelancer.com/projects/github/Vibe-Coder-Rapid-GitHub-Coding |
| 2 | Next.js Backend Refactor Expert Needed | 250.0-750.0 | USD | 146 | 2026-08-15 18:11 | Website Design, Web Security, Stripe, Web Development, Full Stack Development, GitHub, Next.js, Claude (Anthropic), Claude Code, Supabase | https://www.freelancer.com/projects/claude/Next-Backend-Refactor-Expert-Needed |
| 3 | WhatsApp AI Posting Automation | 12500.0-37500.0 | INR | 80 | 2026-08-15 10:04 | Python, Node.js, Automation, B2B Marketing, API Integration, Prompt Engineering, AI Chatbot Development, AI Content Creation, Claude (Anthropic), Claude Code | https://www.freelancer.com/projects/ai-chatbot-development/WhatsApp-Posting-Automation |
| 4 | Desarrollador React TS + SQL con experiencia real usando Claude Code — trabajo por proyecto | 250.0-750.0 | USD | 266 | 2026-08-11 17:40 | JavaScript, SQL, Software Development, React.js, Web Development, Frontend Development, Claude Code | https://www.freelancer.com/projects/react-js/Desarrollador-React-SQL-con-experiencia |


### AI Development (id 2986)
**Matched term(s):** "ai agent development" (via word-split "ai_development")

**Demand:**
- Active total: **60** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=2986
- Posted last 7 days: **57** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=2986&from_time=1786269655
- Posted last 24h: **11** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=2986&from_time=1786788055
- Velocity ratio (24h/active_total): **18.33%**

**Project enumeration** — `projects <id> --limit 100 --json`, source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=100&jobs%5B%5D=2986&job_details=true&full_description=true
- Records captured: **60** (active_total at demand-query time was 60; small drift between the two calls is expected — the API is live and each call runs ~1s apart per the script's built-in throttle, so projects can post/expire in between).
- `active_total` ≤ 100, so `--limit 100` is expected to capture the full active set (no `offset` param exists on this CLI's `projects` command, so full enumeration beyond 100 would not be possible, but that ceiling was not hit here).

| # | Title | Budget | Currency | Bids | Submitted (UTC) | Skill tags | URL |
|---|---|---|---|---|---|---|---|
| 1 | Vibe Coder and Rapid GitHub Coding Assistance | 600.0-1500.0 | INR | 12 | 2026-08-16 09:01 | Agile Development, Debugging, Software Development, Backend Development, Continuous Integration, GitHub, OpenAI Codex, AI Development, Vibe Coding, Claude Code | https://www.freelancer.com/projects/github/Vibe-Coder-Rapid-GitHub-Coding |
| 2 | AI Commodity Intelligence Platform Creation | 30.0-250.0 | USD | 51 | 2026-08-16 08:40 | Python, PostgreSQL, Risk Management, SQLite, Data Visualization, Anomaly Detection, API Development, OpenAI Codex, Streamlit, AI Development | https://www.freelancer.com/projects/sqlite/Commodity-Intelligence-Platform-Creation |
| 3 | AI Collections Dashboard Integration | 30.0-250.0 | USD | 110 | 2026-08-16 07:47 | PHP, MySQL, Data Visualization, Data Analysis, Data Integration, API Integration, Data Management, AI Chatbot, AI Development, AI Automation | https://www.freelancer.com/projects/api-integration/Collections-Dashboard-Integration |
| 4 | AI Voice and WhatsApp Expert Needed | 750.0-1500.0 | USD | 161 | 2026-08-15 22:21 | Java, Mobile App Development, Android, Voice Talent, API Integration, AI Chatbot Development, AI Development, AI Voice Agents | https://www.freelancer.com/projects/ai-chatbot-development/Voice-WhatsApp-Expert-Needed |
| 5 | AI CV Maker | 15.0-25.0 | AUD | 110 | 2026-08-15 20:27 | Graphic Design, Photoshop, Brochure Design, Resumes, AI Chatbot Development, AI Model Development, AI Content Creation, AI Development | https://www.freelancer.com/projects/ai-content-creation/Maker |
| 6 | Looking for Marketing Agencies for a Long-Term Collaboration | 750.0-1500.0 | USD | 43 | 2026-08-15 14:37 | Mobile App Development, Sales, Marketing, Data Science, Web Development, Backend Development, Private Client, AI Development, AI Automation, SaaS Development | https://www.freelancer.com/projects/web-development/Looking-for-Marketing-Agencies-for |
| 7 | AI Powered Web Application Development | 750.0-1250.0 | INR | 28 | 2026-08-15 13:37 | Python, Website Design, HTML, Git, Web Development, Generative AI, AI Development, AI Agents | https://www.freelancer.com/projects/ai-development/Powered-Web-Application-Development |
| 8 | AI Whatsapp Business Automation | 12500.0-37500.0 | INR | 39 | 2026-08-15 12:59 | AI Text-to-text, AI Chatbot Development, AI Model Development, AI Development, AI Integration, AI Automation, Workflow Automation, AI Training Data | https://www.freelancer.com/projects/ai-chatbot-development/Whatsapp-Business-Automation |
| 9 | AI Machine Learning Review Writer | 250.0-750.0 | USD | 73 | 2026-08-15 11:22 | Research, Technical Writing, Ghostwriting, Article Writing, Research Writing, Machine Learning (ML), Natural Language Processing, AI Development | https://www.freelancer.com/projects/machine-learning/Machine-Learning-Review-Writer |
| 10 | AI-Driven Music Video Creation | 250.0-750.0 | USD | 101 | 2026-08-15 10:47 | Video Services, Animation, After Effects, Video Editing, AI Content Creation, AI Development, AI Animation, AI Video, AI Integration, AI Image Generation | https://www.freelancer.com/projects/ai-video/Driven-Music-Video-Creation |
| 11 | AI Visual Content Generator | 250.0-750.0 | USD | 141 | 2026-08-15 10:17 | PHP, Website Design, Graphic Design, HTML, AI Graphic Design, AI Content Creation, AI Design, AI Development, AI Image Generation, AI Video Editing | https://www.freelancer.com/projects/ai-content-creation/Visual-Content-Generator |
| 12 | AI Vision System for Fall Detection | 5000.0-10000.0 | GBP | 69 | 2026-08-15 08:00 | Software Testing, Artificial Intelligence, Coding, Computer Vision, AI Model Development, AI Development, AI Quality Assurance | https://www.freelancer.com/projects/artificial-intelligence/Vision-System-for-Fall-Detection |
| 13 | AI Commodity Research & Trading Platform | 30.0-250.0 | USD | 77 | 2026-08-15 07:08 | Python, OpenAI Codex, AI Chatbot Development, AI Model Development, AI Content Creation, AI Research, AI Development, AI Integration, AI Automation, AI Strategy | https://www.freelancer.com/projects/ai-research/Commodity-Research-Trading-Platform |
| 14 | AI Auditing System Integration | 750.0-1500.0 | AUD | 78 | 2026-08-15 03:48 | Database Development, Data Integration, Database Management, API Integration, AI Model Development, AI Development, AI Automation, AI Auditing, AI Quality Assurance, AI Workflow Automation | https://www.freelancer.com/projects/ai-auditing/Auditing-System-Integration |
| 15 | AI Workflow Deployment Infrastructure Setup READ and after youve read send me a personal message in chat, not your dumb auto reply. | 8.0-15.0 | USD | 86 | 2026-08-15 00:37 | Cloud Computing, AI Chatbot Development, AI Model Development, AI Development, AI Integration, AI Automation, AI Quality Assurance, AI Strategy, AI Training Data, AI Workflow Automation | https://www.freelancer.com/projects/ai-workflow-automation/Workflow-Deployment-Infrastructure-Setup |
| 16 | AI Virtual Assistant \| Data Entry Specialist \| Web Research \| Lead Generation \| Administrative Support | 15.0-25.0 | USD | 64 | 2026-08-15 00:28 | Python, Data Entry, Excel, Data Cleansing, Data Analysis, Deep Learning, Data Management, Prompt Engineering, Natural Language Processing, AI Development | https://www.freelancer.com/projects/data-entry/Data-Profile-Optimization |
| 17 | Claude AI Systems VA | 2.0-8.0 | USD | 65 | 2026-08-14 15:04 | Prompt Engineering, AI Model Development, AI Development, AI Agents, AI Integration, AI Automation, AI Quality Assurance, AI Strategy, AI Training Data, AI Workflow Automation | https://www.freelancer.com/projects/ai-workflow-automation/Claude-Systems |
| 18 | Full-Stack SaaS Codebase Review & Productionization | 1500.0-12500.0 | INR | 67 | 2026-08-14 12:49 | Python, C# Programming, React.js, Full Stack Development, Security, CI/CD, REST API, AI Development, AI Integration, SaaS Development | https://www.freelancer.com/projects/rest-api/Full-Stack-SaaS-Codebase-Review |
| 19 | Real-Time Documents RAG Chatbot | 12500.0-37500.0 | INR | 80 | 2026-08-14 08:47 | PHP, Java, JavaScript, Python, Docker, AI Chatbot Development, AI Model Integration, AI Development | https://www.freelancer.com/projects/ai-chatbot-development/Real-Time-Documents-RAG-Chatbot |
| 20 | AI-Driven Live-Action Video Generator | 10.0-30.0 | USD | 18 | 2026-08-14 08:00 | Animation, Commercials, Video Editing, AI Content Creation, AI Development, AI Video, AI Video Editing | https://www.freelancer.com/projects/ai-video-editing/Driven-Live-Action-Video-Generator |
| 21 | AI Workflow Automation System | 3000.0-5000.0 | AUD | 173 | 2026-08-14 02:51 | PHP, Website Design, Graphic Design, Software Architecture, Automation, AI Development, Workflow Automation, AI Workflow Automation | https://www.freelancer.com/projects/ai-workflow-automation/Workflow-Automation-System |
| 22 | AI Chatbot Development | 1500.0-3000.0 | GBP | 196 | 2026-08-14 02:42 | JavaScript, Python, Software Architecture, Docker, Docker Compose, Natural Language Processing, AI Chatbot Development, Large Language Models (LLMs), AI Development, Vibe Coding | https://www.freelancer.com/projects/ai-chatbot-development/Chatbot-Development-40646435 |
| 23 | AI Animated NFC Product Interactions | 30.0-250.0 | USD | 61 | 2026-08-13 22:30 | 3D Rendering, Animation, 3D Modelling, 3D Animation, Video Production, Stable Diffusion, AI Content Creation, AI Development, AI Animation, AI Video Editing | https://www.freelancer.com/projects/ai-animation/Animated-NFC-Product-Interactions |
| 24 | AI UGC Content Strategy for Nexara | 250.0-750.0 | USD | 69 | 2026-08-13 15:59 | Copywriting, Ghostwriting, Article Writing, Content Writing, Content Strategy, AI Content Creation, AI Development, AI UGC | https://www.freelancer.com/projects/ai-content-creation/UGC-Content-Strategy-for-Nexara |
| 25 | Instalación Claude y Automatización Empresarial | 30.0-250.0 | EUR | 147 | 2026-08-13 14:55 | Python, Zapier, Make.com, AI Chatbot, AI Development, AI Integration, AI Automation, Workflow Automation | https://www.freelancer.com/projects/ai-chatbot/Instalaci-Claude-Automatizaci |
| 26 | TheTodayStandard | 1500.0-12500.0 | INR | 26 | 2026-08-13 14:48 | SEO, Technical Writing, Machine Learning (ML), Market Research, Robotics, Artificial Intelligence, Generative AI, Large Language Model, AI Research, AI Development | https://www.freelancer.com/projects/machine-learning/TheTodayStandard |
| 27 | AI Integration for Personalized Exam Prep App | 50000.0-100000.0 | INR | 111 | 2026-08-13 11:55 | Android, Laravel, iOS Development, React Native, AI Chatbot Development, AI Model Development, AI Content Creation, AI Development, AI Integration, AI Automation | https://www.freelancer.com/projects/ai-chatbot-development/Integration-for-Personalized-Exam-Prep |
| 28 | NYC Wealth Management Internship Opportunity | 30.0-250.0 | USD | 32 | 2026-08-13 04:46 | Financial Research, Finance, Market Research, Entrepreneurship, Financial Analysis, Data Visualization, Financial Consulting, AI Content Creation, AI Development, AI Workflow Automation | https://www.freelancer.com/projects/finance/NYC-Wealth-Management-Internship |
| 29 | Reconectar agente IA WhatsApp Business | 30.0-250.0 | USD | 59 | 2026-08-12 22:59 | API Integration, AI Chatbot Development, AI Chatbot, Chatbot Integration, AI Development, AI Integration, AI Automation, AI Workflow Automation | https://www.freelancer.com/projects/ai-chatbot/Reconectar-agente-WhatsApp-Business |
| 30 | Hermes AI Setup for Customer Support | 25.0-50.0 | USD | 69 | 2026-08-12 21:53 | Customer Support, AI Chatbot Development, AI Development, AI Agents, AI Integration, AI Automation, AI Workflow Automation | https://www.freelancer.com/projects/ai-agents/Hermes-Setup-for-Customer-Support |
| 31 | Code for Automated Application Grading | 700.0-4000.0 | INR | 31 | 2026-08-12 20:11 | Python, Machine Learning (ML), Software Development, Data Science, Coding, Programming, Data Analysis, Automation, Software Engineering, AI Development | https://www.freelancer.com/projects/coding/Code-for-Automated-Application-Grading |
| 32 | AI SEO expert need | 30.0-250.0 | USD | 202 | 2026-08-12 18:07 | Internet Marketing, SEO, Link Building, Marketing, Content Writing, Data Analysis, AI Chatbot Development, AI Content Creation, AI Development, AI Workflow Automation | https://www.freelancer.com/projects/data-analysis/SEO-expert-need |
| 33 | AI for Ventilator Management | 1500.0-12500.0 | INR | 39 | 2026-08-12 16:51 | Python, Graphic Design, Logo Design, Photoshop, Illustrator, Machine Learning (ML), Deep Learning, AI Model Development, AI Development, AI Automation | https://www.freelancer.com/projects/ai-development/for-Ventilator-Management |
| 34 | AI Image Video Generation Software | 250.0-750.0 | USD | 142 | 2026-08-12 15:03 | Graphic Design, Logo Design, Photoshop, Illustrator, AI Model Development, AI Development, AI Video, AI Automation, AI Image Generation, AI Workflow Automation | https://www.freelancer.com/projects/ai-image-generation/Image-Video-Generation-Software |
| 35 | AI-Enhanced Company Website Build | 600.0-1500.0 | INR | 39 | 2026-08-12 14:00 | PHP, Website Design, WordPress, HTML, Web Development, AI Chatbot, AI Development, AI Integration | https://www.freelancer.com/projects/ai-chatbot/Enhanced-Company-Website-Build |
| 36 | RAG Chatbot Development for Public Documents | 750.0-1500.0 | USD | 142 | 2026-08-12 08:26 | Statistics, Research Writing, Statistical Analysis, Data Science, Database Management, AI Chatbot Development, AI Model Development, AI Development | https://www.freelancer.com/projects/ai-chatbot-development/RAG-Chatbot-Development-for-Public |
| 37 | Optimizar gestión de tiempo con IA | 250.0-750.0 | USD | 73 | 2026-08-12 05:01 | Data Analysis, AI Chatbot Development, AI Model Development, AI Development, AI Integration, AI Automation, AI Training Data, AI Workflow Automation | https://www.freelancer.com/projects/ai-workflow-automation/Optimizar-gesti-tiempo-con |
| 38 | AI-Driven Automated Trading System Development | 250.0-750.0 | EUR | 90 | 2026-08-11 18:42 | Python, Cloud Computing, Machine Learning (ML), Data Analysis, API Development, API Integration, AI Model Development, AI Development, AI Integration, AI Automation | https://www.freelancer.com/projects/python/Driven-Automated-Trading-System |
| 39 | Invite Freelancers specifically with Make.com + Pipedrive + OpenAI/API/voice automation experience. | 250.0-750.0 | GBP | 100 | 2026-08-11 15:27 | API, Chatbot, OpenAI, AI Development, AI Voice Agents | https://www.freelancer.com/projects/openai/Invite-Freelancers-specifically-with |
| 40 | AI Interior Visualizations from Plans | 30.0-250.0 | USD | 77 | 2026-08-11 12:53 | 3D Rendering, 3ds Max, 3D Modelling, 3D Animation, Blender, Architectural Visualization, 3D Visualization, AI Art Creation, AI Development, AI Image Generation | https://www.freelancer.com/projects/ai-art-creation/Interior-Visualizations-from-Plans |
| 41 | Memorial Profile Based Website Creation | 250.0-1500.0 | USD | 533 | 2026-08-11 05:55 | PHP, Website Design, Graphic Design, MySQL, Laravel, Web Development, Database Management, Tailwind CSS, AI Text-to-speech, AI Development | https://www.freelancer.com/projects/ai-text-to-speech/Memorial-Profile-Based-Website-Creation |
| 42 | FreeLance Recruiter In Japan, US, UK, Europe | 600.0-1500.0 | INR | 8 | 2026-08-11 04:25 | Accounting, Financial Research, Finance, Financial Analysis, AI (Artificial Intelligence) HW/SW, Data Analysis, Business Consulting, Financial Consulting, AI Consulting, AI Development | https://www.freelancer.com/projects/financial-consulting/FreeLance-Recruiter-Japan-Europe |
| 43 | US AI Training Collaboration | 30.0-250.0 | USD | 26 | 2026-08-11 03:30 | Graphic Design, Illustrator, AI Model Development, AI Research, AI Development, AI Training Data | https://www.freelancer.com/projects/ai-training-data/Training-Collaboration |
| 44 | Photorealistic AI Sports Sequences | 10.0-30.0 | USD | 31 | 2026-08-10 21:51 | 3D Rendering, Animation, 3D Modelling, 3D Animation, AI Model Development, AI Content Creation, AI Development, AI Video, AI Image Generation, AI Training Data | https://www.freelancer.com/projects/ai-video/Photorealistic-Sports-Sequences |
| 45 | AI Email System For FMF Glass Hardware | 3000.0-5000.0 | CAD | 132 | 2026-08-10 20:08 | PHP, Software Architecture, Email Marketing, Email Handling, AI Chatbot Development, AI Model Development, AI Development, AI Integration, AI Automation, AI Training Data | https://www.freelancer.com/projects/ai-automation/Email-System-For-FMF-Glass |
| 46 | Fully Functional Multi-Tenant ESG Reporting SaaS Platform (Must Have Existing Similar Platform) | 250.0-750.0 | USD | 164 | 2026-08-10 15:58 | Machine Learning (ML), UX / User Experience, API, Data Visualization, Data Integration, Data Collection, Data Management, SaaS, AI Development, Sustainability | https://www.freelancer.com/projects/machine-learning/Fully-Functional-Multi-Tenant-ESG |
| 47 | Build AI Verification Program Tutor: CORE-104 | 15.0-25.0 | USD | 64 | 2026-08-10 14:15 | AI Model Development, AI Content Creation, AI Research, AI Development, AI Compliance, AI Ethics, AI Verification, AI Training Data | https://www.freelancer.com/projects/ai-verification/Build-Verification-Program-Tutor-CORE |
| 48 | AI Learning Analytics Research | 250.0-450.0 | USD | 88 | 2026-08-10 13:59 | Research, Statistics, Research Writing, Statistical Analysis, Data Analysis, Academic Research, AI Model Development, AI Content Creation, AI Research, AI Development | https://www.freelancer.com/projects/academic-research/Learning-Analytics-Research |
| 49 | Generative Engine Optimization (GEO) / AI Search Optimization (AIO) ChatGPT, Perplexity, Gemini 3-4 K INR -- 2 | 600.0-1500.0 | INR | 12 | 2026-08-10 11:22 | Internet Marketing, SEO, Link Building, Search Engine Marketing, Generative AI, AI Content Creation, AI Development, AI Integration | https://www.freelancer.com/projects/internet-marketing/Generative-Engine-Optimization-GEO |
| 50 | Generative Engine Optimization (GEO) / AI Search Optimization (AIO) ChatGPT, Perplexity, Gemini 3-4 K INR | 1500.0-12500.0 | INR | 36 | 2026-08-10 11:21 | Internet Marketing, SEO, Link Building, Search Engine Marketing, Generative AI, AI Content Creation, AI Development, AI Integration | https://www.freelancer.com/projects/generative-ai/Generative-Engine-Optimization-GEO-40638134 |
| 51 | AI Manager for Task Automation | 250.0-750.0 | AUD | 201 | 2026-08-10 05:47 | PHP, C Programming, Python, C# Programming, Software Architecture, API Integration, AI Chatbot, AI Development, AI Agents, AI Automation | https://www.freelancer.com/projects/ai-automation/Manager-for-Task-Automation |
| 52 | AI Codex E-commerce Admin | 8.0-30.0 | EUR | 127 | 2026-08-09 19:47 | PHP, JavaScript, Website Design, HTML, Git, API Development, OpenAI, ChatGPT, AI Chatbot Development, AI Development | https://www.freelancer.com/projects/git/Codex-commerce-Admin |
| 53 | AI Geometric Pattern Solver for Jewellery | 12500.0-37500.0 | INR | 38 | 2026-08-09 18:00 | 3D Rendering, Machine Learning (ML), 3D Modelling, 3D Design, Computer Vision, Deep Learning, Image Recognition, Image Analysis, AI Model Development, AI Development | https://www.freelancer.com/projects/ai-model-development/Geometric-Pattern-Solver-for-Jewellery |
| 54 | Enterprise AI Module for SaaS Application | 250.0-750.0 | USD | 153 | 2026-08-09 15:49 | AI Development, AI Agents | https://www.freelancer.com/projects/ai-development/Enterprise-Module-for-SaaS-Application |
| 55 | SPPARKAL- AI for Sewing Machine Assistant | 1000.0-5000.0 | INR | 16 | 2026-08-09 15:30 | Mobile App Development, Natural Language Processing, Voice Synthesis, AI Chatbot, AI Development, AI Voice Agents, AI Training Data, Speech Recognition | https://www.freelancer.com/projects/ai-chatbot/SPPARKAL-for-Sewing-Machine-Assistant |
| 56 | ZeroFault  | 10.0-30.0 | USD | 23 | 2026-08-09 12:49 | Python, Node.js, Software Development, Docker, Backend Development, AI Development, AI Quality Assurance | https://www.freelancer.com/projects/ai-quality-assurance/ZeroFault |
| 57 | AI Appointment Scheduler for Plumbers | 12500.0-37500.0 | INR | 80 | 2026-08-09 10:52 | PHP, Website Design, Django, HTML, Node.js, Laravel, Web Application, AI Development | https://www.freelancer.com/projects/ai-development/Appointment-Scheduler-for-Plumbers |
| 58 | Social Media Management with AI Tools Expert | 1500.0-12500.0 | INR | 24 | 2026-08-09 09:34 | Financial Markets, Social Media Marketing, Video Editing, Digital Marketing, Social Media Management, Content Strategy, Lead Generation, AI Chatbot Development, AI Development, AI Agents | https://www.freelancer.com/projects/ai-chatbot-development/Social-Media-Management-with-Tools |
| 59 | AI Agent Developer – OpenAI / Claude & LLM Applications | 25.0-50.0 | USD | 334 | 2026-07-29 11:46 | Java, Python, OpenAI, LLM Prompt Engineering, Large Language Models (LLMs), AI Development, Claude (Anthropic), AI Agent Swarms, AI Integration, AI Automation | https://www.freelancer.com/projects/ai-development/Agent-Developer-OpenAI-Claude-LLM |
| 60 | Audio Transcriptionist Wanted \| Chinese Cantonese (Mixed) \| Remote \| Project PW | 57.0-57.0 | USD | 4 | 2026-06-22 05:33 | Transcription, Simplified Chinese Translator, Traditional Chinese (Hong Kong), English (US) Translator, AI (Artificial Intelligence) HW/SW, AI Content Creation, AI Research, AI Development | https://www.freelancer.com/projects/ai-hw-sw/Audio-Transcriptionist-Wanted-Chinese-40530670 |


### Autonomous AI (id 2801)
**Matched term(s):** "ai agent development" (via word-split "autonomous_ai")

**Demand:**
- Active total: **0** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=2801
- Posted last 7 days: **0** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=2801&from_time=1786269659
- Posted last 24h: **0** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=2801&from_time=1786788059
- Velocity ratio (24h/active_total): **n/a (0 active)**

**Project enumeration** — `projects <id> --limit 100 --json`, source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=100&jobs%5B%5D=2801&job_details=true&full_description=true
- Records captured: **0** (active_total at demand-query time was 0; small drift between the two calls is expected — the API is live and each call runs ~1s apart per the script's built-in throttle, so projects can post/expire in between).
- `active_total` ≤ 100, so `--limit 100` is expected to capture the full active set (no `offset` param exists on this CLI's `projects` command, so full enumeration beyond 100 would not be possible, but that ceiling was not hit here).

_No active projects returned for this skill at query time._


### AI Agents (id 3028)
**Matched term(s):** "ai agent development" (via word-split "ai_agent")

**Demand:**
- Active total: **9** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3028
- Posted last 7 days: **8** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3028&from_time=1786269663
- Posted last 24h: **1** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3028&from_time=1786788063
- Velocity ratio (24h/active_total): **11.11%**

**Project enumeration** — `projects <id> --limit 100 --json`, source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=100&jobs%5B%5D=3028&job_details=true&full_description=true
- Records captured: **9** (active_total at demand-query time was 9; small drift between the two calls is expected — the API is live and each call runs ~1s apart per the script's built-in throttle, so projects can post/expire in between).
- `active_total` ≤ 100, so `--limit 100` is expected to capture the full active set (no `offset` param exists on this CLI's `projects` command, so full enumeration beyond 100 would not be possible, but that ceiling was not hit here).

| # | Title | Budget | Currency | Bids | Submitted (UTC) | Skill tags | URL |
|---|---|---|---|---|---|---|---|
| 1 | AI Powered Web Application Development | 750.0-1250.0 | INR | 28 | 2026-08-15 13:37 | Python, Website Design, HTML, Git, Web Development, Generative AI, AI Development, AI Agents | https://www.freelancer.com/projects/ai-development/Powered-Web-Application-Development |
| 2 | Claude AI Systems VA | 2.0-8.0 | USD | 65 | 2026-08-14 15:04 | Prompt Engineering, AI Model Development, AI Development, AI Agents, AI Integration, AI Automation, AI Quality Assurance, AI Strategy, AI Training Data, AI Workflow Automation | https://www.freelancer.com/projects/ai-workflow-automation/Claude-Systems |
| 3 | Hermes AI Setup for Customer Support | 25.0-50.0 | USD | 69 | 2026-08-12 21:53 | Customer Support, AI Chatbot Development, AI Development, AI Agents, AI Integration, AI Automation, AI Workflow Automation | https://www.freelancer.com/projects/ai-agents/Hermes-Setup-for-Customer-Support |
| 4 | AI Automation for Web Platform | 12500.0-37500.0 | INR | 38 | 2026-08-12 11:25 | AI Graphic Design, AI Agents, AI Automation | https://www.freelancer.com/projects/ai-automation/Automation-for-Web-Platform |
| 5 | Comprehensive full AI Agentic trained Agent Team Setup | 250.0-750.0 | SGD | 202 | 2026-08-11 12:28 | PHP, Telemarketing, Accounting, Sales, AI Model Development, AI Agents, AI Integration, AI Automation, AI App Development | https://www.freelancer.com/projects/ai-automation/Comprehensive-full-Agentic-trained-Agent |
| 6 | Temporal-Driven AI Recruitment Platform | 12.0-18.0 | EUR | 235 | 2026-08-10 13:37 | Python, PostgreSQL, Full Stack Development, API Development, AI Agents, Hermes Agent | https://www.freelancer.com/projects/api-developmet/Temporal-Driven-Recruitment-Platform |
| 7 | AI Manager for Task Automation | 250.0-750.0 | AUD | 201 | 2026-08-10 05:47 | PHP, C Programming, Python, C# Programming, Software Architecture, API Integration, AI Chatbot, AI Development, AI Agents, AI Automation | https://www.freelancer.com/projects/ai-automation/Manager-for-Task-Automation |
| 8 | Enterprise AI Module for SaaS Application | 250.0-750.0 | USD | 153 | 2026-08-09 15:49 | AI Development, AI Agents | https://www.freelancer.com/projects/ai-development/Enterprise-Module-for-SaaS-Application |
| 9 | Social Media Management with AI Tools Expert | 1500.0-12500.0 | INR | 24 | 2026-08-09 09:34 | Financial Markets, Social Media Marketing, Video Editing, Digital Marketing, Social Media Management, Content Strategy, Lead Generation, AI Chatbot Development, AI Development, AI Agents | https://www.freelancer.com/projects/ai-chatbot-development/Social-Media-Management-with-Tools |


### AI Agent Swarms (id 3106)
**Matched term(s):** "ai agent development" (via word-split "ai_agent")

**Demand:**
- Active total: **1** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3106
- Posted last 7 days: **0** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3106&from_time=1786269667
- Posted last 24h: **0** — source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3106&from_time=1786788067
- Velocity ratio (24h/active_total): **0.00%**

**Project enumeration** — `projects <id> --limit 100 --json`, source: https://www.freelancer.com/api/projects/0.1/projects/active/?limit=100&jobs%5B%5D=3106&job_details=true&full_description=true
- Records captured: **1** (active_total at demand-query time was 1; small drift between the two calls is expected — the API is live and each call runs ~1s apart per the script's built-in throttle, so projects can post/expire in between).
- `active_total` ≤ 100, so `--limit 100` is expected to capture the full active set (no `offset` param exists on this CLI's `projects` command, so full enumeration beyond 100 would not be possible, but that ceiling was not hit here).

| # | Title | Budget | Currency | Bids | Submitted (UTC) | Skill tags | URL |
|---|---|---|---|---|---|---|---|
| 1 | AI Agent Developer – OpenAI / Claude & LLM Applications | 25.0-50.0 | USD | 334 | 2026-07-29 11:46 | Java, Python, OpenAI, LLM Prompt Engineering, Large Language Models (LLMs), AI Development, Claude (Anthropic), AI Agent Swarms, AI Integration, AI Automation | https://www.freelancer.com/projects/ai-development/Agent-Developer-OpenAI-Claude-LLM |

