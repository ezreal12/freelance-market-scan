# Malt (malt.fr) — Raw Market Scan Data

Collected logged-out, live, 2026-08-17 (scan initiated 2026-08-16). Method per
`/home/siusiu/.claude/skills/freelance-market-scan/references/malt.md`.

## Bootstrap: tag directory resolution

Source: `https://www.malt.fr/freelancers/tags` (fetched once, confirmed **1,144** tag
links via `document.querySelectorAll('a[href^="/s/tags/"]').length`).

Terms searched against tag directory link text (case-insensitive substring match) and
href slugs:

| Term | Axis | Resolved tag | Slug + ID | Status |
|---|---|---|---|---|
| `coding agent` | A | — | — | **NO TAG FOUND** — no link text or slug contains "coding agent" |
| `AI agent framework` | A | — | — | **NO TAG FOUND** — no exact match. Closest variant present: `AI Agent` (see below) |
| `MCP` | B | `mcp` | `mcp-69089940951c5055bb0dc849` | ✅ Resolved (exact) |
| `MCP server` | B | — | — | **NO TAG FOUND** — no tag literally named "mcp server". Reserved for the one live search (see below) |
| `Model Context Protocol` | B | — | — | **NO TAG FOUND** — no "protocol" tag at all in directory |
| `python` (reference, mature) | ref | `python` | `python-59ca86906e6c295df40aa481` | ✅ Resolved (exact) |
| `claude code` (reference, emerging) | ref | — | — | **NO TAG FOUND** — no "claude" tag exists in directory at all |

Close-variant tag found and used as a stand-in for the unresolved Axis-A terms (per
task instructions — reported explicitly, not invented):

| Close variant | Slug + ID | Notes |
|---|---|---|
| `AI Agent` | `ai-agent-69cf759aaff77f733a6b296a` | Created 2026-04-03 per prior recon doc (ObjectId-decoded). Closest available tag to both `coding agent` and `AI agent framework`; treated as a proxy, not an exact match. |

Also checked and confirmed absent from the 1,144-tag directory: `claude`, `coding`,
`protocol`, `copilot`, `autonomous`, `devops agent`, `model context protocol`.
(`llm` exists as its own tag but was not one of the 5 target terms.)

**Terms with tag pages to collect:** `mcp`, `ai-agent` (proxy for coding
agent/AI agent framework), `python` (reference).
**Terms with NO tag page available:** `coding agent`, `AI agent framework`,
`MCP server` (spent on live search instead), `Model Context Protocol`, `claude code`.

---
## Tag: `mcp` (Axis B — MCP)

Source: `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849?p=1` — page 1, **100 profile cards** (confirmed via `document.querySelectorAll('a[href^="/profile/"]').length`).

Note: this tag page's headline heading (per the reference recon doc) saturates at "Plus de 300 freelances" — not used as a metric here; card count above is the exact DOM count on this page.

| # | Handle | Name | Headline | Day rate | City | Badge | Rating | #Skills | Sample skills |
|---|---|---|---|---|---|---|---|---|---|
| 1 | mariaprivat | Maria Privat | Enterprise Intelligence Consultant (Freelance) | 550 €/jour | Toulouse | — | — | 14 | Business intelligence, AI Automation, MLOps, AI Agents & Chatbot Integration, Docker, API, MCP, RAG, CAG, Vectors |
| 2 | pierrerochet | Pierre R. | Ingénieur IA — Agents, RAG, MCP, LLM | 880 €/jour | Paris | — | — | 9 | Python, Agent IA, RAG, intelligence artificielle, LLM |
| 3 | antoined2 | Antoine D. | Software Developer \| Data \| AI \| Full-stack | 333 €/jour | Lyon | — | — | 27 | Conseil, IA et analyse de données, Agents IA, LLM, MCP |
| 4 | hiteshwalia | Hitesh Walia | Développeur Backend et Data scientist | 600 €/jour | Paris | — | — | 20 | artificial intelligence, AI Agent, Python, MCP, Amazon Web Services |
| 5 | thomasmur | Thomas Mur | Senior Software Engineer \| Full Stack \| Lead Dev | 680 €/jour | Caen | Supermalter | — | 39 | LLM, MCP, AWS, Node.js, React.js |
| 6 | thomasdravigney | Thomas Dravigney | Lead AI Architect \| AI Agents, RAG, Cloud & MLOps | 500 €/jour | Bordeaux | — | — | 13 | intelligence artificielle, Agent IA, RAG, Cloud computing, MLOps |
| 7 | thibautaudeguy | Thibaut Audeguy | Ingénieur IA • LLM • RAG • Agents IA • LangChain | 500 €/jour | Paris | — | 4.9 | 33 | Langchain, Prompt engineer, Python, MCP, Ingénieur IA |
| 8 | audreyn | Audrey N. | Développeuse application full stack | 400 €/jour | Strasbourg | — | 5 | 38 | Web3, FastAPI, MCP, GitHub, Next.js |
| 9 | andranikhakobyan | Andranik Hakobyan | AI Engineer \| Agents IA & systèmes intelligent | 400 €/jour | Lyon | — | — | 49 | inteligence artificielle, LLM, RAG, Agent IA, MCP |
| 10 | kevinbagot | Kévin Bagot | Product Engineer | 450 €/jour | Paris | — | — | 30 | Typescript, Vue.js, Nuxt.js, Claude Code, MCP |
| 11 | mamadoucamara1 | Mamadou Camara | AI Engineer | 600 €/jour | Paris | — | — | 42 | Python, RAG, MCP, LangGraph, A2A |
| 12 | wandyneves | Wandy N. | Développeur Fullstack Next.js · IA, Claude API MCP | 430 €/jour | Paris | — | — | 33 | Développeur Next.js, Automatisation, Adobe Creative Suite, MCP Server, IA / AutomatisatioN |
| 13 | maximelaurent4 | Maxime Laurent | Expert Agents IA & Automatisation \| Formateur | 450 €/jour | Caen | — | — | 11 | n8n, LangGraph, C, Python, MCP |
| 14 | damienpereira | Damien Pereira | Développeur React/Node · SaaS, Automatisation, IA | 570 €/jour | Nantes | — | 5 | 36 | React.js, Typescript, Magento, Astro.js, MCP |
| 15 | loicdumas1 | Loïc Dumas | Product Manager Data/IA — SaaS, B2B, Chatbot | 650 €/jour | Paris | — | — | 26 | intelligence artificielle, Product Builder, Product management, RAG, MCP |
| 16 | benjaminfernandes | Benjamin F. | AI & Automation Engineer \| Fullstack Senior | 700 €/jour | Beauvais | — | 5 | 37 | Agents IA, RAG, n8n, Sylius, Symfony |
| 17 | hxavier | Xavier H. | Agentic AI Architect & CTO (20 ans d'XP) | 942 €/jour | Paris | — | — | 49 | Agent IA, LLMOps, MCP, Automatisation, Réduction des coûts |
| 18 | yannebeke | Yann E. | Développeur Fullstack IA \| forfait MVP | 450 €/jour | Paris | — | — | 38 | Automatisation IA, Développement full-stack, intelligence artificielle, Développement mcp, Développement de services Backend |
| 19 | thibaultnguyen2 | Thibault Nguyen | Ingénieur IA | 350 €/jour | Nice | — | — | 7 | MCP, Python, LLM & Agents IA, Machine learning, Automatisation |
| 20 | ebouchristellenebie | Ebou Christelle N. | Ingénieure IA \| Agents IA & Automatisation | 450 €/jour | Paris | — | — | 16 | Agent IA, No-code / Low-code, Intégration API, Webhook & Mcp, Automatisation des tâches |
| 21 | adamserghini | Adam Serghini | AI Engineer - Agents, RAG, MCP & Computer Vision | 600 €/jour | Avignon | — | — | 32 | LLM, intelligence artificielle, Computer Vision, Agentic AI, MCP |
| 22 | mathishiguinen | Mathis H. | MCP : SAAS : Mobile : API : LLM : Site Web | 550 €/jour | Rennes | — | — | 16 | SwiftUI, MCP, Chrome Extensions API, AI Integration, API REST |
| 23 | sebastienkouadio | Sébastien Kouadio | Consultant Freelance IA & Automatisation | 450 €/jour | Lille | — | — | 34 | N8N, MCP, LLM, MAO, Montage vidéo |
| 24 | leodevin | Léo Devin | Ai Engineer | 200 €/jour | Bordeaux | — | — | 13 | Python, LangGraph, JavaScript, Java, MCP |
| 25 | danmagier | Dan Magier | Solution Architect, Tech Lead & Product Builder | 790 €/jour | Paris | — | — | 50 | Claude Code, MCP, IA Agentique, Software Craftsmanship, DevOps |
| 26 | valentinhajek | Valentin Hajek | Développeur Fullstack | 550 €/jour | Nancy | — | — | 50 | Fullstack, UI/UX Design, Automatisation des processus, MCP, intelligence artificielle |
| 27 | lucebert | Luc Ebert | Ingénieur IA \| LangGraph \| Agent IA \| MCP \| LLM | 850 €/jour | Paris | Supermalter | — | 50 | intelligence artificielle, LangGraph, Agent IA, MCP, LLM |
| 28 | arnaudberger1 | Arnaud Berger | Fullstack \| AI Agentic (MCP) \| Prompt Engineer | 200 €/jour | Paris | — | — | 17 | Prompt engineering, Generative AI, Agentic AI, Développeur Golang, MCP |
| 29 | arthurjean1 | Arthur Jean | Software Engineer \| Rust, TypeScript, Next.js | 600 €/jour | Nantes | — | — | 30 | Rust, Typescript, Next.js, Architecture logicielle, Agents IA |
| 30 | pierreraffoul | Pierre Raffoul | Expert Agents IA \| RAG • MCP • LangGraph • LLM | 335 €/jour | Paris | — | — | 31 | LangGraph, Agents IA, RAG, MCP, Automatisation |
| 31 | damiendutertre | Damien Dutertre | Développeur full stack, spécialiste en IA. | 144 €/jour | Toulouse | — | — | 14 | Vue.js, Node.js, Typescript, MCP, LLM |
| 32 | romanmkrtchian | Roman Mkrtchian | GenAI en production \| Backend, DDD & Hexagonal | 750 €/jour | Montpon-sur-l'Isle | — | — | 50 | LLM, RAG, LangGraph, MCP, GenAI |
| 33 | raedbenyoussef1 | Raed B. | Consultant IA & Orchestration d'agents · LLMOps | 530 €/jour | Paris | — | — | 25 | intelligence artificielle, LLMOps, LLM, MCP, Ollama |
| 34 | christophefelix | Christophe Felix | Développeur IA Agentique-LangGraph·MCP·RAG·Python | 390 €/jour | Montpellier | — | — | 5 | Python, LangGraph, MCP, RAG, FastAPI |
| 35 | tomtoupence | Tom Toupence | Ingénieur Informatique spécialisé en IA | 450 €/jour | Valbonne | — | — | 5 | Python, React.js, Retrieval-Augmented Generation (RAG), MCP, Spring boot |
| 36 | benstanley | Ben Stanley | AI Engineer | 750 €/jour | Paris 03 Temple | — | — | 5 | LLM, RAG, MCP, Développement Back-End, DevOps |
| 37 | sophiebarbieri | Sophie Barbieri | Cheffe de projet & Ingénieure IA \| Agents IA | 700 €/jour | Lyon | — | — | 45 | Agent IA conversationnel, n8n, Automatisation, Gestion de projet, intelligence artificielle |
| 38 | raphaelbellec1 | Raphael B. | CTO de transition — Agents LLM, MCP, IA appliquée | 1 050 €/jour | Paris | — | 5 | 43 | CTO as a Service, Agent IA, MCP, Ruby on Rails, LLM |
| 39 | ikramsolera | Ikram D. | AI Engineer \| Data Scientist \| AI Agents, LLM | 150 €/jour | Paris | — | — | 50 | Agent IA, n8n, Make.com, MCP, RAG |
| 40 | volasoanyavorakotoniaina | Volasoa Ny Avo Rakotoniaina | DEVELOPPEUSE IA, EXPERTE EN AUTOMATISATION | 700 €/jour | Nantes | — | — | 5 | n8n, API, MCP, RAG, CRM |
| 41 | khelefhaddadi | Khelef Haddadi | Head of Industrial AI/Lead Data Manufacturing | 600 €/jour | Paris | — | — | 15 | Architecture Data Industrielle (IIoT, Edge, Cloud), Optimisation des procedes de production & maintenance predictive, Integration systemes (IoT, MES, ERP, SCADA), IA Generative & Agentique (LLMs, MCP, RAG), Digital Twin & Edge Computing |
| 42 | aymericmoulet | Aymeric Moulet | Agentic Full Stack AI Developer | 400 €/jour | Paris | — | — | 10 | LLM (Gemini, Mistral, Claude), RAG, Langchain, n8n, MCP |
| 43 | khalilezddini | Khalil Ezddini | Ingénieur en Intelligence Artificielle | 150 €/jour | Paris | — | — | 5 | Python, LLM, Agents IA, MCP, Data science |
| 44 | derhen | Derhen Casabianca Houlle | Intégration IA & Automatisation · SaaS/E-commerce | 600 €/jour | Marseille | — | — | 49 | Agents IA, LLM, Automatisation, Intégration API, Architecture logicielle |
| 45 | abdellahbourbia | Abdellah Bourbia | Développeur .NET / React \| Agents IA & Claude Code | 400 €/jour | Toulouse | — | — | 50 | .NET, JavaScript, Claude Code, IA générative, MCP |
| 46 | jukefr | Kay Jullien | Agentic Engineer · Pour boîtes qui shippent | 650 €/jour | Paris | — | 5 | 46 | IA Agentique, bun, FastAPI, LLM, Agentic AI |
| 47 | mohamedelbadri | Mohamed El  Badri | Senior Java Backend \| Spring Boot, Microservices | 600 €/jour | Paris | — | — | 48 | Java, React.js, Spring boot, Kotlin, IA Générative (Claude, MCP, Copilot) |
| 48 | benjaminraimond | Benjamin Raimond | CTO hands-on \| MVP en 15 jours | 600 €/jour | Montpellier | — | — | 26 | Automatisation IA, intelligence artificielle, Python, MCP, LLM |
| 49 | nbeny | Nicolas Beny | Developpeur Full Stack | 600 €/jour | Wimereux | — | — | 49 | MCP, intelligence artificielle, IA générative, Web scraping, React |
| 50 | afekamiri | Afek Amiri | AI Engineer | 650 €/jour | Paris | — | — | 35 | Python, SQL, LLM, RAG, MCP |
| 51 | houssemtorjmen | Houssem Torjmen | Senior Java \| Spring boot \| Kafka | 600 €/jour | Paris | — | — | 23 | Java, Spring boot, Apache Kafka, Angular, Python |
| 52 | alexycarlier | Alexy C. | Senior Fullstack Developer \| TS - Node - Vue - AI | 650 €/jour | Paris | — | 5 | 62 | Fullstack, IA générative, SAAS, Typescript, MCP |
| 53 | romaincadarsi | Romain Cadarsi | Ingénieur Web Full-Stack & IA | 620 €/jour | Montpellier | — | — | 50 | Symfony, Web Performance, User Experience Design, MCP, OpenClaw |
| 54 | mariusrang | Marius Rang | Ingénieur IA — Automatisation & Agents intelligent | 450 €/jour | Paris | — | — | 5 | Agents IA, Python, IA générative, Claude, MCP |
| 55 | ayoubzouhri | Ayoub Z. | AI Engineer \| AI Agents, MCP, Automatisation | 350 €/jour | Lyon | — | — | 22 | Python, MCP, AI Agents, RAG, MLOps |
| 56 | valentinhaultcoeur | Valentin Haultcoeur | AI Integration Developer \| MCP Server Specialist | 600 €/jour | Péronne | — | — | 10 | MCP, Typescript, API REST, Cloudflare Workers, Node.js |
| 57 | lucasblanchard2 | Lucas Blanchard | Développeur Full-Stack \| Next.js,TypeScript,Python | 350 €/jour | Bordeaux | — | — | 13 | Next.js, Node.js, Docker, AI Automation, MCP |
| 58 | alanviollier | Alan Viollier | Ingénieur R&D IA/ML | 550 €/jour | Paris 20 Ménilmontant | — | — | 5 | MCP, Python, intelligence artificielle, Développement Back-End, Research and Development (R&D) |
| 59 | kayzenweb | Kayzen Web | Chef de projet digital, développeur et SEO | 500 €/jour | Lyon | — | — | 5 | Développement full-stack, Création d'applications web complexes, Automatisation & No Code, intégration d'IA générative, agents IA, MCP, SEO technique & Performance |
| 60 | cyrilalfaro | Cyril Alfaro | 3 x CTO / Développeur Fullstack / Devops | 650 €/jour | Toulouse | — | 5 | 49 | MCP, Fullstack, DevOps, Node.js, CTO |
| 61 | achreftlili | Achref Tlili | Senior AI Engineer | 700 €/jour | Paris | — | — | 22 | Agent IA, MCP/A2A, Agent Deployment, LangGraph / ADK, Context engineering |
| 62 | marcdonoso | Marc Donoso | Expert Automatisation \| n8n \| Agent IA \| RAG \| MCP | 555 €/jour | Grenoble | — | 5 | 27 | n8n, Agent IA, RAG, MCP, Workflow automation |
| 63 | sachadossantosalmeida | Sacha Dos Santos Almeida | Agent IA \| RAG & MCP \| n8n | 450 €/jour | Paris | — | 5 | 19 | Agent IA, intelligence artificielle, n8n, RAG, MCP |
| 64 | gwenaelbonnafoux | Gwenaël Bonnafoux | AI Agent Engineer · Claude · MCP · Automation | 550 €/jour | Paris | — | 5 | 47 | Claude, Automatisation IA, Agents IA, intelligence artificielle, MCP |
| 65 | thienyllmagentia | Thiény K. | Développeur LLM \| FDE \| Agent Python TS RAG MCP | 700 €/jour | Paris | — | 5 | 45 | RAG, LLM, Agent IA, Python, MCP |
| 66 | ganb | Gilbert Anthony Barouch | Architecte d'agents IA — OpenClaw, Hermes, MCP | 900 €/jour | Paris | — | 4.9 | 24 | Agent IA, Automatisation IA, MCP, OpenClaw, LLM |
| 67 | clementremillieux | Clément Remillieux | Ingénieur IA \|  Agent \| Automatisation \| Data | 600 €/jour | Paris | — | 5 | 48 | Chatbot, Claude, MCP, Automatisation, SAAS |
| 68 | augustincombes | Augustin Combes | Expert MCP & Agents IA | 650 €/jour | Paris 4e Arrondissement | — | 4.5 | 24 | MCP, LLM, IA générative, AI Agents, Python |
| 69 | sarahzouinina | Sarah Zouinina | Senior AI Engineer – RAG \| Agentic AI | 780 €/jour | Paris | Supermalter | 5 | 37 | Google ADK, Multimodal AI, MCP, RAG, AI Agent |
| 70 | alexisribadeaudumas | Alexis Ribadeau Dumas | IA & Automatisation \| Agents IA \| Claude | 650 €/jour | Lyon | — | 5 | 17 | intelligence artificielle, LLM, RAG, Agent IA, MCP |
| 71 | remigallego1 | Rémi G. | Développeur Expert Fullstack: React / TypeScript | 400 €/jour | Grenoble | — | 5 | 23 | MCP, Next.js, Développeur TypeScript, React.js, React Native |
| 72 | jeanvincentquilichini | Jean-Vincent Q. | AI Engineer Fullstack Architect·LangGraph·RAG·MCP | 600 €/jour | Paris | Supermalter | 4.9 | 45 | Agent IA, MCP, RAG, LLM, n8n |
| 73 | sylvainjalbert | Sylvain Jalbert | Ingénieur IA / Full Stack | 500 €/jour | Paris | — | 5 | 23 | IA et analyse de données, MCP, Node.js, Développement web fullstack, LLM |
| 74 | camilleislasse | Camille Islasse | Sylius \| Symfony | 450 €/jour | Le Puy-en-Velay | — | — | 8 | MCP, PHP, Symfony, Sylius, Artificial Intelligence (AI) |
| 75 | tarikabbas1 | Tarik Abbas | Ingénieur DevOps & Cloud AWS - Spécialiste IA | 750 €/jour | Paris | — | — | 5 | Bedrock, Terraform, MCP, Ansible, Amazon Web Services |
| 76 | ducvinhlai | Duc Vinh Lai | Architecte Plateformes Microsoft & Intégration AI | 1 500 €/jour | Paris | — | — | 16 | Power Platform, Microsoft Dataverse, Power Pages, Anthropic Claude, Microsoft Power Pages |
| 77 | jonathansaid | Jonathan Saïd | Expert Automatisation IA \| Agents IA, n8n, CRM | 425 €/jour | Marseille | — | — | 46 | n8n, Agents IA, CRM, Workflow, Automatisation IA |
| 78 | monabove | Mona B. | RAF - Pennylane - Intégration API & automatisation | 600 €/jour | Lyon | Supermalter | 5 | 20 | Pennylane, API, Reporting, MCP, Intégration |
| 79 | nbouyaakassinga | N'Bouyaa Kassinga | Senior AI & LLM Engineer \| RAG & AI Agents | 750 €/jour | Paris | — | — | 31 | AI Engineer, Large Language Models — LLM, Retrieval-Augmented Generation (RAG), AI Agents / Agentic AI, Generative AI |
| 80 | dimitrihertz | Dimitri Hertz | Senior AI engineer \| Agents IA \| RAG \| MCP | 650 €/jour | Strasbourg | — | 5 | 42 | intelligence artificielle, LLM, RAG, Agent IA, MCP |
| 81 | hurettimothee | Huret Timothée | Ingénieur IA/Machine Learning | 700 €/jour | Saumur | — | — | 42 | Machine learning, Data science, LLM, RAG, MCP |
| 82 | hamzaabqar | Hamza A. | Tech Lead – Backend, Cloud, IA, & Transformation | 700 €/jour | Élancourt | — | — | 50 | DevOps, Java, Spring boot, MCP, LLM |
| 83 | edoardogenissel1 | Edoardo Genissel-Monsallier | Développeur Fullstack IA | 465 €/jour | Paris | Supermalter | 5 | 34 | Python, Agent IA, MCP, RAG, intelligence artificielle |
| 84 | christopherhead1 | Christopher Head | Ingénieur IA \| Claude ·MCP ·Agents ·RAG ·FastAPI | 490 €/jour | Gouvieux | — | — | 15 | Python, LLM, Prompt engineering, RAG, FastAPI |
| 85 | rubensamy | Ruben Samy | AI ENGINEER \| AGENTIC SYSTEMS | 560 €/jour | Montpellier | — | — | 25 | LangGraph, Langchain, MCP Server, RAG, Python |
| 86 | sebastienalfaiate | Sébastien Alfaiate | Lead Developer PHP \| Symfony \| Laravel (Certifié) | 650 €/jour | Paris | — | 5 | 48 | PHP, Symfony, Laravel, MCP, MCP Server |
| 87 | alexandresoteras | Alexandre Soteras | AI Engineer • Agents IA, LLM, MCP • Full-Stack | 600 €/jour | Dax | — | 5 | 24 | intelligence artificielle, LLMs, MCP, PHP Symfony, Next.js |
| 88 | alexandrechaimbault | Alexandre Chaimbault | Builder Web & Formateur IA \| Claude Code \| MCP | 450 €/jour | Marseille | — | 5 | 37 | Création de sites web, Claude Code, Agent IA, MCP, SEO |
| 89 | jeremyleal1 | Jérémy Leal | Expert Automatisation & IA \| n8n · Make · MCP | 700 €/jour | Paris | — | — | 5 | Automatisation IA, n8n, MCP Server, NestJs, React.js |
| 90 | michaelabelanski | Michael Abelanski | Architecte Solutions IA \| Intégration LLM | 690 €/jour | Paris | — | 5 | 42 | .NET, ServiceNow, react, OpenAI, Claude |
| 91 | achrafbenabdessalem | Achraf B. | QA Automation Architect \| AI Quality Engineering | 1 000 €/jour | Paris | — | — | 49 | QA Process, Automation Framework, artificial intelligence, QA Automation Strategy, Ai for testing |
| 92 | chriskayakaya | Chris K. | Développeur No Code - Web & Mobile | 500 €/jour | Nice | — | — | 26 | intelligence artificielle, Flutter, Database administration, Développement FullStack, Développement no code |
| 93 | pierreverfaillie | Pierre Verfaillie | Développeur IA \| Agents · Automatisation · Legacy | 650 €/jour | Lille | — | — | 32 | Product Management & MVP Delivery, Fullstack Development (Next.js / Node / TypeScript), Tech Team Sourcing & Talent Validation, Software as a Service (SaaS), Développeur IA |
| 94 | lucascomte | Lucas C. | Architecte IA \| Agents IA, RAG, LLM, | 450 €/jour | Paris | — | — | 27 | Agents IA, RAG, Architecture IA, LLM, Claude |
| 95 | nathanguihot | Nathan G. | Architecte IA - Agents, RAG & Automatisation | 600 €/jour | Paris | — | — | 17 | RAG, AI Agent, LLM, Python, Langchain |
| 96 | emmanueljo | Emmanuel J. | Senior AI and Full-Stack Engineer, LLM RAG SEO GEO | 750 €/jour | Paris | — | — | 46 | AI Agent, LLM, Fullstack, Web3, Claude |
| 97 | ryankrouchi | Ryan Krouchi | Data Engineer & AI Builder | 650 €/jour | Paris | — | — | 77 | Python, RAG, LLM & Agents IA, Pipelines de données, Qdrant |
| 98 | robinb | Robin B | Consultant IA Générative \| Automatisation No-Code | 440 €/jour | Orléans | — | — | 52 | Agent IA, Optimisation des processus, No code, Automatisation no code, intelligence artificielle |
| 99 | alexandrepinhas | Alexandre Pinhas | Agent IA \| Automation n8n \| Claude Code | 525 €/jour | Paris | Supermalter | 5 | 35 | Agent IA, Automatisation, Product Strategy, Change and Transformation Management, Claude Code |
| 100 | mariepalierne | Mariette Le Guellaff | Consultant IA senior  - Audit, formation, agents | 800 €/jour | Les Sables d'Olonne | — | — | 48 | Artificial Intelligence (AI), IA générative, Consultant IA, Audit IA, DSI de transition |
**Summary stats (n=100, computed from this page):** day-rate min €144, max €1,500, mean €577/day. Supermalter badge: 7/100. Cards with a visible rating: 28/100.

---
## Tag: `ai-agent` (proxy for Axis A — `coding agent` / `AI agent framework`)

Source: `https://www.malt.fr/s/tags/ai-agent-69cf759aaff77f733a6b296a?p=1` — page 1, **100 profile cards**.

**Caveat:** No tag literally named "coding agent" or "AI agent framework" exists in Malt's taxonomy (verified against the full 1,144-tag directory). `AI Agent` (tag created 2026-04-03) is the closest available proxy and was used per task instructions. This population is visibly BROADER than coding-agent-harness freelancers — it mixes AI/software engineers with marketing/automation/no-code consultants, product managers, and even a robotics developer and a product designer whose only overlap is the generic "AI Agent" skill tag. Treat this as a noisy upper-bound proxy for the Axis-A niche, not a clean measurement of it.

| # | Handle | Name | Headline | Day rate | City | Badge | Rating | #Skills | Sample skills |
|---|---|---|---|---|---|---|---|---|---|
| 1 | samuelsamukbg | Samuel B. | Dev Mobile, Web et Product Owner | 550 €/jour | Paris | — | — | 45 | React Native, AI Agent, Mobile development, product owner, iOS |
| 2 | elisabethhamel | Elisabeth Hamel | Développeuse web dans l'impact / associatif / ESS | 500 €/jour | Nantes | — | — | 45 | CSS3, JavaScript, Wordpress, Performances, AI Agent |
| 3 | johanmassin | Johan Massin | Architecte IA, agents LLM en production | 850 €/jour | Bordeaux | — | — | 56 | LLM, Agent IA, Automatisation IA, Agentic AI, Agents Autonomes |
| 4 | louisfredicenjakomolom | Louis Fredice N. | Lead Tech Fullstack & AI Engineer | 625 €/jour | Bordeaux | — | 5 | 39 | Front End Interface Development, Backend Service Development, Software Architecture, DevSecOps, AI Agent |
| 5 | hugosequier | Hugo Sequier | Consultant IA - Agents IA & Computer Vision | 600 €/jour | Paris | — | — | 18 | Computer Vision, Data science, Python, Machine learning, AI Agent |
| 6 | tomwilmshorst | Tom Wilmshorst | Fullstack developer - web, software & ai | 600 €/jour | Paris | — | — | 36 | Laravel, Apache Kafka, AI Automation, AI agent, artificial intelligence |
| 7 | eddineb | Eddine B. | Automation & AI Agent \| N8n & Make \| Airtable | 400 €/jour | Paris | — | — | 44 | Make, n8n, Airtable, AI Agent, AI Automation |
| 8 | kevinbenassuly | Kevin Benassuly | Data Scientist | 600 €/jour | Paris | — | — | 24 | Python, GenAI, Agentic Workflow, NLP, AI Automation |
| 9 | kinddia | Kind Dia | IT, Automation, AI | 150 €/jour | Paris | — | — | 5 | Process Automation, Deep Learning, Multi-Agent Systems, Node.js, AI / LLM Integration |
| 10 | shanmukhapreethamakella | Shanmukha Preetham Akella | Demand Planning & Data Analytics Consultant | 300 €/jour | Paris | — | — | 5 | Microsoft Excel, Python, AI Automation, ERP, AI Agent |
| 11 | xuanhuycao | Xuan-Huy C. | Senior Rust Engineer - Backend & Systems | 600 €/jour | Paris | — | — | 19 | Rust, AI Agent, Back-End development, Blockchain, Trading |
| 12 | emmanueljo | Emmanuel J. | Senior AI and Full-Stack Engineer, LLM RAG SEO GEO | 750 €/jour | Paris | — | — | 46 | AI Agent, LLM, Fullstack, Web3, Claude |
| 13 | meddhifallah | Med Dhifallah | AI System && Data Engineer | 400 €/jour | Paris | — | — | 15 | intelligence artificielle, Data visualisation, Python, Machine learning, AI Agent |
| 14 | anthonypiotrowski | Anthony Piotrowski | RAG, LLM Evals & AI Automation for Finance | 850 €/jour | Paris | — | — | 5 | AI Automation, Data science, RAG, AI Agent, LLM |
| 15 | rayanhamadeh | Rayan Hamadeh | Al & Automation Engineer | 150 €/jour | Paris | — | — | 6 | Machine learning, Deep Learning, LLM, API, AI Agent |
| 16 | ankurdixit | Ankur Dixit | Lead Solution Architect | 600 €/jour | Paris | — | — | 7 | AWS, DevOps, Java, Agentic AI, software architect |
| 17 | talhalatif | Talha Latif | Mobile App Developer | 240 €/jour | Paris | — | — | 9 | Flutter, Firebase, MongoDB, OpenAI, AI Agent |
| 18 | arnaudlacoste1 | Arnaud Lacoste | CPO & Co-fondateur | 300 €/jour | Marseille | — | — | 5 | product owner, Hubspot, Finance sector, AI Automation, AI Agent |
| 19 | abbasmustafa1 | Abbas Mustafa | AI / ML Engineer | 350 €/jour | Rennes | — | — | 23 | Machine learning, Agentic AI, LLMs, Deep Learning, FastAPI |
| 20 | aymanyouss1 | Ayman Youss | AI & Software Engineering | 200 €/jour | Paris | — | — | 33 | Python, C++, AI Automation, AI Agent, artificial intelligence |
| 21 | justindumascarr | Justin Dumas-Carr | AI Engineer / Claude Partner | 650 €/jour | Paris | — | — | 5 | AI Automation, AI Agent, Machine learning, Claude, Fullstack |
| 22 | shivamrandad | Shivam Randad | AI Video Creator | 225 €/jour | Paris | — | — | 5 | video creation, screenwriting, Generative AI Tools, AI Agents, Social media |
| 23 | surabhideb | Surabhi Deb | AI Automation Engineer | 293 €/jour | Paris | — | — | 11 | n8n, AI Agent, AI Automation, LLM, Python |
| 24 | guillaumevallee3 | Guillaume Vallée | Growth Operator Paid DTC Brands - AI Native | 350 €/jour | Paris | — | — | 5 | Media Buying, E-commerce, Stratégie créative, Tunnel de ventes, AI Agent |
| 25 | nathanguihot | Nathan G. | Architecte IA - Agents, RAG & Automatisation | 600 €/jour | Paris | — | — | 17 | RAG, AI Agent, LLM, Python, Langchain |
| 26 | antoinepierre2 | Antoine Pierre | Full Stack Engineer & AI Engineer | 125 €/jour | Caen | — | — | 10 | Python, C#, AI Agent, Typescript, Wordpress |
| 27 | mihirvaidya | Mihir Vaidya | STRATEGY & ANALYTICS | 200 €/jour | Paris | — | — | 5 | Machine learning, Python, AI Agent, AI Automation, Data analysis |
| 28 | aghilaszerrouki | Aghilas Zerrouki | Ai Engineer | 500 €/jour | Paris | — | — | 5 | Python, Machine learning, artificial intelligence, AI Agent, Docker |
| 29 | raniaabbes | Rania A. | Freelance Data & AI Consultant \| ML \| RAG/LLM | 400 €/jour | Paris | — | — | 13 | Machine learning, LLM, RAG, AWS, Data science |
| 30 | surriyabalachandar | Surriya Balachandar | Robotics Developer | 180 €/jour | Nantes | — | — | 5 | Python, ROS, AI Agent, simulation, physical AI |
| 31 | mostafaoukatisadegh1 | Mostafa Oukati Sadegh | AI Automation & Agentic Systems \| APIs, GTM | 250 €/jour | Nice | — | — | 5 | AI Agent, SAAS, AI Automation, Marketing Automation, Cloudflare |
| 32 | lucasperez5 | Lucas Perez | Consultant IA & Développeur | 450 €/jour | Avignon | — | — | 38 | AI Automation, AI Agent, Chatbot, Front-End development, Back-End development |
| 33 | zaraserobian | Zara Serobian | Software Developer | 125 €/jour | Nice | — | — | 5 | JavaScript, Programmation Python, C/C++, AI Agent, artificial intelligence |
| 34 | leriahuang | Leria H. | Product Owner – Plateforme IA & IT | 400 €/jour | Paris | — | — | 5 | Product Development, Agile method, AI Agent, UI Web Design, Data analysis |
| 35 | yipengli | Yipeng Li | assistant Chef de projet architecture | 500 €/jour | Paris | — | — | 5 | Codex AI agent, Revit, Autocad, Sketchup, Rhinoceros 3D |
| 36 | mugeshmurugaiyan1 | Mugesh Murugaiyan | Founder & Product Builder - Fintech | 125 €/jour | Paris | — | — | 19 | Fintech, Fullstack, AI Agent, Product design, AI Automation |
| 37 | mariyamihaylova | Mariya Mihaylova | Chef de projet / Delivery IT | 400 €/jour | Paris | — | — | 5 | Agile method, product owner, Requirements specification, AI Automation, AI Agent |
| 38 | albericmangin | Albéric Mangin | UX/UI Designer & Web Developer \| SEO-optimized web | 125 €/jour | Nancy | — | 5 | 11 | Développeur Web Front-end, Landing page, UI/UX Design, SEO, Mobile Design |
| 39 | stanhe | Stan He | Product Builder | 450 €/jour | Paris | — | — | 18 | Product management, LLM, AI Automation, Customer Journey, AI Agent |
| 40 | lisedelobel | Lise D. | Agentic AI Delivery Manager - Ex-KPMG | 1 200 €/jour | Paris | Supermalter | 5 | 47 | Business plan, Gestion de projet, Data science, AI Agent, Project Management |
| 41 | guillaumelefebvre1 | Guillaume Lefebvre | Ingénieur IA / LLM \| Docteur en IA | 850 €/jour | Paris | — | — | 15 | artificial intelligence, LLM, RAG, AI Agent, Python |
| 42 | cedrichuet | Cedric Huet | FullStack NextJS, React, AWS \| MVP Marketing | 550 €/jour | Paris | — | — | 39 | Product-minded development, Next.js, AWS / SST, Tailwind CSS, AI Agent |
| 43 | deyuli | Deyu Li | IA appliquée \| Ingénierie mécanique & visuels IA | 250 €/jour | Paris | — | — | 34 | intelligence artificielle, Simulation numérique, Programmation Python, Agent IA, AI Video Production |
| 44 | matthieuzeilas | Matthieu Zeilas | Consultant IA/AI AI Agent Fractional AI Lead\|3x | 500 €/jour | Paris | — | 5 | 45 | artificial intelligence, AI Automation, AI Agent, AI Strategy, IA Générative |
| 45 | ivanferrante | Ivan Ferrante | Innovation consultancy and accompanying services. | 800 €/jour | Paris | — | — | 44 | Management de l'innovation, Facilitation d'ateliers, AI Agent Development, artificial intelligence, Transformation digitale |
| 46 | gregoiremariot | Grégoire Mariot | Consultant IA - Agents IA en production | 790 €/jour | Paris | Supermalter | 5 | 49 | Artificial Intelligence (AI), LLM, Agent IA, AI Agent, AI Agents |
| 47 | mariaprivat | Maria Privat | Enterprise Intelligence Consultant (Freelance) | 550 €/jour | Toulouse | — | — | 14 | Business intelligence, AI Automation, MLOps, AI Agents & Chatbot Integration, Docker, API, MCP, RAG, CAG, Vectors |
| 48 | jeanmichelliedlied | Jean-Michel L. | AI Engineer x Data Engineer | 700 €/jour | Paris | — | 5 | 19 | Agentic AI, LangGraph, Python (Programming Language), Kubernetes, Forward Deployed Engineer |
| 49 | romanshevchenko | Roman Shevchenko | AI Engineer \| AI Architect \| FDE | 699 €/jour | Paris | — | — | 36 | LLM, RAG, MLOps, AI Agent, ASR |
| 50 | florianbastin1 | Florian B. | GenAI Engineer & Solution x Generative AI Lecturer | 870 €/jour | Paris | Supermalter | 5 | 54 | Generative AI, RAG, AI Agent, Microsoft Azure, Google cloud |
| 51 | asmaamakmouk | Asmaa Makmouk | LLM Engineer \| MLOps & Generative AI | 480 €/jour | Paris | — | — | 46 | IA générative, Agent IA, Chatbot IA, Python (Programming Language), MLOps |
| 52 | antoined2 | Antoine D. | Software Developer \| Data \| AI \| Full-stack | 333 €/jour | Lyon | — | — | 27 | Conseil, IA et analyse de données, Agents IA, LLM, MCP |
| 53 | benjamin-a | Benjamin A. | Head of Growth B2B, AI Automation, AI Agents | 900 €/jour | Paris | — | 5 | 35 | Growth hacking, Agents IA, AI Automation, BtoB Lead Generation, Marketing Ops |
| 54 | mathieuvandamme | Mathieu Van Damme | Web, Blockchain & AI Ecosystem Builder \| Formateur | 550 €/jour | Saint-Paul-Trois-Châteaux | — | — | 30 | Etude de besoin, Agent IA, Développeur Blockchain, Développeur Golang, Cosmos SDK |
| 55 | valentindosimont | Valentin Dosimont | Forward Deployed Engineer // DDD // Event Driven | 800 €/jour | Paris | — | — | 25 | Rust, Golang, PHP, Open Source, Agent IA |
| 56 | gregoryzavattero | Gregory Z. | IA \| Maintenance \| Data | 400 €/jour | Marseille | — | — | 13 | Microsoft Power BI, Agent IA, Automatisation IA, Python, Data science |
| 57 | alexandreboussemart | Alexandre B. | Directeur de projet - Transformation digitale | 800 €/jour | Nantes | — | — | 20 | Gestion de la relation client (CRM), Gestion de projet, Direction d'équipe, Agent IA, Eloqua |
| 58 | hiteshwalia | Hitesh Walia | Développeur Backend et Data scientist | 600 €/jour | Paris | — | — | 20 | artificial intelligence, AI Agent, Python, MCP, Amazon Web Services |
| 59 | arthurpouzargue | Arthur P. | AI Engineer \| RAG, Agents, Python, React | 550 €/jour | Paris | — | — | 14 | RAG, Python, React.js, LLM, AI Agents |
| 60 | louislecouturier | Louis Lecouturier | AI Engineer | 600 €/jour | Lille | — | — | 10 | Python, Langchain, CrewAI, LangGraph, Agent IA |
| 61 | isabellebarbier | Isabelle Barbier | Formation IA \| Intelligence Artificielle \| Data | 650 €/jour | Lyon | — | — | 49 | Formation IA, Automatisation IA, SQL, Jamovi, Agent IA |
| 62 | peterbrejassou | Peter Brejassou | Développeur WordPress & PHP - Sites sur-mesure | 550 €/jour | Poitiers | — | — | 23 | Wordpress, Développement Front-End, Agent IA, Administration système, PHP |
| 63 | stevenontivero1 | Steven O. | IA - Automatisation - Développement sur mesure | 300 €/jour | Aix-en-Provence | — | — | 14 | intelligence artificielle, ChatGPT, Claude Code, Automatisation, Automatisation IA |
| 64 | richardmuller | Richard M. | Orchestrateur IA Agent / Software Engineer | 500 €/jour | Paris 18e Arrondissement | — | — | 27 | Node.js, Agents IA, Orchestration IA, Claude, C |
| 65 | clementblanchette | Clément B. | Chef de projet énergie / Marketing | 350 €/jour | Bayonne | — | — | 37 | Energies renouvelables, Marketing stratégique, Gestion de projet, Agent IA, IRVE |
| 66 | paulrobert1 | Paul Robert | Développeur automatisation & IA | 440 €/jour | Paris | — | — | 12 | Automatisation n8n, Agent IA, Développement web, Développement Back-End, Programmation Python |
| 67 | matthieudaconceicao | Matthieu Da Conceicao | CTO hands-on \| IA, Productivité & Scalabilité | 550 €/jour | Paris | Supermalter | — | 20 | AI Agent, Cybersécurité, CTO, Tech Lead, Google cloud |
| 68 | johaniavarone | Johan Iavarone | AI Product Builder & Designer | 850 €/jour | Paris | — | — | 54 | Conception de base de données, IA générative, Automatisation IA, Agents IA, business software solutions |
| 69 | mathieunacry | Mathieu N. | Chef de projet SI | 750 €/jour | Paris | — | — | 35 | Gestion de projet, IA et analyse de données, Agent IA, IA générative, Architecture SI |
| 70 | pierrejeansappeymarinier | Pierre-Jean S. | Fullstack Dev / AI | 550 €/jour | Le Mans | — | — | 39 | Next.js, React.js, JavaScript, PostgreSQL, Agent IA |
| 71 | youssefelmkhantar | Youssef El Mkhantar | Développeur FullStack Typescript \| AWS \| LangChain | 575 €/jour | Paris | — | — | 40 | Typescript, React.js, Node.js, Amazon Web Services, Agents IA |
| 72 | alexandrehumeau | Alexandre Humeau | Chief Product Officer, Product Manager- SaaS, IA | 850 €/jour | Paris | — | 5 | 50 | Product management, Stratégie produit, Agent IA, Product Discovery, Product Delivery |
| 73 | pcauty | Peter Cauty | Principal Engineer | 750 €/jour | La Valette-du-Var | — | — | 25 | Agent IA, Automatisation IA, Laravel, Docker, PHP |
| 74 | gregoirethiolon | Grégoire Thiolon | Product Designer | 500 €/jour | Paris | — | — | 17 | User Experience Design, User Testing, User Research, Product design, Agent IA |
| 75 | francoisrochet | Francois Rochet | Consultant senior en transformation | 950 €/jour | Paris | — | — | 14 | Agent IA, IA générative, Conduite du changement, Transformation des organisations, coaching d'équipe |
| 76 | vincentdepaulnzotegouong1 | Vincent De Paul N. | Consultant IA & Automatisation \| ChatGPT & Copilot | 250 €/jour | Paris | — | — | 26 | Copilot Studio, AI Agents, Microsoft Copilot, Prompt engineering, Automatisation IA générative |
| 77 | adlaneould | Adlane Ould | AI Engineer \| Knowledge Systems • AI Agents • RAG | 450 €/jour | Paris | — | — | 23 | n8n, Claude, ChatGPT, AI Automation, AI Agent |
| 78 | danfluture | Dan Fluture | Product & Tech Lead - LLM, IA Agents & RAG | 650 €/jour | Annecy | — | — | 84 | Product management, SAAS, Prototypage rapide, Agents IA, RAG |
| 79 | khalilelghoul | Khalil E. | Developpeur Web FullStack React NextJs MVP SAAS | 350 €/jour | Paris | — | — | 14 | B2B SaaS, Next.js, Agent IA, Agents IA, AI Agent |
| 80 | thomasdravigney | Thomas Dravigney | Lead AI Architect \| AI Agents, RAG, Cloud & MLOps | 500 €/jour | Bordeaux | — | — | 13 | intelligence artificielle, Agent IA, RAG, Cloud computing, MLOps |
| 81 | karimdridi | Karim Dridi | Formation & Conseil IA | 900 €/jour | Montpellier | — | — | 9 | OpenAI, Anthropic, Agent IA, Prompt engineering, Clean Architecture |
| 82 | ilyasselfiguigui | Ilyass E. | Transforme ton Business avec l'IA | 300 €/jour | Paris | — | — | 17 | Agents IA, intelligence artificielle, Chatbots, API, n8n |
| 83 | stephanezibi | Stephane Zibi | Consultant IA \| Stratégie, agents & déploiement | 1 200 €/jour | Paris | Supermalter | — | 46 | Transformation digitale, intelligence artificielle, Stratégie d'entreprise, IA générative, Agent IA |
| 84 | khalilguedidi | Khalil Guedidi | Développeur Fullstack \| Expert Directus & IA | 550 €/jour | Paris | — | — | 18 | Next.js, Node.js, Intégration LLM, React.js, Agents IA |
| 85 | matysbeuriot | Matys B. | Growth Engineer \| CRO · Tracking · Automatisation | 600 €/jour | Paris | — | — | 26 | n8n, Python, intelligence artificielle, Agent IA, AI Automation |
| 86 | mamadouba2 | Mamadou B. | Expert No-Code \| Chef De Projet Digital | 550 €/jour | Paris 12e Arrondissement | — | — | 55 | Agent IA, Automatisation IA, Flutterflow, Claude, IA et analyse de données |
| 87 | pielrichard | Richard Piel | Expert Automatisation & Agents IA | 750 €/jour | Rennes | — | 4.6 | 12 | intelligence artificielle, Architecture logicielle, IA générative, Agent IA, Nuxt.js |
| 88 | nielsnete | Niels N. | Senior Webdesigner \| WordPress | 480 €/jour | Paris | — | — | 46 | Wordpress, intelligence artificielle, Agent IA, Identité visuelle, JavaScript |
| 89 | mathieubernardi | Mathieu Bernardi | Data Scientist \| RAG \| Agent IA agentique \| ML | 450 €/jour | Pégomas | — | — | 27 | IA générative, Indexation, IA RAG, Chatbot IA, Agent IA |
| 90 | thomasnogueira | Thomas Nogueira | Expert Automatisation - Agent IA - Rendez-vous.ai | 250 €/jour | Cannes | — | — | 26 | Agent IA, Création d'agents IA, Création d'agents IA personnalisés, agent ia vocal, Chatbot IA |
| 91 | richardurunuela | Richard Urunuela | Consultant IA pour formateurs & TPE | 550 €/jour | Nantes | — | — | 55 | Automatisation IA, IA Agentique, CI/CD, Agent IA, intelligence artificielle |
| 92 | wladimirdelcros | Wladimir Delcros | Expert Outbound · IA · Automatisation | 300 €/jour | Paris | — | — | 48 | Outbound Marketing, SEO, Agent IA, Automatisation n8n, Web Scraping |
| 93 | fredericaloe | Frédéric Aloé | Développeur Senior & Consultant IT / IA | 650 €/jour | Paris | — | — | 24 | Swift, React.js, mac, Node.js, Agent IA |
| 94 | louisbrotel | Louis Brotel | Business design & digital transformation | 800 €/jour | Paris | — | — | 32 | Transformation digitale, Business Process Design, Agent IA, Design Thinking, Stakeholder Management |
| 95 | nathansikati | Nathan Sikati | AI Engineer \| Agents IA \| RAG \| LLM \| Sécurité IA | 550 €/jour | Paris | — | — | 12 | Python, LangChain / LangGraph, RAG & Agents IA, LLM & IA Générative, FastAPI |
| 96 | antoinepuyo | Antoine P. | Data engineer spécialisé cloud | 780 €/jour | Paris | — | — | 27 | Data Engineering, Google cloud, AI Agent, Data gouvernance, Python |
| 97 | robindelattre | Robin Delattre | Référencement Google / SEO - profil technique | 600 €/jour | Grenoble | — | — | 41 | SEO, Webmarketing, Automatisation, LLM & Agents IA, Audit SEO |
| 98 | baptistemld | Baptiste Moulard | Chef de projet IA | 590 €/jour | Lyon | — | — | 31 | Business development, Gestion de projet, Corporate Innovation, IA générative, Agent IA |
| 99 | vincentdraghi | Vincent Draghi | Cybersécurité GRC \| Risques IA agentique,ISO 42001 | 720 €/jour | Paris | — | — | 26 | AI Agent, Cybersecurity, Cloud architect, GRC, Risk Management |
| 100 | samiribbou | Samir Ibbou | Architecte Solutions / Logiciels | 850 €/jour | Paris | — | — | 118 | IA générative, Agent IA, Amazon Bedrock, intelligence artificielle, Big Data |
**Summary stats (n=100, computed from this page):** day-rate min €125, max €1,200, mean €535/day. Supermalter badge: 5/100. Cards with a visible rating: 10/100.

---
## Tag: `python` (Reference niche — mature)

Source: `https://www.malt.fr/s/tags/python-59ca86906e6c295df40aa481?p=1` — page 1, **100 profile cards**.

| # | Handle | Name | Headline | Day rate | City | Badge | Rating | #Skills | Sample skills |
|---|---|---|---|---|---|---|---|---|---|
| 1 | yaakoubfajraoui | Yaakoub Fajraoui | Data Analyst , Consultant BI/Power BI | 650 €/jour | Paris | — | — | 34 | PySpark, Databricks, Microsoft Azure, SQL, Microsoft Power BI |
| 2 | hamzaachahour | Hamza A. | Développeur fullstack | 450 €/jour | Paris | — | — | 25 | FastAPI, Next.js, Software Architecture, Cloud AWS, Automatisation n8n |
| 3 | maduraquentin | Madura Quentin | Développeur Fullstack | 550 €/jour | Paris | — | — | 26 | Python, Vue.js, flask, Django, Machine learning |
| 4 | antoinekrajnc | Antoine Krajnc | data scientist \| Machine Learning \| Développeur | 500 €/jour | Paris | — | — | 28 | Data science, Python, Machine learning, Big Data, Cloud computing |
| 5 | achrafougdal | Achraf Ougdal | Data Engineer \| Azure, Python, SQL | 500 €/jour | Paris | — | — | 28 | Microsoft Power BI, Data Engineer, Data analysis, Python, Microsoft Azure |
| 6 | sebastienemonet | Sébastien E. | Dévelopeur, maintenance, analyse et conseils | 800 €/jour | Antibes | — | — | 29 | C++, Software Craftsmanship, Rust, Python, Coaching |
| 7 | ayoubelkrati | Ayoub El Krati | CTO & Développeur Full Stack | 125 €/jour | Paris | — | 5 | 9 | Backend Service Development, External API integration, Front End Interface Development, Agile Project Management, Software Architecture |
| 8 | alicemads | Arij S. | Senior Machine Learning Engineer | 700 €/jour | Paris 7e Arrondissement | — | — | 15 | Machine learning, LLM, Finetuning, RAG, Ray |
| 9 | anthonycadet | Anthony Cadet | AI Engineer | 700 €/jour | Ivry-sur-Seine | — | — | 25 | Git, Python, PostgreSQL, Langchain, LangGraph |
| 10 | cchapuis | C Chapuis | Intégration test automatisation | 450 €/jour | Nice | — | — | 23 | intégration, test, automatisation, istqb, devops |
| 11 | matthieupuylaurent | Matthieu Puylaurent | Développeur python | 400 €/jour | Paris | — | — | 49 | Python, JavaScript, PHP, SEO, Bootstrap |
| 12 | faysalyatim | Faysal Yatim | Data Scientist | 600 €/jour | Paris | — | — | 15 | Python, Machine learning, Data science, SQL, Data visualisation |
| 13 | abdobougaa1 | Àbdó Bougaà | Software Engineer | 128 €/jour | Paris | — | — | 20 | JavaScript, PHP, Python, Node.js, React.js |
| 14 | matiboux | Mathieu Guérin | Développeur Web Full-Stack | 400 €/jour | Paris | — | — | 47 | PHP, JavaScript, SQL, Data science, Python |
| 15 | choudharysureshkumar | Choudhary Suresh Kumar | Data Scientist / LLM / AI Engineer | 250 €/jour | Paris | — | — | 36 | Python, Machine learning, MySQL, Data science, Scikit-learn |
| 16 | beyemeludovic | Beyeme Ludovic | Crédit Risk Quant/sas développeur/Data analyste | 650 €/jour | Paris | — | — | 15 | Python, Data science, Data visualisation, Machine learning, Analyse de données |
| 17 | mamychristianrakotonarivo | Mamy Christian Rakotonarivo | Développeur Python, Data & Automatisation Workflow | 150 €/jour | Paris | — | — | 27 | Python, PostgreSQL, Data integration (ETL, ELT and data warehousing), Backend Service Development, Data Pipelines and Warehousing |
| 18 | miguelfoguila | Miguel Foguila | Développeur fullstack | 150 €/jour | Saint-Denis | — | — | 5 | Java, Python, intelligence artificielle, Design logo, Réseaux sociaux |
| 19 | moshecohen2 | Moshe Cohen | Développeur fullstack | 650 €/jour | Paris | — | — | 62 | Python, PHP, JavaScript, odoo, MySQL |
| 20 | charlyzoungrana | Charly Zoungrana | Développeur Full Stack Angular && Spring Boot | 180 €/jour | Paris | — | — | 8 | HTML5/CSS3, JavaScript, Angular, Java Spring Boot, Java |
| 21 | thomassoloherison | Thomas Soloherison | Data Engineer | 650 €/jour | Bordeaux | — | — | 7 | Data Pipeline, ETL, intelligence artificielle, Big Data, Python |
| 22 | denniswambugu | Dennis Wambugu | Freelance AI Trainer & Mechanical Design | 400 €/jour | Paris | — | — | 5 | SolidWorks, AutoCad, Adobe Photosh, Python, C++ |
| 23 | nenadaksentijevic | Nenad Aksentijevic | AI Engineer | 400 €/jour | Paris | — | — | 5 | Python, AI Automation, artificial intelligence, DevOps, Machine learning |
| 24 | ahmede | Ahmed E | Financial data analyst, saas developer | 130 €/jour | Paris | — | — | 14 | Python, Typescript, Machine learning, Finance, Finance d'entreprise |
| 25 | samidardar | Sami Dardar | Data Scientist/AI engineer | 300 €/jour | Lille | — | — | 5 | Python, Machine Learning & Deep Learning, Data science, AI Engineering, LLMs |
| 26 | kevinbenassuly | Kevin Benassuly | Data Scientist | 600 €/jour | Paris | — | — | 24 | Python, GenAI, Agentic Workflow, NLP, AI Automation |
| 27 | abdelkadersadouni | Abdelkader Sadouni | Apprenti Ingénieur en développement logiciel 5G NR | 220 €/jour | Paris | — | — | 5 | C++, Linux, Python, Git, Jenkins |
| 28 | marleneleroy | Marlène Le Roy | Géomaticien Cartographe | 500 €/jour | Montpellier | — | — | 5 | QGIS, PostGIS, Python, SQL, Inkscape |
| 29 | aminearcha | Amine Archa | Data Engineer \| Databricks & Microsoft Fabric | 450 €/jour | Paris | — | — | 37 | Python, Databricks, Microsoft Fabric, SQL, Apache Spark |
| 30 | mariemelleuch | Mariem Elleuch | Ingénieur DevOps SRE | 650 €/jour | Paris | — | — | 5 | Python, CI/CD, Microsoft Azure, Terraform, Ansible |
| 31 | laxmipandey | Laxmi P. | system engineer | 293 €/jour | Toulouse | — | — | 5 | technical documentation, API documentatation, System engineering, Python, software development |
| 32 | levisdevdasmbimboengouang | Levis Devdas Mbimbo Engouang | Lead Consultant Data Architecture | 650 €/jour | Paris | — | — | 5 | Amazon Web Services, Python, DevOps, Kubernetes, Data Engineer |
| 33 | shanmukhapreethamakella | Shanmukha Preetham Akella | Demand Planning & Data Analytics Consultant | 300 €/jour | Paris | — | — | 5 | Microsoft Excel, Python, AI Automation, ERP, AI Agent |
| 34 | bentopoko | Bento Poko | Data Engineer / Full Stack Developer / Business | 350 €/jour | Nice | — | — | 48 | Python, Linux, SQL, airflow, Node.js |
| 35 | florianallard | Florian Allard | Power BI Specialist | 800 €/jour | Paris | — | — | 13 | Microsoft Power BI, Reporting, Microsoft Excel, Dashboard, Data visualisation |
| 36 | astrihernandezlanza | Astri Hernandez Lanza | Data Analyst | 240 €/jour | Paris | — | — | 48 | Microsoft Power BI, Data visualization, Data analysis, Database administration, Machine learning |
| 37 | arthurdunis | Arthur Dunis | Ingénieur mécanique - impression 3D & prototypage | 400 €/jour | Saint-Etienne | — | — | 11 | CAO, Python, Impression 3D, Rétro-ingénierie, Conception mécanique |
| 38 | federicbally1 | Federic Bally | Python \| Automatisation Excel \| Web Scraping | 200 €/jour | Paris | — | — | 20 | Python, Pandas, Microsoft Excel, Git, Web Scraping |
| 39 | hanafkiri | Hana F. | Data & AI Consultant \| Power BI • SQL • Python | 250 €/jour | Paris | — | — | 5 | Python, SQL, Microsoft Power BI, Machine learning, Data analysis |
| 40 | reginachitralla | Regina Chitralla | Data Analytics Consultant | 750 €/jour | Strasbourg | — | — | 5 | Analyse de données, Data visualisation, Python, SQL, Technical project management |
| 41 | juliengiraud4 | Julien G. | Consultant IA & Automatisation des Processus | 400 €/jour | Paris 16 Passy | — | — | 6 | n8n, JavaScript, Python, Airtable, API |
| 42 | meddhifallah | Med Dhifallah | AI System && Data Engineer | 400 €/jour | Paris | — | — | 15 | intelligence artificielle, Data visualisation, Python, Machine learning, AI Agent |
| 43 | yousseffjactthar | Yousseff Jactthar | Senior Product Data Analyst - Matching | 250 €/jour | Paris | — | — | 8 | Innovation, consulting, Data visualisation, SQL, Python |
| 44 | abdelkarimdouadjia | Abdelkarim Douadjia | Machine learning developer | 600 €/jour | Paris | — | — | 5 | Python, NLP, Pytorch, AWS Fargate, Docker |
| 45 | jeromeportier | Jérôme Portier | Développeur | 579 €/jour | Paris | — | — | 5 | Typescript, Docker, Python, QA testing, Cloud AWS |
| 46 | melissacassan | Mélissa Cassan | Ingénieure Machine Learning, Data Python | 350 €/jour | Paris | — | — | 5 | Python, Time Series Analysis, Streamlit, Data Engineering, Machine learning |
| 47 | mathisbayiha | Mathis Bayiha | Full stack / Web / App Developer | 210 €/jour | Paris | — | — | 5 | React.js, Java, Node.js, Python, Typescript |
| 48 | basileatsougan | Basile Atsougan | Développeur Full stack Django \| Next.js \| React.js | 260 €/jour | Paris | — | — | 15 | Python/Django, React.js, Next.js, Typescript, Amazon Web Services |
| 49 | praneethpenuganti | Praneeth Penuganti | Data analyst | 650 €/jour | Paris | — | — | 5 | Python, Microsoft Power BI, Tableau software, SQL, Pytorch |
| 50 | ammarkhaskhoussi | Ammar Khaskhoussi | Développeur Full Stack \| Web & IA | 450 €/jour | Nantes | — | — | 5 | Python, Agnet IA, n8n, RAG, Wordpresse |
| 51 | adrienbleau | Adrien Bleau | Optimization Engineer | 500 €/jour | Toulon | — | — | 5 | Optimization, Problem solving, Python, Strategic planning, Back-End development |
| 52 | aleksandrpanteleev | Aleksandr P. | Développeur Python & SQL \| Automatisation ETL & BI | 370 €/jour | Clichy | — | — | 21 | Microsoft Power BI, SQL, Python, Data visualization, DAX |
| 53 | philipaustin | Philip Austin | Embedded Software Consultant | 600 €/jour | Paris | — | — | 5 | Embedded Systems, C, RTOS, Python, Agile method |
| 54 | swapnilsahu | Swapnil Sahu | Senior Analyst | 200 €/jour | Paris | — | — | 5 | Microsoft Excel, Microsoft Power BI, Python, Node.js, React.js |
| 55 | amranerahmani | Amrane Rahmani | Data scientist | 400 €/jour | Paris | — | — | 5 | Python, LLM, SQL, Docker, React.js |
| 56 | charlespoisson | Charles Poisson | Senior SW Engineer AI, Automation, Release and QA | 700 €/jour | Nantes | — | — | 5 | AI Automation, Python, QA testing, Technical project management, Machine learning |
| 57 | abbasmustafa1 | Abbas Mustafa | AI / ML Engineer | 350 €/jour | Rennes | — | — | 23 | Machine learning, Agentic AI, LLMs, Deep Learning, FastAPI |
| 58 | haitamhansali | Haitam Hansali | Contrôleur de gestion | 650 €/jour | Paris | — | — | 5 | Power BI DAX, Python, SAP, Power Automate, Microsoft Excel |
| 59 | damiengouriet | Damien Gouriet | AI & Product Builder | 800 €/jour | Bourg-Saint-Maurice | — | — | 15 | artificial intelligence, IT Architecture, Product Development, IT Strategy, Tech Lead |
| 60 | michelechawich | Michèle Chawich | Statistics / biostatistics / Data analysis | 350 €/jour | Paris | — | — | 5 | R studio, Python, User Research, Data science, Machine learning |
| 61 | daggrinberg | Dag Grinberg | Data Scientist | 450 €/jour | Toulouse | — | — | 5 | Machine learning, Python, Deep Learning, Pytorch, Communication |
| 62 | mohammedatmane3 | Mohammed Atmane | Architecte Technique/Applicatif, Technical leader | 640 €/jour | Paris | — | — | 5 | Architecture technique, Architecture applicative, Développement Java, Développement Python, Usine logicielle |
| 63 | nirinanjock | Nirina Njock | Data Scientist | 300 €/jour | Paris | — | — | 40 | Publicité, Marketing, IA et analyse de données, Python, R |
| 64 | oussamaassili | Oussama Assili | SRE/DevOps Engineer \| 3x AWS Certified | 460 €/jour | Paris | — | — | 23 | Cloud computing, Cost Reduction, DevOps, Python, Kubernetes |
| 65 | anthonymemma | Anthony Memma | Concepteur développeur d'application | 600 €/jour | Lille | — | — | 12 | Gestion de projet Agile / Scrum, Développement Full-Stack, Architecture & DevOps, Sécurité & conformité RGPD, Data Scientist Python |
| 66 | arthurtestard | Arthur T. | AI Scientist/Applied science | 667 €/jour | Paris | — | — | 29 | Python, Machine learning, Data Scientist PyTorch, Large Language Models, JavaScript |
| 67 | timotheeredouin | Timothée Redouin | Développeur Full-Stack & IA (Python, API, ML) | 250 €/jour | Paris | — | — | 24 | Python, API, Machine learning, Data science, Développement full-stack |
| 68 | vincentventalon | V . | Senior Data engineer AWS (FR/EN) | 800 €/jour | Paris | — | — | 32 | AWS CloudFormation, Python, Amazon Web Services (AWS), Data Engineer, ETL |
| 69 | hichamtazi | Hicham Tazi | Lead AI Engineer | 800 €/jour | Paris | — | — | 15 | Python, Microsoft Azure, Data science, artificial intelligence, software architect |
| 70 | mateofavard | Mateo Favard | Développeur full stack, devops, Cloud admin | 150 €/jour | Dijon | — | — | 7 | Docker, Kubernetes, Python, Cloud AWS, DevOps |
| 71 | ridhamejri1 | Ridha Mejri | Software Engineer | 500 €/jour | Paris | — | — | 21 | Python, Node.js, React.js, FastAPI, AWS |
| 72 | corentinbourgeois | Corentin B. | Energy Trading Data Engineer \| Rust Python AWS | 600 €/jour | Grenoble | — | — | 22 | SQL, Rust, Python, AI Automation, Streamlit |
| 73 | dylangay | Dylan Gay | Ingénieur DevOPS IA | 400 €/jour | Paris | — | — | 50 | Python, Node.js, Microsoft Excel, Automatisation, Notion |
| 74 | yoanngarcia1 | Yoann Garcia | Ingénieur DevOps International et Product Owner | 350 €/jour | Valence | — | — | 16 | Gestion de projet, Méthode agile, DevOps, Tooling, Python |
| 75 | angedaviddadie | Ange David Dadié | Développeur Full stack free-lance | 500 €/jour | Paris | — | — | 13 | Java, Python, HTML/CSS/JS, Kotlin, PHP |
| 76 | jeremymoebel | Jeremy Moebel | AI Engineer | 400 €/jour | Paris | — | — | 5 | Python, Machine learning, Deep Learning, Data science, Pytorch |
| 77 | emmanueladoum1 | Emmanuel Adoum | Software & AI engineer | 250 €/jour | Paris | — | — | 11 | Git/Github, JavaScript, Node.js, Python, React.js |
| 78 | hamzakarmoudi | Hamza Karmoudi | Développeur full stack Symfony Angular | 445 €/jour | Marseille | — | — | 5 | PHP, JavaScript, Python, MySQL, PostgreSQL |
| 79 | blaisemartin1 | Blaise Martin | Tout fair | 300 €/jour | Grenoble | — | — | 8 | organisation, Travail rapide, Bonne culture générale, coach sportif, Programmation Python |
| 80 | ramdaniramdane | Ramdani Ramdane | Full stack developer \| linux system adminstration | 130 €/jour | Clermont-Ferrand | — | — | 25 | JavaScript, Bash scripting, Python, C, Cli |
| 81 | estellepamen1 | Estelle Pamen | Full stack developer | 263 €/jour | Lyon | — | — | 5 | Expo, Django, Azure DevOps, Python, User Experience Design |
| 82 | abelwedina | Abel Wedina | Consultant Data & Automatisation Finance | 500 €/jour | Paris | — | — | 23 | Python, Microsoft Power BI, VBA, Comptabilité, Finance |
| 83 | haiyenvu | Hai Yen Vu | Senior AI Product Engineer & Data Scientist | 600 €/jour | Paris | — | — | 6 | Python, Data science, Agent IA, Machine learning, RAG |
| 84 | ryankrouchi | Ryan Krouchi | Data Engineer & AI Builder | 650 €/jour | Paris | — | — | 77 | Python, RAG, LLM & Agents IA, Pipelines de données, Qdrant |
| 85 | maximebauer | Maxime Bauer | Développeur Full-Stacl | 500 €/jour | Metz | — | — | 5 | FastAPI, React.js, OCPP, Python, intelligence artificielle |
| 86 | bernardokwampah2 | Bernard Okwampah | AI Engineer · RAG & Full-Stack Developer | 450 €/jour | Paris | — | — | 37 | Python, artificial intelligence, RAG, Next.js, Typescript |
| 87 | cristianmg | Cristian M. | Odoo Software Developer | 300 €/jour | Nantes | — | — | 22 | ERP Odoo, Python, PostgreSQL, Java, JavaScript |
| 88 | nourabdessadok | Nour Abdessadok | Agent la , développement de site internet | 400 €/jour | Paris | — | — | 5 | Artificial Intelligence (AI), Python, Développement full-stack, API Integration, Automatisation |
| 89 | zaraserobian | Zara Serobian | Software Developer | 125 €/jour | Nice | — | — | 5 | JavaScript, Programmation Python, C/C++, AI Agent, artificial intelligence |
| 90 | shaisekkai | Shay Sekkai | Développeuse automatisation (IA, Python et API) | 550 €/jour | Paris | — | — | 5 | Automatisation, Python, intelligence artificielle, API, Web Scraping |
| 91 | leonardomarra | Leonardo M. | AV engineer, IT consultant and Video technician | 650 €/jour | Paris | — | — | 36 | Windows Intune, Microsoft Azure, AnalogWay Aquilon, VMWARE, Python |
| 92 | arthurbarbaray | Arthur B. | Fullstack /Engineer Manager/ Architect/ Tech Lead | 650 €/jour | Paris | — | — | 50 | C#, Python, Fullstack, Typescript, Java |
| 93 | alilaloun | Ali Laloun | Data Analyst | 500 €/jour | Toulouse | — | — | 5 | Python, Microsoft Power BI, SQL, Dataiku, automation |
| 94 | dilantonye1 | Dilan Tonye | Développeur Web full stacks | 250 €/jour | Paris | — | — | 5 | Next.js, Flutter, React.js, Python, JavaScript |
| 95 | mugishasamuel | Mugisha Samuel | Data & Operations Analyst | 500 €/jour | Paris | — | — | 12 | Python, SQL, Data analysis, React.js, Power BI |
| 96 | oliviernallet1 | Olivier N. | AI Accelerator - Token Cost Optimizer | 600 €/jour | Cannes | — | — | 25 | Python, JavaScript, Java, C++, Claude |
| 97 | brunocolque | Bruno Colque | Analyste BI | 500 €/jour | Paris | — | — | 11 | Azure DevOps, Python, Databricks, PL/SQL, Scala |
| 98 | mohamedtahermasrouki | Mohamed Taher Masrouki | Experienced Embedded Software Engineer | 400 €/jour | Paris | — | — | 5 | C++, ARM, Linux, Python, Yocto |
| 99 | marcalexandreespiaut | Marc-Alexandre Espiaut | Ingénieur Data & IA \| Python, R | 500 €/jour | Bordeaux | — | — | 36 | Python, R, MLOps, Data science, Analyse de données |
| 100 | mohamedabdelweodud | Mohamed Abdel Wedoud | X \| Devops \| Ingénieur Data et IA \| Expert Python | 600 €/jour | Paris | — | — | 5 | Python, React.js, SQL, Deep Learning, MLOps |
**Summary stats (n=100, computed from this page):** day-rate min €125, max €800, mean €451/day. Supermalter badge: 0/100. Cards with a visible rating: 1/100.

**Reference-niche comparison so far:** `python` (mature, mean €451/day) vs `mcp` (mean €577/day) vs `ai-agent` proxy (mean €535/day) — both AI-agent-related tags command higher day rates than the mature Python reference niche on this sample.

---
## Search: `MCP server` (the one precious `/s?q=` query, spent exactly once per session budget)

Source: `https://www.malt.fr/s?q=MCP+server`

**This search was NOT wall-blocked** — it was the first `/s?q=` query of this browser session, so it rendered fully logged-out (confirmed `isWhoAreYou: false`, URL stayed at `/s?q=MCP+server`, did not redirect to `/who-are-you`).

### Headline count — NOT saturated this time

Verbatim on-page heading: **"94 freelances "MCP server" disponibles"**.

Note on the reference doc's caveat: the recon doc for other queries (e.g. `q=kubernetes`, `s/tags/mcp-...`) found the headline saturates at "Plus de 300" and is unusable as a metric. For `MCP server`, 94 is well under that cap, so **this headline number (94) is plausibly a real, non-saturated count** — though Malt does not publish its counting methodology, so treat it as an approximate figure from Malt's own search index rather than a guaranteed-exact count.

### Facet panel (exact integers, from a DOM query — the panel is collapsed/hidden by default and does not appear in `body.innerText` without querying node text directly)

**Niveau d'expérience (Seniority):**
- 0-2 ans (5)
- 3-7 ans (25)
- 8-15 ans (47)
- 16 ans et + (17)

**Spécialité (Skills) — top 6 shown, "Voir plus (7)" indicates more hidden:**
- Python (32)
- React.js (31)
- Node.js (27)
- PostgreSQL (26)
- SQL (24)
- C# (18)

**Catégorie (Job categories) — top 6 shown, more exist beyond the visible list:**
- Développeur Web Back-end (42)
- Développeur Web Front-end (35)
- Ingénieur logiciel (30)
- Développeur full stack (25)
- Ingénieur IA (16)
- Cloud Engineer & Architect (14)
- DevOps (11)

**Langues (Languages):**
- Français (92)
- Anglais (78)
- Arabe (8)
- Espagnol (4)
- Hébreu (2)
- Hindi (1)
- Italien (1)
- Pendjabi (1)
- Portugais (1)
- Tamoul (1)
("Voir plus (7)" — 7 more languages hidden beyond this list)

**Secteur d'activité (Client sectors) — top visible, "Voir plus (14)" indicates more hidden:**
- Services numériques et IT (45)
- Édition de logiciels (34)
- Entreprises du numérique (30)
- E-commerce (21)
- Banques et services financiers (20)
- Conseil et audit (17)
- Assurance (10)
- Formation et e-learning (10)
- Secteur public (9)
- Télécommunications (8)
- Santé et bien-être (5)
- Chaînes de distribution (4)
- Immobilier (4)
- Média et presse (4)
- Produits de luxe (4)
- Commerce de détail (3)
- Construction automobile (3)
- Environnement et développement durable (3)
- Fournisseurs de soins de santé (3)
- Services RH (3)

**Badge facet: NOT PRESENT on this search.** Unlike the reference recon doc's `q=kubernetes` example (which listed `Badge: Supermalter (235)` as its own facet section), no "Badge" heading and no `Supermalter (N)` facet entry exists anywhere in this page's DOM or rendered text for `MCP server`. This is a genuine difference from the reference doc, not an extraction miss — confirmed via direct string search for "Badge" and a regex for `Supermalter\s*\(\d+\)` across the full page text, both came up empty. Individual profile cards do still show a `Supermalter` badge inline (5 of the 24 visible cards carry it — see table below) and one card shows a badge value of `New` (Malt's "new to the platform" indicator), a badge type not documented in the reference recon doc.

**Sizing gap:** facet cross-checks are internally consistent with 94 — e.g. seniority buckets sum to 5+25+47+17=94, matching the headline exactly. This means, unusually, the **full population for `MCP server` (94) is smaller than one page's worth of tag-page collection (100)** and only 24 of those 94 are directly viewable as cards logged-out (25.5% of the full result set) — the opposite sizing relationship from the reference doc's `mcp` tag example, where the collectable sample (324) was a large multiple of nothing precise (since tag pages don't expose a total). Because seniority buckets sum exactly to the headline, 94 looks like a genuine total count for this narrower phrase, not a saturated or rounded figure.

### 24 profile cards (page 1, full result set for this query per the reference doc's confirmed `/s?q=` page-2+ wall)

Note: profile hrefs on `/s?q=` carry tracking params (`?q=...&searchid=...`) per the reference doc; stripped here to bare handles for the table, full base handle preserved.

| # | Handle | Name | Headline | Day rate | City | Badge | Rating | #Skills |
|---|---|---|---|---|---|---|---|---|
| 1 | christopherhead1 | Christopher | Ingénieur IA \| Claude ·MCP ·Agents ·RAG ·FastAPI | 490 €/jour | Gouvieux | — | — | 15 |
| 2 | geoffreyvidal | Geoffrey | AI Agent Engineer · Claude, MCP & RAG · Automation | 550 €/jour | Paris | Supermalter | 5 | 47 |
| 3 | jeremyleal1 | Jérémy | Expert Automatisation & IA \| n8n · Make · MCP | 700 €/jour | Paris | New | — | 5 |
| 4 | rubensamy | Ruben | AI ENGINEER \| AGENTIC SYSTEMS | 560 €/jour | Montpellier | — | — | 25 |
| 5 | anisselebadi | Anisse | Développeur Web Next.js \| Agents IA, RAG & SaaS | 500 €/jour | Lille | — | 5 | 48 |
| 6 | gillespommier | Gilles | Expert Power Platform - certifié Microsoft MVP x13 | 790 €/jour | Montpellier | — | 4.6 | 24 |
| 7 | juliencantat | Julien | AI Engineer \| Agents/RAG/LLM | 650 €/jour | Paris | Supermalter | — | 51 |
| 8 | bouchentoufgary | Gary | Développeur Fullstack · React Native · Agent IA | 950 €/jour | Paris | Supermalter | 5 | 41 |
| 9 | arnaudioio | Arnaud | AI Engineer & Architecte Logiciel \| Agents, LLMOps | 780 €/jour | Paris | — | 5 | 43 |
| 10 | matthieuherman | Matthieu | Founder \| Chief Product Officer \| Dev IA/Agent/MCP | 600 €/jour | Paris | — | — | 50 |
| 11 | lucasbometon | Lucas | AI Architect \| Agentic AI | 850 €/jour | Paris | — | — | 16 |
| 12 | guillaumeclave | Guillaume | Expert Automatisation IA | 450 €/jour | Bordeaux | — | — | 5 |
| 13 | soiziclemorvan | Soizic | Data Quality & CRM Automation Consultant, AI Agent | 600 €/jour | Biarritz | — | — | 40 |
| 14 | sebastienalfaiate | Sébastien | Lead Developer PHP \| Symfony \| Laravel (Certifié) | 650 €/jour | Paris | — | 5 | 48 |
| 15 | fabianlaine | Fabian | Dev expert fullstack / Tech lead / architecte web | 680 €/jour | Marly-le-Roi | — | 4.8 | 48 |
| 16 | arnaudmorvan | Arnaud | Product Builder \| Lead Design System & IA | 650 €/jour | Paris | Supermalter | 5 | 32 |
| 17 | jeremylaplaine | Jérémy | Consultant Power BI/Fabric - IA | 750 €/jour | Toulouse | Supermalter | 5 | 12 |
| 18 | agentclaudemarketing | Fathi | Formateur IA & Claude Code en entreprise | 800 €/jour | Nantes | — | 4.7 | 48 |
| 19 | azoulaykevin | Kevin | Growth Operations Engineer | 650 €/jour | Paris | — | 5 | 50 |
| 20 | gabrieljadeau | Gabriel | Shopify Plus & Magento Expert \| AI Automation | 600 €/jour | París | — | 5 | 50 |
| 21 | antoinecarle | Antoine | Claude Code \| Transformation No-Code vers Code | 750 €/jour | Montpellier | — | 5 | 21 |
| 22 | pierrerondeau | Pierre | Claude \| Automatisation IA \| Claude Code | 457 €/jour | Nantes | — | 5 | 50 |
| 23 | loicponchon | Loic | Senior .NET / React Engineer . Agentic delivery | 650 €/jour | Beauvais | — | 4.8 | 29 |
| 24 | davidbassetproductengineer | David | Forward Deployed Engineer \| Senior \| Node.js | 650 €/jour | Nantes | — | — | 23 |
**Summary stats (n=24, computed from this page):** day-rate min €450, max €950, mean €657/day — the highest mean of all four card samples collected in this scan (mcp tag €577, ai-agent proxy €535, python reference €451, this search €657). Badge distribution: 5/24 Supermalter, 1/24 "New", 18/24 none. Cards with a visible rating: 15/24.

---
## Collection summary

| Term | Axis | Method | Records collected | Source URL |
|---|---|---|---|---|
| `coding agent` | A | — | 0 (no tag, no search spent) | n/a — no tag found in 1,144-tag directory |
| `AI agent framework` | A | — | 0 (no tag, no search spent) | n/a — no tag found in 1,144-tag directory |
| `AI Agent` (proxy for both above) | A (proxy) | Tag page p1 | 100 | `https://www.malt.fr/s/tags/ai-agent-69cf759aaff77f733a6b296a?p=1` |
| `MCP` | B | Tag page p1 | 100 | `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849?p=1` |
| `MCP server` | B | Live search (the one precious query) | 24 cards + full facet panel (exact total: 94) | `https://www.malt.fr/s?q=MCP+server` |
| `Model Context Protocol` | B | — | 0 (no tag, no search spent) | n/a — no tag found in 1,144-tag directory |
| `python` | Reference (mature) | Tag page p1 | 100 | `https://www.malt.fr/s/tags/python-59ca86906e6c295df40aa481?p=1` |
| `claude code` | Reference (emerging) | — | 0 (no tag, no search spent) | n/a — no tag found in 1,144-tag directory |

**Total distinct profile-card records collected: 324** (100 mcp + 100 ai-agent-proxy + 100 python + 24 from the MCP-server search; some overlap exists between the mcp/ai-agent/python samples since the same freelancer can carry multiple skill tags — not deduped across sections, each section is a clean single-URL page-1 snapshot).

## Blocks / walls encountered

- **No CAPTCHA / Turnstile widget encountered at any point.** No escalation was needed.
- **No Cloudflare flat-deny encountered on any URL this session navigated to.** (A pre-existing `en.malt.fr` Cloudflare block was observed on tab-3, a browser tab this agent never navigated and does not own — see the mid-scan coordination exchange with `scan-tester-2`. That tab/host was never touched by this collection run and contributed zero data.)
- **No signup wall (`who-are-you`) encountered.** The one `/s?q=MCP server` search was the session's first `/s?q=` query, so it rendered fully logged-out per the reference doc's documented rule; it was spent exactly once as instructed and no second search was attempted.

## Notable findings worth flagging for the analysis phase

1. **Malt has no tag for any of "coding agent", "AI agent framework", "MCP server", "Model Context Protocol", or "claude code"** — despite `AI Agent` and `MCP` both existing as tags created 2025-11-03/2026-04-03 respectively (per the earlier recon doc's ObjectId decoding). Malt's taxonomy has not yet caught up to the more specific agent-harness/MCP-server vocabulary — a possible "naming gap" signal for market analysis.
2. **`MCP server` as a search phrase returned an exact, non-saturated headline count of 94** — a rare case where Malt's own count is usable directly as a metric, unlike every other query in this scan and in the reference doc, which saturate at "Plus de 300".
3. **Day-rate ordering across the four samples: `MCP server` search (€657 mean) > `mcp` tag (€577) > `ai-agent` proxy tag (€535) > `python` reference tag (€451).** The MCP/agent-related niches command a rate premium over the mature Python reference on this snapshot.
4. **The `ai-agent` tag is materially noisier than `mcp`** — it pulls in growth marketers, product designers, and a robotics developer alongside AI engineers, because "AI Agent" is used as a generic buzzword tag by many non-technical freelancers. Any analysis using this tag as a proxy for "coding agent harness" supply should account for this dilution.
5. **The `MCP server` search facet panel omitted a Badge/Supermalter facet entirely** — a genuine finding not previously documented (the reference doc's `kubernetes` example did have one). Facet panel contents may vary by query, not just be a fixed template with different counts.
