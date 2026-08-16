# Malt Supply-Side Data — AI Agent Harness / CLI Tools & MCP Server Development

Collected 2026-08-16. Malt has no demand/date data logged out; this is pure supply/pricing/profile data.
Host used: www.malt.fr (en.malt.fr NOT used; not tested this run, prior recon flags it as a Cloudflare hard block).

## IMPORTANT PLATFORM FINDING: logged-out `/s?q=` search is capped at ONE query per session

During this run, the first `/s?q=` search (`MCP server`) succeeded and returned 24 cards plus the full facet panel. Every subsequent `/s?q=` request in the same browser session — for three different queries (`Model Context Protocol`, `AI agent development`, `Claude Code`), and even a retry of the ORIGINAL working query (`MCP server` again, and `kubernetes` as a control) — was redirected to the signup wall `https://www.malt.fr/who-are-you?redirect=...`, page title `Créer un compte | Malt`. Clearing all cookies and `localStorage`/`sessionStorage` and reloading the homepage did NOT lift the wall, which suggests the throttle is not purely cookie-based (likely IP- or fingerprint-scoped). This is a genuine new finding beyond the reference recon (which only documented page-2+ of `/s?q=` as gated logged-out); here page 1 itself was walled after the session's first search. **Practical consequence: only term 1 ("MCP server") has a search-facet snapshot in this report. Terms 2–4 could not get search facets or the 24-card search snapshot in this session.** Tag pages (`/s/tags/...`) were NOT affected by this wall — they loaded normally throughout, confirming tag pages remain the reliable logged-out collection surface.

---

## Term 1: "MCP server"

- Search URL: https://www.malt.fr/s?q=MCP%20server
- Headline count on page: 94 freelances "MCP server" disponibles
- Facet counts (source: same search URL, sidebar panel, exact integers):
  - 0-2 ans (5)
  - 3-7 ans (25)
  - 8-15 ans (47)
  - 16 ans et + (17)
  - Python (32)
  - React.js (31)
  - Node.js (27)
  - PostgreSQL (26)
  - SQL (24)
  - C# (18)
  - Développeur Web Back-end (42)
  - Développeur Web Front-end (35)
  - Ingénieur logiciel (30)
  - Développeur full stack (25)
  - Ingénieur IA (16)
  - Cloud Engineer & Architect (14)
  - DevOps (11)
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

- Matching tag: **YES** — `mcp` — https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849
  (MCP = Model Context Protocol; "MCP server" is a direct, unambiguous match to this tag's concept.)

### Search snapshot — 24 profiles from `/s?q=MCP%20server` (24-result logged-out cap)

- **christopherhead1** — https://www.malt.fr/profile/christopherhead1 — rate: 490 €/day
  raw card text: Christopher Ingénieur IA | Claude ·MCP ·Agents ·RAG ·FastAPI490 €/jourGouvieux Python LLM Prompt engineering RAG FastAPI MCP MCP server Anthropic Claude OpenAI, ChatGPT, GPT-4 Agent IA, AI Agents Langchain IA générative, Generative AI Embeddings, Vector Database Machine learning TypeScript, React
- **geoffreyvidal** — https://www.malt.fr/profile/geoffreyvidal — rate: 550 €/day
  raw card text: Disponibilité confirméeGeoffrey SupermalterAI Agent Engineer · Claude, MCP & RAG · Automation550 €/jourParis5(6) Claude AI Agents IA AI Automation Claude Cowork Claude API Agent IA Automatisation Optimisation des processus Claude Code Claude Skills MCP LLM Supabase Vercel Retrieval-Augmented Generation (RAG) Anthropic Claude MCP Server GEO ChatGPT RAG LLM SEO LLM & Agents IA Google Gemini Vector database Workflow automation Customer Experience Service client Google Script Model Context Protocol Automatisation Zapier Zapier Automatisation n8n Intégration d'API externe Intégration API OpenAI Node.js Automatisation IA IA générative artificial intelligence Generative AI Generative AI Agents LangFuse Typescript Make RAG (Retrieval-Augmented Generation) Claude Cowork Claude API
- **jeremyleal1** — https://www.malt.fr/profile/jeremyleal1 — rate: 700 €/day
  raw card text: Jérémy NewExpert Automatisation & IA | n8n · Make · MCP700 €/jourParis 1 Automatisation IA n8n MCP Server NestJs React.js
- **rubensamy** — https://www.malt.fr/profile/rubensamy — rate: 560 €/day
  raw card text: Ruben AI ENGINEER | AGENTIC SYSTEMS560 €/jourMontpellier 1 LangGraph Langchain MCP Server RAG Python Symfony PHP C# MySQL JavaScript ASP.NET MVC SQL Server PostgreSQL ... SQL MCP ChromaDB
- **anisselebadi** — https://www.malt.fr/profile/anisselebadi — rate: 500 €/day
  raw card text: Disponibilité confirméeAnisse Développeur Web Next.js | Agents IA, RAG & SaaS500 €/jourLille5(1) Next.js Agent IA LLM SAAS React.js ... Langchain Python MCP
- **gillespommier** — https://www.malt.fr/profile/gillespommier — rate: 13790 €/day
  raw card text: Gilles Expert Power Platform - certifié Microsoft MVP x13790 €/jourMontpellier4.6(6) SharePoint Online Power Platform power pages Microsoft PowerApps Microsoft Power Automate Microsoft Teams Microsoft Azure Microsoft Power BI Cloud computing Dynamics SharePoint SPFx SharePoint 2013 Powershell O365 OneDrive Teams Dynamics CRM PowerApps Portal Microsoft Sharepoint PowerAutomate Office 365 mvp Power Automate
- **juliencantat** — https://www.malt.fr/profile/juliencantat — rate: 650 €/day
  raw card text: Disponibilité confirméeJulien SupermalterAI Engineer | Agents/RAG/LLM 650 €/jourParis 4 LLMs IA générative Automatisation des tâches RAG Agents IA ... Claude Architecture logicielle Intégration d'une API externe Deep Learning Vision par ordinateur / Traitement d'images Traitement automatique des langues (NLP) Ingénierie des prompts n8n Agents IA
- **bouchentoufgary** — https://www.malt.fr/profile/bouchentoufgary — rate: 950 €/day
  raw card text: Gary SupermalterDéveloppeur Fullstack · React Native · Agent IA950 €/jourParis5(2) React.js React Native Node.js Claude Code Agent IA Heroku PostgreSQL Netlify AWS S3 Github Actions ... OpenClaw Tech Lead RAG Voice Chatbot Fullstack React Query redux Redis BullMQ
- **arnaudioio** — https://www.malt.fr/profile/arnaudioio — rate: 780 €/day
  raw card text: Disponibilité confirméeArnaud AI Engineer & Architecte Logiciel | Agents, LLMOps780 €/jourParis5(3) Agent IA IA générative RAG LLM Python LLMOps AI Engineer GenAI MCP Forward Deployed Engineer Platform Engineer Tech Lead FastAPI Langchain pgvector Node.js GO Golang Rust C# ... htmx React.js
- **matthieuherman** — https://www.malt.fr/profile/matthieuherman — rate: 600 €/day
  raw card text: Disponibilité confirméeMatthieu Founder | Chief Product Officer | Dev IA/Agent/MCP600 €/jourParis Stratégie produit UX Design React / Next.js ... MCP OpenAI Agents IA
- **lucasbometon** — https://www.malt.fr/profile/lucasbometon — rate: 850 €/day
  raw card text: Disponibilité confirméeLucas AI Architect | Agentic AI 850 €/jourParis 3 Azure AKS Gateway Gouvernance IA Sécurité IA Snowflake Azure Functions Microsoft Fabric Generative AI Fine-tuning LLMOps MCP server Salesforce Datadog Atlassian Retrieval-Augmented Generation (RAG) Gestion d'agenda et de planning
- **guillaumeclave** — https://www.malt.fr/profile/guillaumeclave — rate: 450 €/day
  raw card text: Disponibilité confirméeGuillaume Expert Automatisation IA450 €/jourBordeaux intelligence artificielle Python Automatisation API Architecture logicielle
- **soiziclemorvan** — https://www.malt.fr/profile/soiziclemorvan — rate: 600 €/day
  raw card text: Soizic Data Quality & CRM Automation Consultant, AI Agent600 €/jourBiarritz 1 Salesforce CRM Power BI Agent IA Data Quality Automatisation n8n AI Engineer Consultant IA Claude API MCP Model Context Protocol MCP Servers Claude Code Claude LLM Anthropic RAG Workflow automation Optimisation des processus ... Ingénierie des prompts
- **sebastienalfaiate** — https://www.malt.fr/profile/sebastienalfaiate — rate: 650 €/day
  raw card text: Disponibilité confirméeSébastien Lead Developer PHP | Symfony | Laravel (Certifié)650 €/jourParis5(3) PHP Symfony Laravel MCP MCP Server HTML JavaScript CSS ... Agent IA
- **fabianlaine** — https://www.malt.fr/profile/fabianlaine — rate: 680 €/day
  raw card text: Disponibilité confirméeFabian Dev expert fullstack / Tech lead / architecte web680 €/jourMarly-le-Roi4.8(22) Architecture web DevOps Développement Front-End Développement Back-End Team Leadership ... Claude MCP PrimeNG
- **arnaudmorvan** — https://www.malt.fr/profile/arnaudmorvan — rate: 650 €/day
  raw card text: Disponibilité confirméeArnaud SupermalterProduct Builder | Lead Design System & IA650 €/jourParis5(9) SAAS Design System IA IA Workflow UI/UX Design Lead Design System design ... Make MCP MCP Server Design-to-code React.js CRO Software Design Software Design Patterns ai-powered workflow design
- **jeremylaplaine** — https://www.malt.fr/profile/jeremylaplaine — rate: 750 €/day
  raw card text: Disponibilité confirméeJérémy SupermalterConsultant Power BI/Fabric - IA750 €/jourToulouse5(4) Microsoft Power BI Microsoft Fabric Gouvernance Data & IA Microsoft Copilot Gestion de projet agile Formation Microsoft Power Platform Gestion de projet User Story Mapping Agilité power pages Conduite du changement
- **agentclaudemarketing** — https://www.malt.fr/profile/agentclaudemarketing — rate: 800 €/day
  raw card text: Fathi Formateur IA & Claude Code en entreprise800 €/jourNantes4.7(8) Agents IA AI Automation Claude Code Formation professionnelle Formation en entreprise Growth B2B ... MCP servers Automatisation IA Workflow automation LLMs RAG IA générative intelligence artificielle ... Formation Claude Code Formateur IA
- **azoulaykevin** — https://www.malt.fr/profile/azoulaykevin — rate: 650 €/day
  raw card text: Kevin Growth Operations Engineer650 €/jourParis5(1) CMS API n8n RAG Full-Stack Development JavaScript Développement web E-commerce ... CRM
- **gabrieljadeau** — https://www.malt.fr/profile/gabrieljadeau — rate: 600 €/day
  raw card text: Gabriel Shopify Plus & Magento Expert | AI Automation 600 €/jourParís5(2) E-commerce Expert Shopify Magento Gestion de projet Développement web Strategy ... Shopify Symfony
- **antoinecarle** — https://www.malt.fr/profile/antoinecarle — rate: 750 €/day
  raw card text: Antoine Claude Code | Transformation No-Code vers Code750 €/jourMontpellier5(1) Claude AI Claude Code Développement Back-End Développement web Développement Front-End Responsive design User Experience Design Gestion de projet Adobe Photoshop Landing page SEO intégration responsive création site internet Application Mobile plugin bubble Développement Mobile Node.js IA générative Bubble API Data mining
- **pierrerondeau** — https://www.malt.fr/profile/pierrerondeau — rate: 457 €/day
  raw card text: Disponibilité confirméePierre Claude | Automatisation IA | Claude Code457 €/jourNantes5(5) n8n IA générative Automatisation IA Prompt engineering Claude intelligence artificielle Développement no code MVP POC Low-code LinkedIn Growth hacking Tally MCP Smithery Supabase Heroku Hostinger Framer Audit IA Etude d'opportunité RAG CAG Cursor Lovable Figma Notion API Web Scraping slack Productivité Automatisation CRM Design d'expérience IA Discovery IA Webhooks Stripe ElevenLabs Gladia Relevance Perplexity DeepSearch Make Automatisation Intégration IA ChatGPT No code Go-to-market Strategy AI Agents Airtable ia automatisation
- **loicponchon** — https://www.malt.fr/profile/loicponchon — rate: 650 €/day
  raw card text: Loic Senior .NET / React Engineer . Agentic delivery650 €/jourBeauvais4.8(11) .net 8/9 React / Typescript AI Agents Sql server / PostgreSQL CI/CD ... n8n Make Automatisation
- **davidbassetproductengineer** — https://www.malt.fr/profile/davidbassetproductengineer — rate: 650 €/day
  raw card text: Disponibilité confirméeDavid Forward Deployed Engineer | Senior | Node.js 650 €/jourNantes 3 Node.js Product Engineering SAAS Forward Deployed Engineer Generative AI JavaScript PostgreSQL Amazon Web Services Pinia Nuxt.js Next.js MySQL Développement de services Backend NestJs Firebase Tunnel de paiment Express Microservices Docker Gitlab CI/CD Stripe Billing Stripe React.js

### Tag page collection — `mcp` tag — 462 unique profiles

Source pages: `?p=1` through `?p=7` (each returned 100/100/100/58/100/100/39 raw cards respectively); `?p=8` returned 0 profiles, confirming the ceiling. Deduped globally by profile handle (597 raw rows -> 462 unique — ~22.6% overlap across pages, ranking reshuffled between requests as expected). This exceeds the ~324 ceiling found in the prior recon pass, likely because ranking reshuffle surfaced additional long-tail profiles across the extra passes taken here.

- **Maria Privat** (`mariaprivat`) — https://www.malt.fr/profile/mariaprivat
  rate: 550 €/day, city: Toulouse
  tagline: Enterprise Intelligence Consultant (Freelance)
  skills: Business intelligence|AI Automation|MLOps|AI Agents & Chatbot Integration|Docker, API, MCP, RAG, CAG, Vectors|Custom & Self Hosted Solutions
- **Pierre R.** (`pierrerochet`) — https://www.malt.fr/profile/pierrerochet
  rate: 880 €/day, city: Paris
  tagline: Ingénieur IA — Agents, RAG, MCP, LLM
  skills: Python|Agent IA|RAG|intelligence artificielle|LLM|MCP
- **Kévin Bagot** (`kevinbagot`) — https://www.malt.fr/profile/kevinbagot
  rate: 450 €/day, city: Paris
  tagline: Product Engineer
  skills: Typescript|Vue.js|Nuxt.js|Claude Code|MCP|Application Mobile
- **Hamza A.** (`hamzaabqar`) — https://www.malt.fr/profile/hamzaabqar
  rate: 700 €/day, city: Élancourt
  tagline: Tech Lead – Backend, Cloud, IA, & Transformation
  skills: DevOps|Java|Spring boot|MCP|LLM|Docker
- **Duc Vinh Lai** (`ducvinhlai`) — https://www.malt.fr/profile/ducvinhlai
  rate: 1 500 €/day, city: Paris
  tagline: Architecte Plateformes Microsoft & Intégration AI
  skills: Power Platform|Microsoft Dataverse|Power Pages|Anthropic Claude|Microsoft Power Pages|Model Context Protocol (MCP)
- **Hitesh Walia** (`hiteshwalia`) — https://www.malt.fr/profile/hiteshwalia
  rate: 600 €/day, city: Paris
  tagline: Développeur Backend et Data scientist
  skills: artificial intelligence|AI Agent|Python|MCP|Amazon Web Services|Azure DevOps
- **Damien Pereira** (`damienpereira`) — https://www.malt.fr/profile/damienpereira
  rate: 570 €/day, city: Nantes, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur React/Node · SaaS, Automatisation, IA
  skills: React.js|Typescript|Magento|Astro.js|MCP|SEO
- **Loïc Dumas** (`loicdumas1`) — https://www.malt.fr/profile/loicdumas1
  rate: 650 €/day, city: Paris
  tagline: Product Manager Data/IA — SaaS, B2B, Chatbot
  skills: intelligence artificielle|Product Builder|Product management|RAG|MCP|Machine learning
- **Maxime Laurent** (`maximelaurent4`) — https://www.malt.fr/profile/maximelaurent4
  rate: 450 €/day, city: Caen
  tagline: Expert Agents IA & Automatisation | Formateur
  skills: n8n|LangGraph|C|Python|MCP|Systèmes embarqués
- **Thomas Dravigney** (`thomasdravigney`) — https://www.malt.fr/profile/thomasdravigney
  rate: 500 €/day, city: Bordeaux, Disponibilité confirmée
  tagline: Lead AI Architect | AI Agents, RAG, Cloud & MLOps
  skills: intelligence artificielle|Agent IA|RAG|Cloud computing|MLOps|Automatisation IA
- **Andranik Hakobyan** (`andranikhakobyan`) — https://www.malt.fr/profile/andranikhakobyan
  rate: 400 €/day, city: Lyon
  tagline: AI Engineer | Agents IA & systèmes intelligent
  skills: inteligence artificielle|LLM|RAG|Agent IA|MCP|Symfony
- **Thibaut Audeguy** (`thibautaudeguy`) — https://www.malt.fr/profile/thibautaudeguy
  rate: 500 €/day, city: Paris, rating: 4.9, reviews: (7)
  tagline: Ingénieur IA • LLM • RAG • Agents IA • LangChain
  skills: Langchain|Prompt engineer|Python|MCP|Ingénieur IA|IA
- **Xavier H.** (`hxavier`) — https://www.malt.fr/profile/hxavier
  rate: 942 €/day, city: Paris
  tagline: Agentic AI Architect & CTO (20 ans d'XP)
  skills: Agent IA|LLMOps|MCP|Automatisation|Réduction des coûts|Paperclip
- **Sacha Dos Santos Almeida** (`sachadossantosalmeida`) — https://www.malt.fr/profile/sachadossantosalmeida
  rate: 450 €/day, city: Paris, rating: 5, reviews: (29)
  tagline: Agent IA | RAG & MCP | n8n
  skills: Agent IA|intelligence artificielle|n8n|RAG|MCP|Automatisation des tâches
- **Audrey N.** (`audreyn`) — https://www.malt.fr/profile/audreyn
  rate: 400 €/day, city: Strasbourg, rating: 5, reviews: (1)
  tagline: Développeuse application full stack
  skills: Web3|FastAPI|MCP|GitHub|Next.js|Python
- **Ruben Samy** (`rubensamy`) — https://www.malt.fr/profile/rubensamy
  rate: 560 €/day, city: Montpellier
  tagline: AI ENGINEER | AGENTIC SYSTEMS
  skills: LangGraph|Langchain|MCP Server|RAG|Python|Symfony
- **Volasoa Ny Avo Rakotoniaina** (`volasoanyavorakotoniaina`) — https://www.malt.fr/profile/volasoanyavorakotoniaina
  rate: 700 €/day, city: Nantes
  tagline: DEVELOPPEUSE IA, EXPERTE EN AUTOMATISATION
  skills: n8n|API|MCP|RAG|CRM
- **Raed B.** (`raedbenyoussef1`) — https://www.malt.fr/profile/raedbenyoussef1
  rate: 530 €/day, city: Paris, Disponibilité confirmée
  tagline: Consultant IA & Orchestration d'agents · LLMOps
  skills: intelligence artificielle|LLMOps|LLM|MCP|Ollama|Architecture IT
- **Jérémy Leal** (`jeremyleal1`) — https://www.malt.fr/profile/jeremyleal1
  rate: 700 €/day, city: Paris
  tagline: Expert Automatisation & IA | n8n · Make · MCP
  skills: Automatisation IA|n8n|MCP Server|NestJs|React.js
- **Christophe Felix** (`christophefelix`) — https://www.malt.fr/profile/christophefelix
  rate: 390 €/day, city: Montpellier
  tagline: Développeur IA Agentique-LangGraph·MCP·RAG·Python
  skills: Python|LangGraph|MCP|RAG|FastAPI
- **Tom Toupence** (`tomtoupence`) — https://www.malt.fr/profile/tomtoupence
  rate: 450 €/day, city: Valbonne
  tagline: Ingénieur Informatique spécialisé en IA
  skills: Python|React.js|Retrieval-Augmented Generation (RAG)|MCP|Spring boot
- **Aymeric Moulet** (`aymericmoulet`) — https://www.malt.fr/profile/aymericmoulet
  rate: 400 €/day, city: Paris
  tagline: Agentic Full Stack AI Developer
  skills: LLM (Gemini, Mistral, Claude)|RAG|Langchain|n8n|MCP|Python
- **Khelef Haddadi** (`khelefhaddadi`) — https://www.malt.fr/profile/khelefhaddadi
  rate: 600 €/day, city: Paris
  tagline: Head of Industrial AI/Lead Data Manufacturing
  skills: Architecture Data Industrielle (IIoT, Edge, Cloud)|Optimisation des procedes de production|Integration systemes|IA Generative & Agentique (LLMs, MCP, RAG)|Digital Twin & Edge Computing|Deep Learning
- **Kayzen Web** (`kayzenweb`) — https://www.malt.fr/profile/kayzenweb
  rate: 500 €/day, city: Lyon
  tagline: Chef de projet digital, développeur et SEO
  skills: Développement full-stack|Création d'applications web complexes|Automatisation & No Code|intégration d'IA générative, agents IA, MCP|SEO technique & Performance
- **Ikram D.** (`ikramsolera`) — https://www.malt.fr/profile/ikramsolera
  rate: 150 €/day, city: Paris
  tagline: AI Engineer | Data Scientist | AI Agents, LLM
  skills: Agent IA|n8n|Make.com|MCP|RAG|Personnalisation du CMS
- **Valentin Haultcoeur** (`valentinhaultcoeur`) — https://www.malt.fr/profile/valentinhaultcoeur
  rate: 600 €/day, city: Péronne
  tagline: AI Integration Developer | MCP Server Specialist
  skills: MCP|Typescript|API REST|Cloudflare Workers|Node.js|Agent IA
- **Lucas Blanchard** (`lucasblanchard2`) — https://www.malt.fr/profile/lucasblanchard2
  rate: 350 €/day, city: Bordeaux, Disponibilité confirmée
  tagline: Développeur Full-Stack | Next.js,TypeScript,Python
  skills: Next.js|Node.js|Docker|AI Automation|MCP|Typescript
- **N'Bouyaa Kassinga** (`nbouyaakassinga`) — https://www.malt.fr/profile/nbouyaakassinga
  rate: 750 €/day, city: Paris
  tagline: Senior AI & LLM Engineer | RAG & AI Agents
  skills: AI Engineer|Large Language Models — LLM|Retrieval-Augmented Generation (RAG)|AI Agents / Agentic AI|Generative AI|LLM Fine-tuning
- **Achref Tlili** (`achreftlili`) — https://www.malt.fr/profile/achreftlili
  rate: 700 €/day, city: Paris
  tagline: Senior AI Engineer
  skills: Agent IA|MCP/A2A|Agent Deployment|LangGraph / ADK|Context engineering|Architecture logicielle
- **Roman Mkrtchian** (`romanmkrtchian`) — https://www.malt.fr/profile/romanmkrtchian
  rate: 750 €/day, city: Montpon-sur-l'Isle, Disponibilité confirmée
  tagline: GenAI en production | Backend, DDD & Hexagonal
  skills: LLM|RAG|LangGraph|MCP|GenAI|Prompt engineering
- **Ben Stanley** (`benstanley`) — https://www.malt.fr/profile/benstanley
  rate: 750 €/day, city: Paris 03 Temple
  tagline: AI Engineer
  skills: LLM|RAG|MCP|Développement Back-End|DevOps
- **Cyril Alfaro** (`cyrilalfaro`) — https://www.malt.fr/profile/cyrilalfaro
  rate: 650 €/day, city: Toulouse, rating: 5, reviews: (1)
  tagline: 3 x CTO / Développeur Fullstack / Devops
  skills: MCP|Fullstack|DevOps|Node.js|CTO|PHP
- **Khalil Ezddini** (`khalilezddini`) — https://www.malt.fr/profile/khalilezddini
  rate: 150 €/day, city: Paris
  tagline: Ingénieur en Intelligence Artificielle
  skills: Python|LLM|Agents IA|MCP|Data science
- **Sophie Barbieri** (`sophiebarbieri`) — https://www.malt.fr/profile/sophiebarbieri
  rate: 700 €/day, city: Lyon, Disponibilité confirmée
  tagline: Cheffe de projet & Ingénieure IA | Agents IA
  skills: Agent IA conversationnel|n8n|Automatisation|Gestion de projet|intelligence artificielle|Chatbot
- **Raphael B.** (`raphaelbellec1`) — https://www.malt.fr/profile/raphaelbellec1
  rate: 1 050 €/day, city: Paris, rating: 5, reviews: (7)
  tagline: CTO de transition — Agents LLM, MCP, IA appliquée
  skills: CTO as a Service|Agent IA|MCP|Ruby on Rails|LLM|Python
- **Alan Viollier** (`alanviollier`) — https://www.malt.fr/profile/alanviollier
  rate: 550 €/day, city: Paris 20 Ménilmontant
  tagline: Ingénieur R&D IA/ML
  skills: MCP|Python|intelligence artificielle|Développement Back-End|Research and Development (R&D)
- **Augustin Combes** (`augustincombes`) — https://www.malt.fr/profile/augustincombes
  rate: 650 €/day, city: Paris 4e Arrondissement, rating: 4.5, reviews: (2)
  tagline: Expert MCP & Agents IA
  skills: MCP|LLM|IA générative|AI Agents|Python|API
- **Ayoub Z.** (`ayoubzouhri`) — https://www.malt.fr/profile/ayoubzouhri
  rate: 350 €/day, city: Lyon, Disponibilité confirmée
  tagline: AI Engineer | AI Agents, MCP, Automatisation
  skills: Python|MCP|AI Agents|RAG|MLOps|FastAPI
- **Rémi G.** (`remigallego1`) — https://www.malt.fr/profile/remigallego1
  rate: 400 €/day, city: Grenoble, rating: 5, reviews: (1)
  tagline: Développeur Expert Fullstack: React / TypeScript
  skills: MCP|Next.js|Développeur TypeScript|React.js|React Native|Front-End development
- **Wandy N.** (`wandyneves`) — https://www.malt.fr/profile/wandyneves
  rate: 430 €/day, city: Paris
  tagline: Développeur Fullstack Next.js · IA, Claude API MCP
  skills: Développeur Next.js|Automatisation|Adobe Creative Suite|MCP Server|IA / AutomatisatioN|Direction artistique
- **Antoine D.** (`antoined2`) — https://www.malt.fr/profile/antoined2
  rate: 333 €/day, city: Lyon
  tagline: Software Developer | Data | AI | Full-stack
  skills: Conseil|IA et analyse de données|Agents IA|LLM|MCP|Management CI/CD
- **Benjamin F.** (`benjaminfernandes`) — https://www.malt.fr/profile/benjaminfernandes
  rate: 700 €/day, city: Beauvais, rating: 5, reviews: (1)
  tagline: AI & Automation Engineer | Fullstack Senior
  skills: Agents IA|RAG|n8n|Sylius|Symfony|MCP
- **Thomas Mur** (`thomasmur`) — https://www.malt.fr/profile/thomasmur
  rate: 680 €/day, city: Caen, Supermalter
  tagline: Senior Software Engineer | Full Stack | Lead Dev
  skills: LLM|MCP|AWS|Node.js|React.js|Typescript
- **Mamadou Camara** (`mamadoucamara1`) — https://www.malt.fr/profile/mamadoucamara1
  rate: 600 €/day, city: Paris
  tagline: AI Engineer
  skills: Python|RAG|MCP|LangGraph|A2A|keras
- **Luc Ebert** (`lucebert`) — https://www.malt.fr/profile/lucebert
  rate: 850 €/day, city: Paris, Supermalter
  tagline: Ingénieur IA | LangGraph | Agent IA | MCP | LLM
  skills: intelligence artificielle|LangGraph|Agent IA|MCP|LLM|IA générative
- **Yann E.** (`yannebeke`) — https://www.malt.fr/profile/yannebeke
  rate: 450 €/day, city: Paris
  tagline: Développeur Fullstack IA | forfait MVP
  skills: Automatisation IA|Développement full-stack|intelligence artificielle|Développement mcp|Développement de services Backend|Intégration d'une API externe
- **Adam Serghini** (`adamserghini`) — https://www.malt.fr/profile/adamserghini
  rate: 600 €/day, city: Avignon
  tagline: AI Engineer - Agents, RAG, MCP & Computer Vision
  skills: LLM|intelligence artificielle|Computer Vision|Agentic AI|MCP|Architecture logicielle
- **Mathis H.** (`mathishiguinen`) — https://www.malt.fr/profile/mathishiguinen
  rate: 550 €/day, city: Rennes
  tagline: MCP : SAAS : Mobile : API : LLM : Site Web
  skills: SwiftUI|MCP|Chrome Extensions API|AI Integration|API REST|JavaScript (ES6+)
- **Sylvain Jalbert** (`sylvainjalbert`) — https://www.malt.fr/profile/sylvainjalbert
  rate: 500 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Ingénieur IA / Full Stack
  skills: IA et analyse de données|MCP|Node.js|Développement web fullstack|LLM|Optimisation de modèles
- **Léo Devin** (`leodevin`) — https://www.malt.fr/profile/leodevin
  rate: 200 €/day, city: Bordeaux
  tagline: Ai Engineer
  skills: Python|LangGraph|JavaScript|Java|MCP|Développement de services Backend
- **Sébastien Kouadio** (`sebastienkouadio`) — https://www.malt.fr/profile/sebastienkouadio
  rate: 450 €/day, city: Lille
  tagline: Consultant Freelance IA & Automatisation
  skills: N8N|MCP|LLM|MAO|Montage vidéo|Claude Code
- **Arthur Jean** (`arthurjean1`) — https://www.malt.fr/profile/arthurjean1
  rate: 600 €/day, city: Nantes
  tagline: Software Engineer | Rust, TypeScript, Next.js
  skills: Rust|Typescript|Next.js|Architecture logicielle|Agents IA|Agent AI
- **Sébastien Alfaiate** (`sebastienalfaiate`) — https://www.malt.fr/profile/sebastienalfaiate
  rate: 650 €/day, city: Paris, rating: 5, reviews: (3), Disponibilité confirmée
  tagline: Lead Developer PHP | Symfony | Laravel (Certifié)
  skills: PHP|Symfony|Laravel|MCP|MCP Server|HTML
- **Thibault Nguyen** (`thibaultnguyen2`) — https://www.malt.fr/profile/thibaultnguyen2
  rate: 350 €/day, city: Nice
  tagline: Ingénieur IA
  skills: MCP|Python|LLM & Agents IA|Machine learning|Automatisation|Machine learning
- **Valentin Hajek** (`valentinhajek`) — https://www.malt.fr/profile/valentinhajek
  rate: 550 €/day, city: Nancy
  tagline: Développeur Fullstack
  skills: Fullstack|UI/UX Design|Automatisation des processus|MCP|intelligence artificielle|React.js
- **Ebou Christelle N.** (`ebouchristellenebie`) — https://www.malt.fr/profile/ebouchristellenebie
  rate: 450 €/day, city: Paris
  tagline: Ingénieure IA | Agents IA & Automatisation
  skills: Agent IA|No-code / Low-code|Intégration API|Webhook & Mcp|Automatisation des tâches|Make (Integromat)
- **Kay Jullien** (`jukefr`) — https://www.malt.fr/profile/jukefr
  rate: 650 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Agentic Engineer · Pour boîtes qui shippent
  skills: IA Agentique|bun|FastAPI|LLM|Agentic AI|MCP
- **Pierre Raffoul** (`pierreraffoul`) — https://www.malt.fr/profile/pierreraffoul
  rate: 335 €/day, city: Paris
  tagline: Expert Agents IA | RAG • MCP • LangGraph • LLM
  skills: LangGraph|Agents IA|RAG|MCP|Automatisation|Web Scraping
- **Dan Magier** (`danmagier`) — https://www.malt.fr/profile/danmagier
  rate: 790 €/day, city: Paris
  tagline: Solution Architect, Tech Lead & Product Builder
  skills: Claude Code|MCP|IA Agentique|Software Craftsmanship|DevOps|Java
- **Arnaud Berger** (`arnaudberger1`) — https://www.malt.fr/profile/arnaudberger1
  rate: 200 €/day, city: Paris
  tagline: Fullstack | AI Agentic (MCP) | Prompt Engineer
  skills: Prompt engineering|Generative AI|Agentic AI|Développeur Golang|MCP|Management CI/CD
- **Damien Dutertre** (`damiendutertre`) — https://www.malt.fr/profile/damiendutertre
  rate: 144 €/day, city: Toulouse
  tagline: Développeur full stack, spécialiste en IA.
  skills: Vue.js|Node.js|Typescript|MCP|LLM|Développement de services Backend
- **Sarah Zouinina** (`sarahzouinina`) — https://www.malt.fr/profile/sarahzouinina
  rate: 780 €/day, city: Paris, rating: 5, reviews: (1), Supermalter, Disponibilité confirmée
  tagline: Senior AI Engineer – RAG | Agentic AI
  skills: Google ADK|Multimodal AI|MCP|RAG|AI Agent|OCR
- **Mohamed El  Badri** (`mohamedelbadri`) — https://www.malt.fr/profile/mohamedelbadri
  rate: 600 €/day, city: Paris
  tagline: Senior Java Backend | Spring Boot, Microservices
  skills: Java|React.js|Spring boot|Kotlin|IA Générative (Claude, MCP, Copilot)|SQL
- **Houssem Torjmen** (`houssemtorjmen`) — https://www.malt.fr/profile/houssemtorjmen
  rate: 600 €/day, city: Paris
  tagline: Senior Java | Spring boot | Kafka
  skills: Java|Spring boot|Apache Kafka|Angular|Python|MCP
- **Alexis Ribadeau Dumas** (`alexisribadeaudumas`) — https://www.malt.fr/profile/alexisribadeaudumas
  rate: 650 €/day, city: Lyon, rating: 5, reviews: (5), Disponibilité confirmée
  tagline: IA & Automatisation | Agents IA | Claude ✅
  skills: intelligence artificielle|LLM|RAG|Agent IA|MCP|Make (Integromat)
- **Marc Donoso** (`marcdonoso`) — https://www.malt.fr/profile/marcdonoso
  rate: 555 €/day, city: Grenoble, rating: 5, reviews: (2)
  tagline: Expert Automatisation | n8n | Agent IA | RAG | MCP
  skills: n8n|Agent IA|RAG|MCP|Workflow automation|Automatisation
- **Nicolas Beny** (`nbeny`) — https://www.malt.fr/profile/nbeny
  rate: 600 €/day, city: Wimereux
  tagline: Developpeur Full Stack
  skills: MCP|intelligence artificielle|IA générative|Web scraping|React|Web Crawling
- **Jonathan Saïd** (`jonathansaid`) — https://www.malt.fr/profile/jonathansaid
  rate: 425 €/day, city: Marseille, Disponibilité confirmée
  tagline: Expert Automatisation IA | Agents IA, n8n, CRM
  skills: n8n|Agents IA|CRM|Workflow|Automatisation IA|Automatisation des workflows
- **Marius Rang** (`mariusrang`) — https://www.malt.fr/profile/mariusrang
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: Ingénieur IA — Automatisation & Agents intelligent
  skills: Agents IA|Python|IA générative|Claude|MCP
- **Alexandre Soteras** (`alexandresoteras`) — https://www.malt.fr/profile/alexandresoteras
  rate: 600 €/day, city: Dax, rating: 5, reviews: (4), Disponibilité confirmée
  tagline: AI Engineer • Agents IA, LLM, MCP • Full-Stack
  skills: intelligence artificielle|LLMs|MCP|PHP Symfony|Next.js|Réalité virtuelle
- **Edoardo Genissel-Monsallier** (`edoardogenissel1`) — https://www.malt.fr/profile/edoardogenissel1
  rate: 465 €/day, city: Paris, rating: 5, reviews: (4), Supermalter, Disponibilité confirmée
  tagline: Développeur Fullstack IA
  skills: Python|Agent IA|MCP|RAG|intelligence artificielle|JavaScript
- **Camille Islasse** (`camilleislasse`) — https://www.malt.fr/profile/camilleislasse
  rate: 450 €/day, city: Le Puy-en-Velay
  tagline: Sylius | Symfony
  skills: MCP|PHP|Symfony|Sylius|Artificial Intelligence (AI)|E-commerce
- **Tarik Abbas** (`tarikabbas1`) — https://www.malt.fr/profile/tarikabbas1
  rate: 750 €/day, city: Paris
  tagline: Ingénieur DevOps & Cloud AWS - Spécialiste IA
  skills: Bedrock|Terraform|MCP|Ansible|Amazon Web Services
- **Romain Cadarsi** (`romaincadarsi`) — https://www.malt.fr/profile/romaincadarsi
  rate: 620 €/day, city: Montpellier
  tagline: Ingénieur Web Full-Stack & IA
  skills: Symfony|Web Performance|User Experience Design|MCP|OpenClaw|Optimisation SEO
- **Gwenaël Bonnafoux** (`gwenaelbonnafoux`) — https://www.malt.fr/profile/gwenaelbonnafoux
  rate: 550 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: AI Agent Engineer · Claude · MCP · Automation
  skills: Claude|Automatisation IA|Agents IA|intelligence artificielle|MCP|Agent IA
- **Alexandre Chaimbault** (`alexandrechaimbault`) — https://www.malt.fr/profile/alexandrechaimbault
  rate: 450 €/day, city: Marseille, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Builder Web & Formateur IA | Claude Code | MCP
  skills: Création de sites web|Claude Code|Agent IA|MCP|SEO|Model Context Protocol
- **Dimitri Hertz** (`dimitrihertz`) — https://www.malt.fr/profile/dimitrihertz
  rate: 650 €/day, city: Strasbourg, rating: 5, reviews: (18), Disponibilité confirmée
  tagline: Senior AI engineer | Agents IA | RAG | MCP
  skills: intelligence artificielle|LLM|RAG|Agent IA|MCP|ChatGPT
- **Alexy C.** (`alexycarlier`) — https://www.malt.fr/profile/alexycarlier
  rate: 650 €/day, city: Paris, rating: 5, reviews: (6)
  tagline: Senior Fullstack Developer | TS - Node - Vue - AI
  skills: Fullstack|IA générative|SAAS|Typescript|MCP|Node.js
- **Abdellah Bourbia** (`abdellahbourbia`) — https://www.malt.fr/profile/abdellahbourbia
  rate: 400 €/day, city: Toulouse
  tagline: Développeur .NET / React | Agents IA & Claude Code
  skills: .NET|JavaScript|Claude Code|IA générative|MCP|Java
- **Benjamin Raimond** (`benjaminraimond`) — https://www.malt.fr/profile/benjaminraimond
  rate: 600 €/day, city: Montpellier, Disponibilité confirmée
  tagline: CTO hands-on | MVP en 15 jours
  skills: Automatisation IA|intelligence artificielle|Python|MCP|LLM|Architecture logicielle
- **Thiény K.** (`thienyllmagentia`) — https://www.malt.fr/profile/thienyllmagentia
  rate: 700 €/day, city: Paris, rating: 5, reviews: (8), Disponibilité confirmée
  tagline: Développeur LLM | FDE | Agent Python TS RAG MCP
  skills: RAG|LLM|Agent IA|Python|MCP|Vector Embeddings
- **Christopher Head** (`christopherhead1`) — https://www.malt.fr/profile/christopherhead1
  rate: 490 €/day, city: Gouvieux
  tagline: Ingénieur IA | Claude ·MCP ·Agents ·RAG ·FastAPI
  skills: Python|LLM|Prompt engineering|RAG|FastAPI|MCP
- **Gilbert Anthony Barouch** (`ganb`) — https://www.malt.fr/profile/ganb
  rate: 900 €/day, city: Paris, rating: 4.9, reviews: (22)
  tagline: Architecte d'agents IA — OpenClaw, Hermes, MCP
  skills: Agent IA|Automatisation IA|MCP|OpenClaw|LLM|Gameplay & core mechanics
- **Derhen Casabianca Houlle** (`derhen`) — https://www.malt.fr/profile/derhen
  rate: 600 €/day, city: Marseille
  tagline: Intégration IA & Automatisation · SaaS/E-commerce
  skills: Agents IA|LLM|Automatisation|Intégration API|Architecture logicielle|MCP
- **Afek Amiri** (`afekamiri`) — https://www.malt.fr/profile/afekamiri
  rate: 650 €/day, city: Paris, Disponibilité confirmée
  tagline: AI Engineer
  skills: Python|SQL|LLM|RAG|MCP|Intégration d'une API externe
- **Clément Remillieux** (`clementremillieux`) — https://www.malt.fr/profile/clementremillieux
  rate: 600 €/day, city: Paris, rating: 5, reviews: (15)
  tagline: Ingénieur IA | Agent | Automatisation | Data
  skills: Chatbot|Claude|MCP|Automatisation|SAAS|IA générative
- **Mona B.** (`monabove`) — https://www.malt.fr/profile/monabove
  rate: 600 €/day, city: Lyon, rating: 5, reviews: (7), Supermalter
  tagline: RAF ● Pennylane ● Intégration API & automatisation
  skills: Pennylane|API|Reporting|MCP|Intégration|Google Sheets
- **Jean-Vincent Q.** (`jeanvincentquilichini`) — https://www.malt.fr/profile/jeanvincentquilichini
  rate: 600 €/day, city: Paris, rating: 4.9, reviews: (9), Supermalter, Disponibilité confirmée
  tagline: AI Engineer Fullstack Architect·LangGraph·RAG·MCP
  skills: Agent IA|MCP|RAG|LLM|n8n|Développement full-stack
- **Huret Timothée** (`hurettimothee`) — https://www.malt.fr/profile/hurettimothee
  rate: 650 €/day, city: Saumur, Disponibilité confirmée
  tagline: Ingénieur IA/Machine Learning
  skills: Machine learning|Data science|LLM|RAG|MCP|Python
- **Achraf B.** (`achrafbenabdessalem`) — https://www.malt.fr/profile/achrafbenabdessalem
  rate: 1 000 €/day, city: Paris, Disponibilité confirmée
  tagline: QA Automation Architect | AI Quality Engineering
  skills: QA Process|Automation Framework|artificial intelligence|QA Automation Strategy|Ai for testing|Testing and Quality Assurance
- **Michael Abelanski** (`michaelabelanski`) — https://www.malt.fr/profile/michaelabelanski
  rate: 690 €/day, city: Paris, rating: 5, reviews: (2)
  tagline: Architecte Solutions IA | Intégration LLM
  skills: .NET|ServiceNow|react|OpenAI|Claude|React.js
- **Emmanuel J.** (`emmanueljo`) — https://www.malt.fr/profile/emmanueljo
  rate: 750 €/day, city: Paris
  tagline: Senior AI and Full-Stack Engineer, LLM RAG SEO GEO
  skills: AI Agent|LLM|Fullstack|Web3|Claude|JavaScript
- **Ryan Krouchi** (`ryankrouchi`) — https://www.malt.fr/profile/ryankrouchi
  rate: 650 €/day, city: Paris
  tagline: Data Engineer & AI Builder
  skills: Python|RAG|LLM & Agents IA|Pipelines de données|Qdrant|SQL
- **Nathan G.** (`nathanguihot`) — https://www.malt.fr/profile/nathanguihot
  rate: 600 €/day, city: Paris
  tagline: Architecte IA - Agents, RAG & Automatisation
  skills: RAG|AI Agent|LLM|Python|Langchain|AI Automation
- **Robin B** (`robinb`) — https://www.malt.fr/profile/robinb
  rate: 440 €/day, city: Orléans
  tagline: Consultant IA Générative | Automatisation No-Code
  skills: Agent IA|Optimisation des processus|No code|Automatisation no code|intelligence artificielle|API
- **Lucas C.** (`lucascomte`) — https://www.malt.fr/profile/lucascomte
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: Architecte IA | Agents IA, RAG, LLM,
  skills: Agents IA|RAG|Architecture IA|LLM|Claude|Prompt engineering
- **Pierre Verfaillie** (`pierreverfaillie`) — https://www.malt.fr/profile/pierreverfaillie
  rate: 650 €/day, city: Lille
  tagline: Développeur IA | Agents · Automatisation · Legacy
  skills: Product Management & MVP Delivery|Fullstack Development|Tech Team Sourcing|Software as a Service (SaaS)|Développeur IA|Product Launch Strategy
- **Chris K.** (`chriskayakaya`) — https://www.malt.fr/profile/chriskayakaya
  rate: 500 €/day, city: Nice
  tagline: Développeur No Code - Web & Mobile
  skills: intelligence artificielle|Flutter|Database administration|Développement FullStack|Développement no code|Supabase
- **Alexandre Pinhas** (`alexandrepinhas`) — https://www.malt.fr/profile/alexandrepinhas
  rate: 525 €/day, city: Paris, rating: 5, reviews: (11), Supermalter
  tagline: Agent IA | Automation n8n | Claude Code
  skills: Agent IA|Automatisation|Product Strategy|Change and Transformation Management|Claude Code|ChatGPT
- **Pierre-Alexandre Piarulli** (`pierrealexandrepiarulli`) — https://www.malt.fr/profile/pierrealexandrepiarulli
  rate: 650 €/day, city: Lyon
  tagline: Développeur Fullstack Ruby on Rails · IA & MCP
  skills: Ruby on Rails|PostgreSQL|Docker|Elixir|Agents IA|Méthode agile
- **Romain Bellaïche** (`romainbellaiche`) — https://www.malt.fr/profile/romainbellaiche
  rate: 750 €/day, city: Paris
  tagline: AI & No-Code Systems Architect | Product Builder
  skills: Développement no code|intelligence artificielle|Automatisation|Product management|Développement Webflow|Airtable
- **Ruddy Marie-Luce** (`ruddymarieluce`) — https://www.malt.fr/profile/ruddymarieluce
  rate: 700 €/day, city: Toulouse
  tagline: Agents IA & Automatisation | n8n, Python, RAG, LLM
  skills: Automatisation|Automatisation Make|Automatisation n8n|Python|Automatisation des tâches|n8n
- **Alexis Gailleton** (`alexisgailleton`) — https://www.malt.fr/profile/alexisgailleton
  rate: 400 €/day, city: Lyon
  tagline: Développeur d'applications fullstack
  skills: Développeur Flutter|Clean Architecture|Supabase|Développement Web et Mobile|Agent IA|Intégration d'une API externe
- **Benjamin Roma** (`benjaminromasacconney`) — https://www.malt.fr/profile/benjaminromasacconney
  rate: 400 €/day, city: Lyon
  tagline: Developpeur full-stack / automatisation
  skills: Symfony|React.js|Laravel|Next.js|MySQL|Développement web
- **Mehdi Bouziane** (`mehdibouziane1`) — https://www.malt.fr/profile/mehdibouziane1
  rate: 650 €/day, city: Paris
  tagline: AI Engineer | RAG, Agents IA & LLMOps en prod
  skills: Python|IA générative|Automatisation|n8n|RAG|langchain
- **Pierre L.** (`pierre2dev`) — https://www.malt.fr/profile/pierre2dev
  rate: 490 €/day, city: Poissy
  tagline: STRATÉGIE | BUSINESS | COM (ia, fullstack)
  skills: Transformation digitale|Algorithmes et structures de données|Stratégie de communication|Business development|intelligence artificielle|Java/J2EE
- **Adlane Ould** (`adlaneould`) — https://www.malt.fr/profile/adlaneould
  rate: 450 €/day, city: Paris
  tagline: AI Engineer | Knowledge Systems • AI Agents • RAG
  skills: n8n|Claude|ChatGPT|AI Automation|AI Agent|JavaScript
- **Philippe Paulos** (`philippepaulos1`) — https://www.malt.fr/profile/philippepaulos1
  rate: 800 €/day, city: Paris, Supermalter, Disponibilité confirmée
  tagline: Senior Data Engineer | Tech Lead Data Engineer
  skills: Python|Spark|Databricks|Microsoft Azure|Scala|SQL
- **Alexandre Tahi** (`alexandretahi`) — https://www.malt.fr/profile/alexandretahi
  rate: 550 €/day, city: Rennes
  tagline: Ingénieur Logiciel & DevOps
  skills: Développement web|React.js|Symfony|TailwindCSS|UX/UI Designer|MySQL
- **Jean Michel Cordier** (`jeanmichelcordier`) — https://www.malt.fr/profile/jeanmichelcordier
  rate: 500 €/day, city: Sausset-les-Pins
  tagline: Consultant en automatisation & IA & No-code
  skills: Angular|JavaScript|Management CI/CD|Développement de services Backend|Intégration d'une API externe|Intégration de contenu
- **Oussama Lahmadi** (`oussamalahmadi`) — https://www.malt.fr/profile/oussamalahmadi
  rate: 600 €/day, city: Paris
  tagline: Senior AI Engineer | Fullstack
  skills: IA générative|Python|Node.js|Amazon Web Services|Langchain|React.js
- **Yann D** (`yannd2`) — https://www.malt.fr/profile/yannd2
  rate: 250 €/day, city: Bordeaux
  tagline: Développeur FullStack : Expert Shopify et Symfony
  skills: Gestion de projet web|Shopify|Symfony|Magento|E-commerce|Développement web
- **Guillaume Moal** (`guillaumemoal`) — https://www.malt.fr/profile/guillaumemoal
  rate: 650 €/day, city: Antibes, rating: 5, reviews: (1)
  tagline: PHP | Python | DevOps AWS
  skills: PHP|Amazon Web Services|Développement de services Backend|Python|DevOps|Architecture logicielle
- **Mohamed D.** (`mohameddaadaa`) — https://www.malt.fr/profile/mohameddaadaa
  rate: 550 €/day, city: Paris
  tagline: Développeur GoLang / Go | React | Kubernetes
  skills: GO|React.js|Kubernetes|CKA|Typescript|CI/CD
- **Kevin Janiky** (`kevinjaniky`) — https://www.malt.fr/profile/kevinjaniky
  rate: 560 €/day, city: Dijon, rating: 5, reviews: (7)
  tagline: Développeur Full-Stack Laravel PHP & IA
  skills: Laravel|Agent IA|RAG|Node.js|n8n|Développement de services Backend
- **Steve Deguilly** (`stevedeguilly`) — https://www.malt.fr/profile/stevedeguilly
  rate: 550 €/day, city: Nice, Disponibilité confirmée
  tagline: Consultant IA & Automatisation (n8n) | Souverain
  skills: Consultant IA|Agent IA|Automatisation IA|n8n|Souveraineté numérique|LLM
- **Clément Verhille** (`clementverhille`) — https://www.malt.fr/profile/clementverhille
  rate: 600 €/day, city: Paris, rating: 5, reviews: (3)
  tagline: Développeur Fullstack & IA | LLM/Agents, Go/Node
  skills: Node.js|Fullstack|intelligence artificielle|Typescript|Golang|PostgreSQL
- **Rudolf Larregain Feller** (`rudolflarregainfeller`) — https://www.malt.fr/profile/rudolflarregainfeller
  rate: 1 500 €/day, city: Marne La Vallée
  tagline: Architecte IA agentique · LLM, RAG, MCP, Claude
  skills: intelligence artificielle|Machine learning|Python|LLM|Cybersécurité|coordination internationale
- **Bruno Soulez** (`brunosoulez`) — https://www.malt.fr/profile/brunosoulez
  rate: 835 €/day, city: Paris, Supermalter
  tagline: Développeur Senior — Claude Code & IA
  skills: Efficacité opérationnelle|intelligence artificielle|Claude Code|Node.js|Application Mobile|Coding Experience
- **Pierre-Louis Pagliero** (`pierrelouispagliero`) — https://www.malt.fr/profile/pierrelouispagliero
  rate: 450 €/day, city: Montataire
  tagline: Développeur Full-Stack & DevOps
  skills: JavaScript / TypeScript|Python|Amazon Web Services|Pulumi|Vue.js|Laravel
- **Bruno Martin** (`brunomartin`) — https://www.malt.fr/profile/brunomartin
  rate: 700 €/day, city: Paris 12e Arrondissement
  tagline: Generative AI consultant & trainer - PhD - ex CTO
  skills: Python|Architecture logicielle|GenAI|PDF interactif|FastAPI|Développement web
- **Zakaryae L.** (`zakaryaelancar`) — https://www.malt.fr/profile/zakaryaelancar
  rate: 500 €/day, city: Paris
  tagline: Développeur Full Stack Java | Angular | Cobol
  skills: Java|COBOL|Angular|Spring|Gitlab CI/CD|JPA/Hibernate
- **Yohan Goncalves** (`yohangoncalves`) — https://www.malt.fr/profile/yohangoncalves
  rate: 750 €/day, city: Paris
  tagline: Développeur IA | Python FastAPI LLM RAG MCP Agents
  skills: Langchain|Python|LangGraph|RAG|LLMs|DevOps
- **Adrien Fournié** (`adrienfournie`) — https://www.malt.fr/profile/adrienfournie
  rate: 500 €/day, city: Montpellier
  tagline: Senior Frontend Dev | React Next.js Expert
  skills: React.js|Typescript|Next.js|Automatisation IA|NestJs|Management d'équipe
- **Tom Andrieu** (`toma1`) — https://www.malt.fr/profile/toma1
  rate: 550 €/day, city: Avignon
  tagline: Développeur Web | UX | IA | Fullstack
  skills: Angular|Agent IA|NestJs|Application Mobile|User Experience (UX)|IA générative
- **Romeo Roy** (`romeoroy`) — https://www.malt.fr/profile/romeoroy
  rate: 550 €/day, city: Sermesse
  tagline: Développeur IA - Flutterflow - N8N
  skills: JavaScript|Node.js|e-commerce|Prestashop|HTML5|jQuery
- **Alexandre H.** (`alexandrehunault`) — https://www.malt.fr/profile/alexandrehunault
  rate: 600 €/day, city: Paris, rating: 5, reviews: (2)
  tagline: Ingénieur IA - Expert - Tech-Lead
  skills: PHP|API|IA|LLM & Agents IA|Start-up|REST
- **Ahmed S.** (`ahmedsoussi`) — https://www.malt.fr/profile/ahmedsoussi
  rate: 667 €/day, city: Paris, rating: 4.7, reviews: (2)
  tagline: Full Stack Developer & AI Engineer
  skills: Agent IA|LLM|Retrieval-Augmented Generation (RAG)|Next.js|Python|JavaScript
- **Selim Z.** (`mohamedselimzaouali`) — https://www.malt.fr/profile/mohamedselimzaouali
  rate: 450 €/day, city: Lille, Disponibilité confirmée
  tagline: Développeur Senior • PHP • Laravel
  skills: Laravel|SQL|Git|Amazon Web Services (AWS)|PHP|Python
- **Bandiougou Traore** (`bandiougoutraore`) — https://www.malt.fr/profile/bandiougoutraore
  rate: 580 €/day, city: Paris
  tagline: Ingénieur IA / LLM · AWS Certified
  skills: IA générative|AWS (Amazon Web Services)|Programmation Python|RAG|Prompt engineering|java
- **Mohamed M.** (`mohamedmaalej`) — https://www.malt.fr/profile/mohamedmaalej
  rate: 550 €/day, city: Lognes
  tagline: Senior Java Backend · APIs · GenAI · LLM
  skills: Spring boot|Architecture Microservices|API REST|Java|Développement Back-End|Spring
- **Jean-Christophe Bodin** (`jeanchristophebodin`) — https://www.malt.fr/profile/jeanchristophebodin
  rate: 550 €/day, city: Angoulême
  tagline: Tech Lead | Senior FullStack Dev | Java | Quarkus
  skills: Architecte logiciel|Gestion de projet technique|Java|Quarkus|Développement full-stack|c++
- **Benjamin Bulian** (`benjaminbulian`) — https://www.malt.fr/profile/benjaminbulian
  rate: 730 €/day, city: Nantes
  tagline: Consultant DevSecOps - CKA, AWS, Terraform
  skills: DevSecOps|Azure DevOps|Kubernetes|Gitlab CI/CD|Audit|Ansible
- **Martin Ratinaud** (`martinratinaud`) — https://www.malt.fr/profile/martinratinaud
  rate: 1 500 €/day, city: Paris, Supermalter, Disponibilité confirmée
  tagline: Fractional Head of AI / CTO
  skills: React.js|Next.js|Claude Code|Agents IA|Formation|MongoDB
- **Alexis Vivier** (`alexisvivier1`) — https://www.malt.fr/profile/alexisvivier1
  rate: 500 €/day, city: Nantes, rating: 5, reviews: (1)
  tagline: AI & Backend developer - NestJS
  skills: NestJs|Agents IA|Retrieval-Augmented Generation (RAG)|Microservices|Typescript|JavaScript
- **Paul Chauvin** (`paulchauvin`) — https://www.malt.fr/profile/paulchauvin
  rate: 900 €/day, city: Paris, rating: 5, reviews: (3)
  tagline: Expert IA | LLM | RAG
  skills: LLM|Agent IA|RAG|intelligence artificielle|IA générative|Pandas
- **Stéphane Koche** (`stephanekoche`) — https://www.malt.fr/profile/stephanekoche
  rate: 650 €/day, city: Strasbourg
  tagline: Generative AI Platform Engineer | RAG, LLM, Cloud
  skills: Python|LLMOps|Google Cloud Platform|Retrieval-Augmented Generation (RAG)|LLM|NLP
- **Lyes M.** (`lyesm`) — https://www.malt.fr/profile/lyesm
  rate: 800 €/day, city: Paris
  tagline: Directeur de projet transformation digitale & IA
  skills: Direction de projet|Gestion de projet|PMO|Gouvernance IT|intelligence artificielle|JIRA
- **Lucas Lubasinski** (`lucaslubasinski`) — https://www.malt.fr/profile/lucaslubasinski
  rate: 500 €/day, city: Paris, rating: 5, reviews: (2)
  tagline: Développeur Full-Stack JavaScript
  skills: Vue.js|React Native|Nuxt.js|NestJs|API REST|MySQL
- **Sterley L.** (`sterleygilbertlabady`) — https://www.malt.fr/profile/sterleygilbertlabady
  rate: 125 €/day, city: Paris
  tagline: PhD in Artificial Intelligence
  skills: Machine learning|Data science|Pytorch|IA générative|Deep Learning|ROS
- **Jessy Bonnotte** (`jessybonnotte2`) — https://www.malt.fr/profile/jessybonnotte2
  rate: 500 €/day, city: Montpellier
  tagline: AI Engineer | Mobile & full-stack
  skills: AI Agents|Application Mobile|LLM|Fullstack|IA|KMM
- **Luc C.** (`lucchmielowski`) — https://www.malt.fr/profile/lucchmielowski
  rate: 700 €/day, city: Paris
  tagline: Senior Platform Engineer
  skills: Kubernetes|Kyverno|AWS|GO|Amazon Web Services|CI/CD
- **Paul Jeandel** (`pauljeandel`) — https://www.malt.fr/profile/pauljeandel
  rate: 550 €/day, city: Marseille
  tagline: Architecte IA | Expert Claude, Claude Code & MCP
  skills: Architecture IA|Claude|Claude Code|Agent IA|Automatisation IA|Anthropic
- **Vivek B.** (`vivekbhaugeerutty`) — https://www.malt.fr/profile/vivekbhaugeerutty
  rate: 850 €/day, city: Paris
  tagline: Consultant IA | Agents IA & RAG | Product Owner
  skills: Agentic AI|Stratégie produit|Développement de services Backend|Développement d'interface Front End|RAG|OpenAI
- **Alexandre A.** (`alexandreayari`) — https://www.malt.fr/profile/alexandreayari
  rate: 800 €/day, city: Paris, rating: 5, reviews: (2)
  tagline: Senior AI Engineer | LLMs · Agents · Claude Code
  skills: Python|ChatGPT|IA générative|Agent IA|Claude Code|SQL
- **Zain Asif** (`asifzain`) — https://www.malt.fr/profile/asifzain
  rate: 750 €/day, city: Paris, rating: 5, reviews: (3)
  tagline: Expert C# .NET | ASP.NET | Blazor | Azure | AI
  skills: .NET|Blazor|Microsoft Azure|Azure OpenAI|C#|ASP.NET
- **Eric Mahuet** (`ericmahuet`) — https://www.malt.fr/profile/ericmahuet
  rate: 550 €/day, city: Toulouse
  tagline: Consultant IA & Architecture - Tech Lead
  skills: Agent IA|LLM|Langchain|CrewAI|RAG|LangGraph
- **Edouard F.** (`edouardfoussier`) — https://www.malt.fr/profile/edouardfoussier
  rate: 900 €/day, city: Paris
  tagline: Applied AI Engineer · Full-stack AI Systems
  skills: AI Builder|Data Scientist LLM|Data Scientist RAG|Agentic AI|Applied AI|Chatbot
- **Victor V.** (`victorvielpeau`) — https://www.malt.fr/profile/victorvielpeau
  rate: 450 €/day, city: Nantes
  tagline: Consultant | Product Designer UX UI
  skills: UX/UI Design|Design Systems|Product design|Product Discovery|Design Thinking|Adobe Photoshop
- **Antoine Lassagne** (`antoinelassagne`) — https://www.malt.fr/profile/antoinelassagne
  rate: 1 400 €/day, city: Paris, Supermalter
  tagline: Strategy, RevOps & AI Consultant · Fractional CRO
  skills: AI Strategy|Business plan|Revenue Management|Agentic AI|Stratégie de prix|Stratégie d'entreprise
- **Johan Elberg** (`johanelberg`) — https://www.malt.fr/profile/johanelberg
  rate: 550 €/day, city: Paris
  tagline: AI Engineer & Full Stack | Agents IA, LLM, MCP
  skills: React Native|Expo|Node.js|Typescript|JavaScript|PostgreSQL
- **Alexandre Hernandez** (`alexandrehernandez5`) — https://www.malt.fr/profile/alexandrehernandez5
  rate: 400 €/day, city: Lyon
  tagline: Développeur Full Stack & IA Agentique - Web/Mobile
  skills: React.js|Next.js|Flutter|Node.js|Claude Code|Gaming
- **Marc B.** (`marcbertel`) — https://www.malt.fr/profile/marcbertel
  rate: 720 €/day, city: Nantes
  tagline: AI Solutions Architect – Agentic AI, LLM, MCP
  skills: Data science|intelligence artificielle|Python|LLMOps|Agent IA|Computer Vision
- **Francesca Ballone** (`francescaballone`) — https://www.malt.fr/profile/francescaballone
  rate: 400 €/day, city: Lille, rating: 5, reviews: (1)
  tagline: Operations & Project Manager | Process, IA & CX
  skills: Gestion de projet|Pilotage de projets digitaux|Gestion de projets internationaux|Gestion de projet agile|Méthode agile|Agile Scrum
- **Quentin N.** (`quentinnivelais`) — https://www.malt.fr/profile/quentinnivelais
  rate: 700 €/day, city: Rennes, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Teach Leads & Architecte - IA, LLM & Web3
  skills: CTO|Architecture logicielle|Blockchain|Agents IA|LLM|Infrastructure as code
- **Benoît B.** (`benoitbernier`) — https://www.malt.fr/profile/benoitbernier
  rate: 350 €/day, city: Aix-en-Provence
  tagline: Dev Python & Apps Script
  skills: Google Apps Script|Python|Automatisation de processus métier|Securité informatique|Data visualisation|Cybersécurité
- **Robin Doise** (`robindoise`) — https://www.malt.fr/profile/robindoise
  rate: 550 €/day, city: Lille
  tagline: Développeur FullStack .NET/React
  skills: Microsoft Azure|C#|React.js|Typescript|SQL Server|JavaScript
- **Youssef L.** (`yousseflazrak`) — https://www.malt.fr/profile/yousseflazrak
  rate: 600 €/day, city: Paris
  tagline: Senior Fullstack | GenAI Next.js Python Node LLM
  skills: React.js|Langchain|LLM|Next.js|AI Agents|Node.js
- **Albert Barsamov** (`albertbarsamov`) — https://www.malt.fr/profile/albertbarsamov
  rate: 500 €/day, city: Paris, rating: 5, reviews: (3), Disponibilité confirmée
  tagline: Développeur Full Stack React | TypeScript | IA
  skills: React.js|Typescript|Node.js|IA générative|Next.js|JavaScript
- **Sébastien Nobour** (`sebastien-nobour`) — https://www.malt.fr/profile/sebastien-nobour
  rate: 530 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur Fullstack Senior React / Node.js
  skills: React.js|Node.js|Typescript|Fullstack|DevOps|Développeur React.js
- **Clément Schmitt** (`clementschmitt4`) — https://www.malt.fr/profile/clementschmitt4
  rate: 200 €/day, city: Lyon
  tagline: Architecte IA | Agents IA · Claude · n8n · Python
  skills: Python|intelligence artificielle|Agent IA|n8n|Automatisation|Développement de logiciels
- **Mohamed B.** (`mohamedbouzid3`) — https://www.malt.fr/profile/mohamedbouzid3
  rate: 700 €/day, city: Paris
  tagline: Senior Java/C++ Developer | Spring/IA/MCP/LLM
  skills: Java|Spring boot|C++|Agent IA|AI Automation|Architecture distribuée
- **Philippe Khill** (`philippekhill1`) — https://www.malt.fr/profile/philippekhill1
  rate: 800 €/day, city: Paris
  tagline: Senior Product Manager | IA & LLM | SaaS | Dev
  skills: Gestion de produit|Software as a Service (SaaS)|UI/UX Design|Stratégie produit|Product Discovery|Product roadmap
- **Hugo V.** (`hugoverdiere1`) — https://www.malt.fr/profile/hugoverdiere1
  rate: 500 €/day, city: La Rochelle
  tagline: Agent Vocal & Automatisation | PME
  skills: Automatisation|Automatisation des tâches|n8n|Optimisation des processus|Agent Vocal|Chatbot IA
- **Dame L.** (`damelo1`) — https://www.malt.fr/profile/damelo1
  rate: 600 €/day, city: Paris
  tagline: Développeur python AI
  skills: RAG|Retrieval-Augmented Generation (RAG)|Ragas|Langchain|FastAPI|Atlassian JIRA
- **Debanjan Mazumdar** (`debanjanmazumdar`) — https://www.malt.fr/profile/debanjanmazumdar
  rate: 600 €/day, city: Paris
  tagline: Automatisation IA | Ingénieur GTM | Claude Code
  skills: Automatisation|CRM|AI Automation|Claude Code|Go-to-Market (GTM) Strategy|intelligence artificielle
- **Lucas B.** (`lucasbometon`) — https://www.malt.fr/profile/lucasbometon
  rate: 850 €/day, city: Paris, Disponibilité confirmée
  tagline: AI Architect | Agentic AI
  skills: Azure AKS|Gateway|Gouvernance IA|Sécurité IA|Snowflake|Azure Functions
- **Jawher Guemri** (`jawherguemri`) — https://www.malt.fr/profile/jawherguemri
  rate: 350 €/day, city: Paris
  tagline: AI Software engineer
  skills: Python|intelligence artificielle|Agent IA|Développement Back-End|Chatbot|Intégration d'une API externe
- **Skander Mejdi** (`skandermejdi`) — https://www.malt.fr/profile/skandermejdi
  rate: 650 €/day, city: Grenoble, Disponibilité confirmée
  tagline: Lead Developer PHP / Symfony / Laravel
  skills: PHP|Développement Back-End|DevOps|Google cloud|Développement assisté par IA|SQL
- **Kevin V.** (`kevinvalfin`) — https://www.malt.fr/profile/kevinvalfin
  rate: 556 €/day, city: Paris
  tagline: Développeur Fullstack TypeScript & IA
  skills: Node.js|Typescript|intelligence artificielle|Next.js|Flutter|JavaScript
- **Armand T.** (`armandthierus`) — https://www.malt.fr/profile/armandthierus
  rate: 550 €/day, city: Paris, Supermalter
  tagline: Data Scientist Python GenAI/Agent/RAG
  skills: Agent IA|NLP|Data science|LLM|Deep Learning|Visualisation de données
- **Jordi Oszust** (`jordioszust`) — https://www.malt.fr/profile/jordioszust
  rate: 500 €/day, city: Pau
  tagline: Ingénieur IA | LLM / RAG / Agents IA
  skills: Agent IA|RAG|Python|Langchain|LLM|Agent AI
- **Florian Francese** (`florianfrancese`) — https://www.malt.fr/profile/florianfrancese
  rate: 550 €/day, city: Ozoir-la-Ferrière, Disponibilité confirmée
  tagline: Chef de projet IA — Automatisation & agents IA
  skills: intelligence artificielle|Automatisation IA|n8n|LLM|Gestion de projet|Claude
- **Mohammed D.** (`mohammeddiedhiou`) — https://www.malt.fr/profile/mohammeddiedhiou
  rate: 780 €/day, city: Bordeaux
  tagline: Architecte Solutions
  skills: Java|Apache Kafka|intelligence artificielle|Spring boot|Architecture SI|Angular
- **Alexandre P.** (`alexandrepilleyre`) — https://www.malt.fr/profile/alexandrepilleyre
  rate: 350 €/day, city: Clermont-Ferrand
  tagline: Développeur Full-Stack | React | Typescript | Rust
  skills: Typescript|React.js|React Native|Rust|intelligence artificielle|Développement de services Backend
- **Abderahim M.** (`abderahimmazouz`) — https://www.malt.fr/profile/abderahimmazouz
  rate: 350 €/day, city: Épinay-sur-Seine, Disponibilité confirmée
  tagline: Agents Vocaux IA | RAG | FastAPI | n8n | Livekit
  skills: FastAPI|Machine learning|Natural Language Processing (NLP)|Automatisation n8n|callbot|Traitement automatique des langues (NLP)
- **Aaron A.** (`aaronattias`) — https://www.malt.fr/profile/aaronattias
  rate: 780 €/day, city: Paris, Disponibilité confirmée
  tagline: Ingénieur IA — Agents IA, RAG & orchestration LLM
  skills: AI Agents|intelligence artificielle|LLM|RAG|Automatisation|Agent IA
- **Franky Christian E.** (`frankychristianenyeguemenyeng`) — https://www.malt.fr/profile/frankychristianenyeguemenyeng
  rate: 550 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Expert n8n & IA — Automatisation CRM
  skills: n8n|Automatisation|Intégration API|Pipedrive|Agents IA|RAG
- **Benoit M.** (`benoitmidon`) — https://www.malt.fr/profile/benoitmidon
  rate: 1 100 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Consultant & CTO | Stratégie digitale,produit,IA
  skills: CTO as a Service|Direction technique|CTO|stratégie digital|intelligence artificielle|Product management
- **Baptiste Fehrenbach** (`baptistefehrenbach`) — https://www.malt.fr/profile/baptistefehrenbach
  rate: 610 €/day, city: Rouen, rating: 5, reviews: (3), Disponibilité confirmée
  tagline: Expert Symfony | Audit & debug SaaS
  skills: Symfony|Vue.js|API REST|Développement Back-End|Développement Front-End|JavaScript
- **Jean Toselli** (`jean`) — https://www.malt.fr/profile/jean
  rate: 950 €/day, city: Marseille
  tagline: Je ship des agents IA autonomes solo, en semaines.
  skills: intelligence artificielle|IA générative|Agent IA|LLM|Stratégie d'entreprise|external-api-integration
- **Guillaume Piet** (`guillaumepiet1`) — https://www.malt.fr/profile/guillaumepiet1
  rate: 650 €/day, city: Nantes, Disponibilité confirmée
  tagline: Analytics Engineer | GA4, GTM-SS, BigQuery, RGPD
  skills: Server-side tracking|Tracking|Mise en conformité RGPD|GA4|Analytics Engineering|Facebook Conversions API
- **Hichem A.** (`hichemaggoun`) — https://www.malt.fr/profile/hichemaggoun
  rate: 550 €/day, city: Paris
  tagline: Automatisation IA | LeadGen | Claude,N8N,Instantly
  skills: Automatisation IA|Automatisation des processus métiers|Génération de leads|Lead generation|BtoB Lead Generation|OCR
- **Kenan K.** (`kenankasongo`) — https://www.malt.fr/profile/kenankasongo
  rate: 390 €/day, city: Paris, rating: 5, reviews: (2), Disponibilité confirmée
  tagline: Développeur Backend Python | FastAPI · IA · n8n
  skills: Python|Automatisation|Next.js|Développement de services Backend|API|TailwindCSS
- **Ilya Yakubenka** (`ilyayakubenka`) — https://www.malt.fr/profile/ilyayakubenka
  rate: 600 €/day, city: Lyon, Disponibilité confirmée
  tagline: Consultant Automatisation IA | Agents IA | n8n
  skills: Automatisation IA|n8n|Agent IA|API|Workflow automation|Powershell
- **Driss Chakour** (`drisschakour`) — https://www.malt.fr/profile/drisschakour
  rate: 800 €/day, city: Paris
  tagline: Data & AI Product | ML | Gen AI | LLM | Agentic
  skills: Machine learning|Python|RAG|LLM|Data Product Management|Google cloud
- **Tawfik M.** (`tawfikmaalejaiengineer`) — https://www.malt.fr/profile/tawfikmaalejaiengineer
  rate: 750 €/day, city: Paris, Supermalter, Disponibilité confirmée
  tagline: AI Engineer & Fullstack GenAI | RAG Agent IA MCP
  skills: RAG|IA générative|Agent IA|LLM|Chatbot IA|AI Engineer
- **Matthieu Herman** (`matthieuherman`) — https://www.malt.fr/profile/matthieuherman
  rate: 600 €/day, city: Paris, Disponibilité confirmée
  tagline: Founder | Chief Product Officer | Dev IA/Agent/MCP
  skills: Stratégie produit|UX Design|React / Next.js|Architecture logicielle|Chatbot IA|Optimisation SEO
- **Clément Sipieter** (`clement6pitech`) — https://www.malt.fr/profile/clement6pitech
  rate: 900 €/day, city: Toulouse
  tagline: Ingénieur Ontologie / IA - CTO
  skills: Ontologies|Kotlin Multiplatform|LLM|GraphRAG|CTO|SPARQL
- **Damien Deturck** (`damiendeturck`) — https://www.malt.fr/profile/damiendeturck
  rate: 500 €/day, city: Bordeaux, rating: 5, reviews: (8)
  tagline: Développeur & Ingénieur DevOps freelance
  skills: Node.js|JavaScript|Vue.js|Docker|Management CI/CD|PostgreSQL
- **Alexandre Sarrazin** (`alexandresarrazin1`) — https://www.malt.fr/profile/alexandresarrazin1
  rate: 350 €/day, city: Bordeaux
  tagline: Développeur Full Stack
  skills: React.js|React Native|Node.js|Symfony|LLMs|Vue.js
- **Louis Schlegel** (`louisschlegel`) — https://www.malt.fr/profile/louisschlegel
  rate: 400 €/day, city: Paris, Disponibilité confirmée
  tagline: AI Engineer & Fullstack Python, Agent IA, RAG, MCP
  skills: Python|RAG|Typescript|Agent IA|Claude API|TailwindCSS
- **Alexandre Ribault** (`alexandreribault2`) — https://www.malt.fr/profile/alexandreribault2
  rate: 550 €/day, city: Paris
  tagline: Développeur Salesforce Commerce Cloud (SFCC/SFRA)
  skills: Salesforce Commerce Cloud|SFCC|SFRA|JavaScript|Node.js|OCAPI
- **Mattéo G.** (`matteogalfre`) — https://www.malt.fr/profile/matteogalfre
  rate: 389 €/day, city: Lyon
  tagline: Développeur IA · Automatisation & Agents IA
  skills: Automatisation|IA générative|Agent IA|LLM|Computer Vision|Intégration d'une API externe
- **Yoann Devulder** (`yoanndevulder1`) — https://www.malt.fr/profile/yoanndevulder1
  rate: 1 500 €/day, city: Paris, Disponibilité confirmée
  tagline: Directeur IA & Transition | ex-CEO robotique
  skills: Management de transition IT|Agent IA|Automatisation IA|Transformation digitale|n8n|Management de transition
- **Cedric Jean** (`cedricjean3`) — https://www.malt.fr/profile/cedricjean3
  rate: 750 €/day, city: Lyon
  tagline: Consultant IA | Agents IA & automatisation B2B
  skills: Go-to-Market (GTM) Strategy|Agent IA|Automatisation IA|IA générative|Intégration IA|Hubspot
- **Katrin T.** (`katrintillmans`) — https://www.malt.fr/profile/katrintillmans
  rate: 380 €/day, city: Paris
  tagline: Growth Hacking | GTM Engineer | RevOps
  skills: Lead generation|Stratégie d'acquisition|Automatisation|Scraping|Revenue Operations|Hubspot
- **Thomas Raynal** (`thomasraynal`) — https://www.malt.fr/profile/thomasraynal
  rate: 889 €/day, city: Paris
  tagline: CTO Freelance | IA Locale, Robotique & IoT
  skills: Robotique|IoT|Application Mobile|Serveur Linux|intelligence artificielle|ROS2
- **Imad Kdeih** (`imadkdeih`) — https://www.malt.fr/profile/imadkdeih
  rate: 780 €/day, city: Paris, Supermalter
  tagline: Chef de projet - PMO - MOA - Coach Agile
  skills: Gestion de projet|Méthode agile|Management d'équipe|coach agile|PMO|Core Banking
- **Amine M.** (`aminemedjber1`) — https://www.malt.fr/profile/aminemedjber1
  rate: 490 €/day, city: Paris, Disponibilité confirmée
  tagline: LLM Engineer & Full-Stack IA | Ex-CTO
  skills: LLM|RAG|Supabase|Automatisation IA|Claude AI|Agent IA
- **Christophe Lamarque** (`christophelamarque`) — https://www.malt.fr/profile/christophelamarque
  rate: 220 €/day, city: Toulouse
  tagline: Lead développeur Full Stack
  skills: Fullstack|intelligence artificielle|Next.js|Node.js|React.js|Intégration d'une API externe
- **Idris Salvi** (`idrissalvi`) — https://www.malt.fr/profile/idrissalvi
  rate: 500 €/day, city: Paris
  tagline: Consultant Automatisation et Implémentation IA
  skills: Make (Integromat)|n8n|Airtable|Automatisation|IA|Make
- **Mathys Henneron** (`mathyshenneron`) — https://www.malt.fr/profile/mathyshenneron
  rate: 400 €/day, city: Lille, Disponibilité confirmée
  tagline: Dév. Full-Stack Next.js | IA & Automatisation PME
  skills: Next.js|intelligence artificielle|Automatisation|Application métier|Intégration ERP|Typescript
- **Daniel David** (`danlamachineaidees1`) — https://www.malt.fr/profile/danlamachineaidees1
  rate: 600 €/day, city: Clermont-Ferrand
  tagline: Ingénieur Développeur Fullstack - SaaS - IA
  skills: JavaScript|Typescript|Java|intelligence artificielle|SAAS|Développement de services Backend
- **Samuel B.** (`samuelbenainous`) — https://www.malt.fr/profile/samuelbenainous
  rate: 700 €/day, city: Paris
  tagline: Architecte IA & Agents — Python, n8n, RAG, MCP
  skills: Agents IA|Architecture IA|Automatisation|intelligence artificielle|n8n|Python
- **Olivier Lenoir** (`olivierlenoir`) — https://www.malt.fr/profile/olivierlenoir
  rate: 700 €/day, city: Paris
  tagline: Développeur Automatisation & Intégration IA
  skills: Automatisation|intelligence artificielle|Golang|VBA Excel|Formation|Bureautique
- **Théo C.** (`theocanale`) — https://www.malt.fr/profile/theocanale
  rate: 1 200 €/day, city: Paris
  tagline: Consultant IA | Stratégie & Formation Pratique
  skills: Conseil IA|Automatisation|No code|Vibe coding|Agent IA|IA générative
- **Klevis Golemi** (`klevisgolemi`) — https://www.malt.fr/profile/klevisgolemi
  rate: 550 €/day, city: Bordeaux
  tagline: Spécialiste Automatisation & IA | N8N, Make, Agent
  skills: Automatisation des workflows|Intégration d'API & connexion d'outils|Agents IA & automatisation IA|Airtable & solutions no-code|Dashboards & pilotage de la performance|Optimisation des processus
- **Ismail H.** (`ismailhatim1`) — https://www.malt.fr/profile/ismailhatim1
  rate: 280 €/day, city: Paris
  tagline: Expert Automation n8n & Agent
  skills: n8n|API Integration|AI Agents|GPT|Zapier|Intégration de données (ETL, ELT et entreposage de données)
- **Raphaël De Laroche** (`raphaeldelaroche`) — https://www.malt.fr/profile/raphaeldelaroche
  rate: 500 €/day, city: Paris, rating: 5, reviews: (8), Disponibilité confirmée
  tagline: Développeur Fullstack | WordPress, React, Next.js
  skills: Wordpress|React.js|Next.js|API|Design UX/UI|GraphQL
- **Davy A.** (`davyabderrahman`) — https://www.malt.fr/profile/davyabderrahman
  rate: 590 €/day, city: Mâcon, Disponibilité confirmée
  tagline: Développeur IA + DevOps
  skills: pyton|intelligence artificielle|Claude Code|DevOps|Chatbot IA|Architecture logicielle
- **Yohann Valentin** (`yohannvalentin`) — https://www.malt.fr/profile/yohannvalentin
  rate: 595 €/day, city: Grenoble, rating: 5, reviews: (1), Supermalter
  tagline: Lead Dev & DevOps · Agent IA · TS · Symfony
  skills: Symfony|Ansible|Typescript|Agent IA|DevOps|Méthode agile
- **Valentin Mercier** (`valentinmercier2`) — https://www.malt.fr/profile/valentinmercier2
  rate: 590 €/day, city: Paris, rating: 5, reviews: (3), Disponibilité confirmée
  tagline: Développeur IA & Full-Stack | Bubble → Next.js
  skills: Bubble|MVP|intelligence artificielle|Next.js|Supabase|n8n
- **Salah Outemsaa** (`salahoutemsaa`) — https://www.malt.fr/profile/salahoutemsaa
  rate: 400 €/day, city: Nîmes, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur IA | Automatisation n8n | Agents IA
  skills: intelligence artificielle|Agents IA|Automatisation n8n|RAG|Développement Back-End|Java Spring Boot
- **Raphael Masson** (`raphaelmasson1`) — https://www.malt.fr/profile/raphaelmasson1
  rate: 450 €/day, city: Paris, rating: 5, reviews: (4), Disponibilité confirmée
  tagline: Expert Data & Automatisation CRM B2B | Agents IA
  skills: Automatisation IA|Agents IA|Claude|CRM|Automatisation CRM|Intégrateur HubSpot
- **Stéphane Schenkel** (`stephaneschenkel`) — https://www.malt.fr/profile/stephaneschenkel
  rate: 600 €/day, city: Lyon, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur Full-Stack / Ingénieur DevOps / GenAI
  skills: C#|Python|Vue.js|DevOps|Amazon Web Services|PostgreSQL
- **Léo Hallak** (`leohallak`) — https://www.malt.fr/profile/leohallak
  rate: 440 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développement d'agents IA et automatisation n8n
  skills: intelligence artificielle|Agent IA|n8n|Automatisation|Claude|Architecture de systèmes IA
- **Fabrice Picq** (`fabricepicq`) — https://www.malt.fr/profile/fabricepicq
  rate: 850 €/day, city: Lyon, Supermalter, Disponibilité confirmée
  tagline: Consultant SEO, SEA, GEO - Médias & E-commerce
  skills: Audit SEO|stratégie digitale|Microsoft Power BI|Google AdWords|Google Discover|Stratégie SI
- **Amina Marie** (`aminamarie`) — https://www.malt.fr/profile/aminamarie
  rate: 500 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Expert IA | Automatisation IA - agent IA - N8n
  skills: Agent IA|Automatisation IA|n8n|ChatGPT|Make|noSQL
- **Olivier D.** (`olivierdavid2`) — https://www.malt.fr/profile/olivierdavid2
  rate: 600 €/day, city: Châteaurenard, rating: 5, reviews: (1)
  tagline: Développeur IA — Automatisation, API, application
  skills: Artificial Intelligence (AI)|Agent IA|OpenAI|Automatisation|API|SQL
- **Yacine Rouizi** (`yacinerouizi1`) — https://www.malt.fr/profile/yacinerouizi1
  rate: 400 €/day, city: Paris, rating: 4.8, reviews: (4), Disponibilité confirmée
  tagline: Automatisation & Agent IA | n8n | MCP | RAG
  skills: n8n|Automatisation|Agent IA|Automatisation IA|Claude Code|Machine Learning & Deep Learning
- **Thibault Scandolera** (`thibaultscandoleradeveloppementweb`) — https://www.malt.fr/profile/thibaultscandoleradeveloppementweb
  rate: 650 €/day, city: Paris, rating: 5, reviews: (9)
  tagline: Ingénieur agents IA & automatisation (n8n), FDE
  skills: Agent IA|n8n|Intégration LLM|Fullstack|AI Engineer|Forward Deployed Engineer (FDE)
- **Alexandre Devaux** (`alexandredevaux`) — https://www.malt.fr/profile/alexandredevaux
  rate: 610 €/day, city: Béziers, Disponibilité confirmée
  tagline: Lead Dev Full-Stack TS · IA agentique (MCP)
  skills: Claude Code|Amazon Web Services|NestJs|Next.js|MongoDB|Typescript
- **Gauvain Thery** (`gauvainthery`) — https://www.malt.fr/profile/gauvainthery
  rate: 650 €/day, city: Lorient, Disponibilité confirmée
  tagline: Consultant IA | Claude | Claude Code
  skills: intelligence artificielle|Automatisation|Agent IA|Claude|Développement web|intelligence artificielle
- **Valentin Allaire** (`valentinallaire`) — https://www.malt.fr/profile/valentinallaire
  rate: 750 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: CTO & Forward Deployed Engineer IA/N8N/FDE
  skills: Agent IA|LLM|n8n|Orchestration d'agents IA|FDE|Make
- **Antoine R.** (`8dev`) — https://www.malt.fr/profile/8dev
  rate: 450 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Developpeur fullstack
  skills: Next.js|Typescript|React Native|Node.js|DevOps|Cloud
- **Yoann Tasset** (`yoanntasset`) — https://www.malt.fr/profile/yoanntasset
  rate: 850 €/day, city: Paris, rating: 5, reviews: (6)
  tagline: Consultant Chatbot IA Service Client Crisp IM
  skills: support client|B2B SaaS|Crisp|Agent IA|Automatisation IA|Intercom
- **Bouthaina H.** (`bouthainahamaissia`) — https://www.malt.fr/profile/bouthainahamaissia
  rate: 700 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Consultante et Formatrice en IA
  skills: Python|LLM|IA générative|Stable Diffusion|RAG|Deep Learning
- **Hichem Mosbah** (`hichemmosbeh1`) — https://www.malt.fr/profile/hichemmosbeh1
  rate: 650 €/day, city: Paris, Supermalter, Disponibilité confirmée
  tagline: QA Testeur Automatisation | Lead QA
  skills: QA testing|Automatisation des tests|CI/CD|Playwright|Cypress|User Testing
- **Clément Faure** (`clementfaurepro`) — https://www.malt.fr/profile/clementfaurepro
  rate: 500 €/day, city: Bordeaux, rating: 5, reviews: (13)
  tagline: Développeur Full-Stack | React Next.js | SaaS | IA
  skills: React.js|Next.js|SAAS|Développement full-stack|IA générative|Turborepo
- **Stéphanie Canovas** (`stephaniecanovas`) — https://www.malt.fr/profile/stephaniecanovas
  rate: 400 €/day, city: Marseille, rating: 5, reviews: (1)
  tagline: Consultante SEO & Site WordPress | Optimisé GEO
  skills: SEO|Wordpress|Création site internet|Expert SEO Wordpress|Audit SEO|GEO
- **Fahari H.** (`faharihamadasidi`) — https://www.malt.fr/profile/faharihamadasidi
  rate: 600 €/day, city: Marseille, rating: 5, reviews: (3), Supermalter, Disponibilité confirmée
  tagline: Développeur web | Next.js | React | Automatisation
  skills: Développeur web|Next.js|React.js|n8n|Automatisation|Développement web
- **Thomas Lopes** (`thomaslopes`) — https://www.malt.fr/profile/thomaslopes
  rate: 500 €/day, city: Paris, rating: 5, reviews: (8), Disponibilité confirmée
  tagline: Growth Engineer, Growth Ops, Web Scraping
  skills: Web Scraping|Automatisation|Génération de leads|Growth Engineering|No code|n8n
- **Mohamed B.** (`mohamedboukandoura`) — https://www.malt.fr/profile/mohamedboukandoura
  rate: 350 €/day, city: Lyon, Disponibilité confirmée
  tagline: Automatisation & Agents IA — n8n, API REST
  skills: n8n|Automatisation|Agent IA|API REST|Développement web|Python
- **Manuel Tabosa** (`manueltabosa`) — https://www.malt.fr/profile/manueltabosa
  rate: 600 €/day, city: Montpellier, Disponibilité confirmée
  tagline: Dev, API, Logiciel, Automate | Partenaire Dendreo
  skills: Marketing Automation|Dendreo|Automatisation|intelligence artificielle|API|Protection des données (RGPD, CCPA)
- **Adrien V.** (`adrienvinet`) — https://www.malt.fr/profile/adrienvinet
  rate: 650 €/day, city: Paris, rating: 5, reviews: (105), Disponibilité confirmée
  tagline: Developer, explorer & dreamer Fullstack | AI
  skills: Fullstack|Laravel|Vue.js|React Native|API / AI : Open Weights - Open Source|IA générative
- **Ernest A.** (`ernestatem`) — https://www.malt.fr/profile/ernestatem
  rate: 380 €/day, city: Nantes, rating: 4.7, reviews: (3)
  tagline: Automatisation & Agents IA | n8n
  skills: Automatisation des tâches|n8n|Agent IA|Claude Code|Claude API|LLM
- **Kaïs Boulakhlas** (`kaisboulakhlas`) — https://www.malt.fr/profile/kaisboulakhlas
  rate: 470 €/day, city: Marseille, Disponibilité confirmée
  tagline: Développeur Next.js & Agents IA | Automatisation
  skills: Next.js|React.js|Automatisation|Typescript|Agents IA|SSR
- **Pierre Vivière** (`pierreviviere`) — https://www.malt.fr/profile/pierreviviere
  rate: 600 €/day, city: Clermont-Ferrand, rating: 5, reviews: (36), Supermalter
  tagline: Développeur IA | Web/Mobile | Automatisation
  skills: Automatisation|Agents IA|Application Mobile|Application web|API|Claude
- **Sébastien Teillet** (`sebastienteillet`) — https://www.malt.fr/profile/sebastienteillet
  rate: 600 €/day, city: Sarlat-la-Canéda, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Expert Automatisation & IA| ex-CTO
  skills: Agent IA|n8n|intelligence artificielle|Automatisation|Claude|Automatisations
- **Najib Letaief** (`najibletaief`) — https://www.malt.fr/profile/najibletaief
  rate: 500 €/day, city: Montpellier, Disponibilité confirmée
  tagline: Expert n8n & Automatisation IA | Agent IA · Make
  skills: Automatisation des processus métiers|intelligence artificielle|n8n|Automatisation IA|Agent IA|Make
- **Guillaume Rivalan** (`guillaumerivalan`) — https://www.malt.fr/profile/guillaumerivalan
  rate: 675 €/day, city: Lyon, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur Python | Django | Agents IA, RAG, MCP
  skills: Python|Django|Amazon Web Services|Agent IA|RAG|Django Rest Framework
- **Julien Casanova** (`juliencasanova`) — https://www.malt.fr/profile/juliencasanova
  rate: 750 €/day, city: Paris, rating: 5, reviews: (3)
  tagline: Développeur IA | Agent IA, RAG & Orchestration
  skills: Développeur IA|Agent IA|Application métier|Orchestration IA|RAG|Création d'agent IA
- **Loïc Miret** (`loicmiret`) — https://www.malt.fr/profile/loicmiret
  rate: 600 €/day, city: Paris, rating: 5, reviews: (40), Supermalter
  tagline: Intégrateur HubSpot CRM | Sales & Agents IA
  skills: Expert HubSpot|consultant hubspot|Intégrateur HubSpot|hubspot sales|HubSpot Marketing|Formation HubSpot
- **Tanguy L.** (`tanguylareo`) — https://www.malt.fr/profile/tanguylareo
  rate: 850 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Consultant Salesforce & AI | Architect · PO · PM
  skills: intelligence artificielle|Salesforce|Gestion de projet agile|Marketing|Data visualisation|Salesforce Sales Cloud
- **Mathieu Dacheux** (`mathieudacheux`) — https://www.malt.fr/profile/mathieudacheux
  rate: 450 €/day, city: Paris, rating: 5, reviews: (12), Disponibilité confirmée
  tagline: Développeur web | Next.js | React.js | IA
  skills: Développement web|Next.js|React.js|Typescript|intelligence artificielle|n8n
- **Gilles M.** (`gillesmaroun`) — https://www.malt.fr/profile/gillesmaroun
  rate: 333 €/day, city: Nice, rating: 5, reviews: (2)
  tagline: Support IT & dépannage pour TPE/PME et particulier
  skills: Windows 11|Gestion de parc informatique|ITSM Tools|support bureautique|Dépannage de matériel informatique|migration windows 10 vers windows 11
- **Jérome D.** (`jeromedesmares`) — https://www.malt.fr/profile/jeromedesmares
  rate: 700 €/day, city: Nice, rating: 5, reviews: (1)
  tagline: Engineering Manager / Lead Backend TypeScript
  skills: Agent IA|Typescript|NestJs|LLM|Architecture logicielle|OpenClaw
- **Lahcen D.** (`lahcendadda`) — https://www.malt.fr/profile/lahcendadda
  rate: 299 €/day, city: Paris
  tagline: Architecte IA Agentique | Expert OpenClaw & MLOps
  skills: Automatisation IA|openclaw|Agentic AI|AI Agent|AI Automation|Smartlead
- **Gareth H.** (`hackflow`) — https://www.malt.fr/profile/hackflow
  rate: 500 €/day, city: Paris, rating: 5, reviews: (27)
  tagline: Agents IA & Automatisation | Chief AI Officer
  skills: Agents IA|intelligence artificielle|Automatisation|n8n|Programmation Python|OpenAI
- **Julien V.** (`julienvigneron`) — https://www.malt.fr/profile/julienvigneron
  rate: 650 €/day, city: Paris, rating: 5, reviews: (10), Disponibilité confirmée
  tagline: Expert Google Apps Script IA node next
  skills: Google Script|Typescript|Next.js|Docker|Node.js|React.js
- **Corentin P.** (`corentinp`) — https://www.malt.fr/profile/corentinp
  rate: 600 €/day, city: Paris, rating: 5, reviews: (8)
  tagline: Agent IA Texte & Vocal | Expert certifié Voiceflow
  skills: voiceflow|Chatbot IA|Agent IA|agent conversationnel|n8n|Zapier
- **Yohann L.** (`yohannlereclus`) — https://www.malt.fr/profile/yohannlereclus
  rate: 700 €/day, city: Toulouse
  tagline: Senior FastAPI & ML Engineer | Hand's on CTO
  skills: Python|Machine learning|Vision par ordinateur / Traitement d'images|FastAPI|Pytorch|Deep Learning
- **Alexandre Mignon** (`alexandremignonfullstack`) — https://www.malt.fr/profile/alexandremignonfullstack
  rate: 540 €/day, city: Paris, rating: 5, reviews: (9), Disponibilité confirmée
  tagline: Développeur Fullstack Web & IA | Next.js · Node.js
  skills: Développement full-stack|SAAS|Next.js|intelligence artificielle|Node.js|Typescript
- **Mathias Dupey** (`mathiasdupey`) — https://www.malt.fr/profile/mathiasdupey
  rate: 500 €/day, city: Paris
  tagline: Ingénieur IA RAG Agents Weaviate
  skills: Agents IA|RAG|Weaviate|Python|Langchain|Claude Agent SDK
- **Williams Yeo** (`williamsyeo`) — https://www.malt.fr/profile/williamsyeo
  rate: 600 €/day, city: Paris, Supermalter, Disponibilité confirmée
  tagline: Développeur Fullstack (React / NodeJS / AI Agents)
  skills: React.js|Node.js|JavaScript|React Native|Next.js|redux
- **Simon Duchène** (`simonduchene`) — https://www.malt.fr/profile/simonduchene
  rate: 500 €/day, city: Bordeaux, rating: 5, reviews: (2), Disponibilité confirmée
  tagline: Ingénieur IA / Forward Deployed Engineer (FDE)
  skills: Agent IA|IA générative|Automatisation|RAG|Forward Deployed Engineer|Développement produit
- **Lucas Allard** (`lucasallard2`) — https://www.malt.fr/profile/lucasallard2
  rate: 600 €/day, city: Bayonne, Disponibilité confirmée
  tagline: AI Engineer
  skills: Python|LLM|Agent IA|MLOps|RAG|Agent IA
- **Benoit Roubaud** (`benoitroubaud`) — https://www.malt.fr/profile/benoitroubaud
  rate: 800 €/day, city: Paris, rating: 5, reviews: (36), Disponibilité confirmée
  tagline: AI Engineer — Agents IA, LLM & automatisation
  skills: intelligence artificielle|IA générative|Agents IA|LLM|Automatisation|AI Automation
- **Steve Fermat** (`practicalfermat`) — https://www.malt.fr/profile/practicalfermat
  rate: 640 €/day, city: Orléans, rating: 5, reviews: (13), Supermalter, Disponibilité confirmée
  tagline: Spécialiste AWS, Cloudflare, Scaleway
  skills: AWS|Cloudflare|Scaleway|Amazon Web Services|Datadog|Argo CD
- **Bernard Gravier** (`bernardgravier`) — https://www.malt.fr/profile/bernardgravier
  rate: 450 €/day, city: Toulon, rating: 5, reviews: (32), Disponibilité confirmée
  tagline: Forward Deployed Engineer
  skills: IA générative|optimisation/automatisation|Agent IA|Forward Deployed Engineer|Scikit-learn|Python
- **Mpongo Anganda** (`djionianganda`) — https://www.malt.fr/profile/djionianganda
  rate: 600 €/day, city: Paris, Disponibilité confirmée
  tagline: Architecte IA & CTO · Agents · LLM · IaC · Cloud
  skills: Agentic AI|LLM Orchestration|Platform Engineering|Anthropic Claude|Microsoft Azure|google cloud
- **Etienne Chevalier** (`etiennechevalier`) — https://www.malt.fr/profile/etiennechevalier
  rate: 750 €/day, city: Paris, rating: 5, reviews: (12), Disponibilité confirmée
  tagline: Growth & GTM B2B - Clay expert
  skills: Stratégie Go-to-Market (GTM)|Clay|Growth B2B|CRM|Intent Data|Growth Strategies
- **Jessy A.** (`jessyadatte`) — https://www.malt.fr/profile/jessyadatte
  rate: 750 €/day, city: Paris, rating: 5, reviews: (3)
  tagline: Consultant IA — Automatisation, Agents Claude, n8n
  skills: Automatisation IA|Agents IA|n8n|intelligence artificielle|Consultant IA|Claude
- **Marc P.** (`marcptk`) — https://www.malt.fr/profile/marcptk
  rate: 500 €/day, city: Morlaix, rating: 5, reviews: (13), Disponibilité confirmée
  tagline: Dev | JS | Claude | CTO
  skills: Développeur SaaS|Refactoring|refonte site internet|Claude Code|14 ans d'expérience|Typescript
- **Geoffrey Vidal** (`geoffreyvidal`) — https://www.malt.fr/profile/geoffreyvidal
  rate: 550 €/day, city: Paris, rating: 5, reviews: (6), Supermalter, Disponibilité confirmée
  tagline: AI Agent Engineer · Claude, MCP & RAG · Automation
  skills: Claude AI|Agents IA|AI Automation|Claude Cowork|Claude API|Agent IA
- **Pierre-Marie Villareal** (`pierremarievillareal`) — https://www.malt.fr/profile/pierremarievillareal
  rate: 750 €/day, city: Paris, rating: 5, reviews: (85), Disponibilité confirmée
  tagline: Ingénieur IA · Prompt Engineer · Expert Claude
  skills: Claude|Ingénieur IA|n8n|AI Engineer|Agent IA|intelligence artificielle
- **Pierre Rondeau** (`pierrerondeau`) — https://www.malt.fr/profile/pierrerondeau
  rate: 457 €/day, city: Nantes, rating: 5, reviews: (5), Disponibilité confirmée
  tagline: Claude | Automatisation IA | Claude Code
  skills: n8n|IA générative|Automatisation IA|Prompt engineering|Claude|intelligence artificielle
- **Gabriel Martin** (`gabrielmartin`) — https://www.malt.fr/profile/gabrielmartin
  rate: 450 €/day, city: Montpellier, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur Backend Node.js | NestJS · Express
  skills: Node.js|PostgreSQL|Express|NestJs|Typescript|GraphQL
- **Julien Gibert** (`juliengibert12`) — https://www.malt.fr/profile/juliengibert12
  rate: 400 €/day, city: Paris, rating: 5, reviews: (2), Disponibilité confirmée
  tagline: AI Agents & Workflow Automation n8n Specialist
  skills: n8n|Make.com|Automatisation Make|Agent IA|n8n expert|Analyse de données
- **Loïc Gasiorowski** (`loicgasiorowski`) — https://www.malt.fr/profile/loicgasiorowski
  rate: 600 €/day, city: Paris, rating: 4.9, reviews: (7), Supermalter, Disponibilité confirmée
  tagline: Consultant IA | Agent IA & Automatisation | n8n
  skills: Agent IA|Automatisation IA|Consultant IA|n8n automatisation|n8n|intelligence artificielle
- **Remi Musabimana** (`remimusabimana1`) — https://www.malt.fr/profile/remimusabimana1
  rate: 750 €/day, city: Paris, rating: 5, reviews: (1), Supermalter, Disponibilité confirmée
  tagline: Project Manager | Product Owner | Consultant IT
  skills: Gestion de projet agile|product owner|Project Management|PMO|Workflow IA|Planification de projets
- **Vivien Perrelle** (`vivienperrelle`) — https://www.malt.fr/profile/vivienperrelle
  rate: 500 €/day, city: Lyon, rating: 5, reviews: (3), Disponibilité confirmée
  tagline: Développeur IA | Expert Agents IA & Formateur
  skills: Artificial Intelligence (AI)|Claude Code|Claude|Agent IA|Formateur IA|Retrieval Augmented Generation
- **Laura Bonnafé** (`laurabonnafe1`) — https://www.malt.fr/profile/laurabonnafe1
  rate: 750 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Formatrice IA & LLM | Copilot, Agents IA, RAG
  skills: intelligence artificielle|context engineering|LLM|IA et analyse de données|IA générative|Ingénierie des prompts
- **Nil Ben-Drihem** (`nilbendrihem`) — https://www.malt.fr/profile/nilbendrihem
  rate: 300 €/day, city: Paris
  tagline: Ingénieur Full-Stack & IA | computer vision
  skills: Python|Deep Learning|Docker|NLP|RAG|C#
- **Pierre Bernard-Bourg** (`pierrebernardbourg`) — https://www.malt.fr/profile/pierrebernardbourg
  rate: 490 €/day, city: Paris, rating: 5, reviews: (2), Disponibilité confirmée
  tagline: Automatisation IA | n8n & Make | Agent IA | CRM
  skills: Automatisation|Agents IA|n8n|Make|Chatbot IA|Intégration d'API externe
- **Hassan H.** (`hassanhouaiss`) — https://www.malt.fr/profile/hassanhouaiss
  rate: 750 €/day, city: Paris, rating: 5, reviews: (1), Supermalter, Disponibilité confirmée
  tagline: Automatisation & IA | Claude, n8n, Make, Agents IA
  skills: Automatisation IA|n8n automatisation|Claude Code|Claude Cowork|Agents IA|Anthropic
- **Thibaut Tresse** (`thibauttresse`) — https://www.malt.fr/profile/thibauttresse
  rate: 500 €/day, city: Toulouse, rating: 5, reviews: (18), Supermalter, Disponibilité confirmée
  tagline: Ingénieur Automatisation | Expert n8n & Agent IA
  skills: n8n|Agent IA|Automatisation des processus métiers|Make|Intégration API|Gitlab CI/CD
- **Zacharie L.** (`zacharielahmi1`) — https://www.malt.fr/profile/zacharielahmi1
  rate: 500 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: ex-monday.com | CRM | Optimisation de process
  skills: Monday.com|CRM|Stratégie SI|Monday CRM|Agent IA|Gestion de projet IT
- **Maxime Bouvier** (`maximebouvier`) — https://www.malt.fr/profile/maximebouvier
  rate: 500 €/day, city: Montpellier, rating: 5, reviews: (91), Supermalter, Disponibilité confirmée
  tagline: Développeur WordPress | WooCommerce | Headless
  skills: Wordpress|Elementor|Webflow|WooCommerce|Création site internet|CSS3
- **Fabien Bousquet** (`fabienbousquet`) — https://www.malt.fr/profile/fabienbousquet
  rate: 580 €/day, city: Paris
  tagline: Expert Claude Code | CTO IA hands-on | Apps IA
  skills: Claude Code|Claude|Agent IA|IA générative|CTO|JavaScript
- **Kanushananth G.** (`kanuganesha1`) — https://www.malt.fr/profile/kanuganesha1
  rate: 550 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: AI Transformation Consultant
  skills: Automatisation commerciale|Automatisation des processus avec IA|AI Automation|AI Transformation|Business Process Automation|Hubspot
- **Mathieu Escos** (`mathieuescos`) — https://www.malt.fr/profile/mathieuescos
  rate: 600 €/day, city: Lyon
  tagline: Tech Lead WordPress | CMS Headless & IA
  skills: Wordpress|Tech Lead|intelligence artificielle|Headless CMS|Next.js|Bedrock
- **Nathan L.** (`nathanlorber`) — https://www.malt.fr/profile/nathanlorber
  rate: 600 €/day, city: Strasbourg, Disponibilité confirmée
  tagline: AI/ML Engineer | LLM agents, RAG, ML production
  skills: Python|Machine learning|LLM|RAG|MLOps|DBT
- **Simon Rochwerg** (`simonrochwerg`) — https://www.malt.fr/profile/simonrochwerg
  rate: 450 €/day, city: Paris, rating: 5, reviews: (39), Disponibilité confirmée
  tagline: Expert Web Scraping & Automatisations complexes
  skills: Web Scraping|Scraper|Scraping web|Scraping|Python Scraping|Web scraping scrapping
- **Luc Franco** (`lucfranco`) — https://www.malt.fr/profile/lucfranco
  rate: 420 €/day, city: Bordeaux
  tagline: Expert n8n & Automatisation · IA · API · Python
  skills: n8n|Automatisation IA|Agent IA|Développement Back-End|ChatGPT|doker
- **Steven Diai** (`stevendiai`) — https://www.malt.fr/profile/stevendiai
  rate: 500 €/day, city: Paris, rating: 5, reviews: (92), Supermalter, Disponibilité confirmée
  tagline: Développeur Web | WordPress, Laravel, Next.js & IA
  skills: Wordpress|WooCommerce|Développement Front-End|Développement Back-End|Maintenance|E-commerce
- **Camille Vingere** (`camillevingere`) — https://www.malt.fr/profile/camillevingere
  rate: 497 €/day, city: Paris, rating: 5, reviews: (27)
  tagline: Automatisation n8n | Agent IA
  skills: Agent IA|n8n|Automatisation IA|Automatisation n8n|Automatisation|Formation n8n
- **Rémi Carbonne** (`remicarbonne`) — https://www.malt.fr/profile/remicarbonne
  rate: 750 €/day, city: Marseille, rating: 5, reviews: (4), Disponibilité confirmée
  tagline: CTO IA | Systèmes agentiques & automatisations
  skills: Automatisation|Agent IA|CTO|Intégration API|Ingénierie logicielle|Business Process Automation
- **Sébastien Laurent** (`sebastienlaurentdev`) — https://www.malt.fr/profile/sebastienlaurentdev
  rate: 550 €/day, city: Le Mans, rating: 4.7, reviews: (3)
  tagline: Développeur IA SaaS, PoC & MVP
  skills: MVP|SAAS|Développeur SaaS|Développement MVP|Création MVP|MVP (Minimum Viable Product)
- **Mohamed Amine G.** (`mohamedaminegarci`) — https://www.malt.fr/profile/mohamedaminegarci
  rate: 540 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Développeur Mobile iOS & Android | Expert IA
  skills: Développement Mobile|Kotlin|Android|Application Mobile|intelligence artificielle|développeur android
- **Julien Aflalo** (`julienaflalo`) — https://www.malt.fr/profile/julienaflalo
  rate: 450 €/day, city: Marseille, rating: 5, reviews: (43), Supermalter
  tagline: Développeur WordPress WooCommerce SEO IA n8n
  skills: Wordpress|Elementor|WooCommerce|Automatisation n8n|SEO|Création site internet
- **Aymeric Astaing** (`aymericastaing`) — https://www.malt.fr/profile/aymericastaing
  rate: 610 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Ingénieur Fullstack Senior | Product & Expert IA
  skills: Node.js|React|Typescript|Product Engineering|PostgreSQL|Architecture Hexagonale
- **Rémy L.** (`remylenglet`) — https://www.malt.fr/profile/remylenglet
  rate: 500 €/day, city: Paris, Disponibilité confirmée
  tagline: Expert IA | Automatisation | n8n | Vibe coding
  skills: n8n|Automatisation IA|GEO|Vibe coding|Product Builder|Ingénieur IA
- **Maxime Marty-Dessus** (`maximemartydessus`) — https://www.malt.fr/profile/maximemartydessus
  rate: 585 €/day, city: Toulouse, rating: 5, reviews: (6)
  tagline: Expert Next.js & React.js | Tech Lead
  skills: Next.js|Vercel|RAG|Agents IA|React.js|JavaScript
- **Arnaud Morvan** (`arnaudmorvan`) — https://www.malt.fr/profile/arnaudmorvan
  rate: 650 €/day, city: Paris, rating: 5, reviews: (9), Supermalter, Disponibilité confirmée
  tagline: Product Builder | Lead Design System & IA
  skills: SAAS|Design System IA|IA Workflow|UI/UX Design|Lead Design System|design
- **Ghassen Khalil Ati** (`ghassenkhalilati`) — https://www.malt.fr/profile/ghassenkhalilati
  rate: 700 €/day, city: Paris, rating: 5, reviews: (1), Supermalter, Disponibilité confirmée
  tagline: Java | Angular | Full Stack | IA Générative | RAG
  skills: Java|Angular|IA générative|RAG|LLM|Amazon Web Services
- **Quentin Guillemin** (`quentinguillemin`) — https://www.malt.fr/profile/quentinguillemin
  rate: 850 €/day, city: Lille
  tagline: Consultant IA Senior | Agents IA, LLM, RAG, n8n
  skills: intelligence artificielle|Automatisation|LLM|Agent IA|Conseil|Product management
- **Kevin Aubrée** (`kevinaubree`) — https://www.malt.fr/profile/kevinaubree
  rate: 480 €/day, city: Paris, Disponibilité confirmée
  tagline: Lead Dev Backend · Symfony · Laravel · Next.js
  skills: Symfony|Laravel|Next.js|PHP|DevOps|Développement de services Backend
- **Michael Petit** (`michaelpetit`) — https://www.malt.fr/profile/michaelpetit
  rate: 590 €/day, city: Angers, rating: 5, reviews: (35), Disponibilité confirmée
  tagline: Développeur Fullstack Senior | Laravel & Angular
  skills: Laravel|Angular|Claude Code|Formation|Développement full-stack|API
- **Soizic Le Morvan** (`soiziclemorvan`) — https://www.malt.fr/profile/soiziclemorvan
  rate: 600 €/day, city: Biarritz
  tagline: Data Quality & CRM Automation Consultant, AI Agent
  skills: Salesforce|CRM|Power BI|Agent IA|Data Quality|Automatisation
- **Anisse Lebadi** (`anisselebadi`) — https://www.malt.fr/profile/anisselebadi
  rate: 500 €/day, city: Lille, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur Web Next.js | Agents IA, RAG & SaaS
  skills: Next.js|Agent IA|LLM|SAAS|React.js|Développeur Next.js
- **Louis Melliorat** (`louismelliorat`) — https://www.malt.fr/profile/louismelliorat
  rate: 750 €/day, city: Toulouse, rating: 5, reviews: (4), Supermalter
  tagline: Data Scientist | AI Engineer | Agent IA | RAG LLM
  skills: IA générative|Chatbot|Agent IA|LLM|RAG|FastAPI
- **Eric Sanchez** (`ericsanchez`) — https://www.malt.fr/profile/ericsanchez
  rate: 550 €/day, city: Aix-en-Provence, rating: 5, reviews: (7), Supermalter, Disponibilité confirmée
  tagline: Senior Fullstack Dev React/React Native/TS/Node/IA
  skills: JavaScript|React.js|React Native|Fullstack|Node.js|Typescript
- **Clément Cardonnel** (`clementcardonnel`) — https://www.malt.fr/profile/clementcardonnel
  rate: 600 €/day, city: Montpellier, rating: 5, reviews: (14), Disponibilité confirmée
  tagline: AI Engineer | Agents IA pour applications mobiles
  skills: Agents IA|intelligence artificielle|User Experience Design|Application Mobile|Flutter|iPhone
- **Christopher Delcourt** (`christopherdelcourt`) — https://www.malt.fr/profile/christopherdelcourt
  rate: 350 €/day, city: Paris, Disponibilité confirmée
  tagline: Expert en Automatisation IA & Workflow | N8n, Make
  skills: n8n|Make|Agent IA|Automatisation|Automatisation IA|Automatisation des tâches
- **Marie-Eve Bousquet** (`marieevebousquet`) — https://www.malt.fr/profile/marieevebousquet
  rate: 800 €/day, city: Bordeaux, rating: 4.9, reviews: (10), Supermalter, Disponibilité confirmée
  tagline: Expert Cloud Microsoft 365 | certifiée
  skills: Administration Microsoft 365 Business|Exchange Online|SharePoint Online|Windows 10/11|Teams|Migration On premise vers Cloud
- **Fathi Sehla** (`agentclaudemarketing`) — https://www.malt.fr/profile/agentclaudemarketing
  rate: 800 €/day, city: Nantes, rating: 4.7, reviews: (8)
  tagline: Formateur IA & Claude Code en entreprise
  skills: Agents IA|AI Automation|Claude Code|Formation professionnelle|Formation en entreprise|Growth B2B
- **José Marin** (`josemarin`) — https://www.malt.fr/profile/josemarin
  rate: 650 €/day, city: Lyon, Disponibilité confirmée
  tagline: Ingénieur IA Agentique & Ex-CPTO · Agents LLM, RAG
  skills: Typescript|intelligence artificielle|Agentic AI|Pyhton|AI Agent|JavaScript
- **Robin Lasserye** (`robinlasserye`) — https://www.malt.fr/profile/robinlasserye
  rate: 700 €/day, city: Lille, rating: 5, reviews: (44)
  tagline: CTO & Ingénieur IA | Agents IA, 3D, Full-stack
  skills: Automatisation IA|CTO|IA générative|Agent IA|Architecture logicielle|LLM
- **Mehdi Challakh** (`intelligencearticifielle`) — https://www.malt.fr/profile/intelligencearticifielle
  rate: 750 €/day, city: Paris, rating: 5, reviews: (7), Supermalter, Disponibilité confirmée
  tagline: Ingénieur IA Senior, Agent IA | LLM RAG OCR Vision
  skills: intelligence artificielle|LLM|RAG|Agent IA|Automatisation IA|OCR
- **Sacha Gotainer** (`sachagotainer`) — https://www.malt.fr/profile/sachagotainer
  rate: 750 €/day, city: Paris
  tagline: Consultant Formation et Transformation IA
  skills: IA générative|Consultant IA|Formation IA|Automatisation IA|Transformation digitale|Claude
- **Fabian Lainé** (`fabianlaine`) — https://www.malt.fr/profile/fabianlaine
  rate: 680 €/day, city: Marly-le-Roi, rating: 4.8, reviews: (22), Disponibilité confirmée
  tagline: Dev expert fullstack / Tech lead / architecte web
  skills: Architecture web|DevOps|Développement Front-End|Développement Back-End|Team Leadership|Angular Material
- **Clément Darnis** (`clementdarnis`) — https://www.malt.fr/profile/clementdarnis
  rate: 650 €/day, city: Paris, rating: 5, reviews: (2), Supermalter, Disponibilité confirmée
  tagline: Forward Deployed Engineer | Automatisation IA
  skills: Forward Deployed Engineer|Automatisation IA|Agent IA|IA générative|intelligence artificielle|FastAPI
- **Aghiles A.** (`aghiles`) — https://www.malt.fr/profile/aghiles
  rate: 850 €/day, city: Paris, rating: 5, reviews: (2), Supermalter, Disponibilité confirmée
  tagline: AI Engineer & Senior Software Engineer
  skills: Fullstack|Typescript|Tech Lead|AI Engineer|Langchain|RAG
- **Mo Alani** (`mohamedalani2`) — https://www.malt.fr/profile/mohamedalani2
  rate: 850 €/day, city: Paris, rating: 5, reviews: (2), Supermalter
  tagline: Agent IA | expert AI engineer | Automatisation
  skills: IA générative|Agent IA|RAG|LLM|AI Engineer|Data science
- **Milan Viricel** (`milanviricel1`) — https://www.malt.fr/profile/milanviricel1
  rate: 500 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur Python | Backend, APIs & scraping
  skills: Python|FastAPI|Développement Back-End|Web Scraping|API|Golang
- **Berdrigue B.** (`berdrigue`) — https://www.malt.fr/profile/berdrigue
  rate: 780 €/day, city: Paris, rating: 5, reviews: (6), Supermalter, Disponibilité confirmée
  tagline: Senior Fullstack & Forward Deployed AI Engineer
  skills: Symfony|API|Artificial Intelligence (AI)|React.js|Next.js|Docker
- **Martin Girard** (`martingirardfreelance`) — https://www.malt.fr/profile/martingirardfreelance
  rate: 400 €/day, city: Paris, rating: 5, reviews: (8), Disponibilité confirmée
  tagline: GTM Engineer | Automatisation IA N8N | Lead Gen
  skills: n8n|Automatisation IA|Agent IA|prospection|Make|Automatisation n8n
- **Arnaud Valensi** (`arnaudioio`) — https://www.malt.fr/profile/arnaudioio
  rate: 780 €/day, city: Paris, rating: 5, reviews: (3), Disponibilité confirmée
  tagline: AI Engineer & Architecte Logiciel | Agents, LLMOps
  skills: Agent IA|IA générative|RAG|LLM|Python|LLMOps
- **Gianluca Ricciardelli** (`gianlucaricciardelli`) — https://www.malt.fr/profile/gianlucaricciardelli
  rate: 690 €/day, city: Paris, rating: 4.8, reviews: (9), Disponibilité confirmée
  tagline: IA Engineer Senior, agent, MCP
  skills: Cloud computing|AWS|Lead technique|Artificial Intelligence (AI)|AI Agents|Cloud Engineer
- **Mohamed M'Rabet** (`mohamedmrabet2`) — https://www.malt.fr/profile/mohamedmrabet2
  rate: 650 €/day, city: Paris, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Développeur Full-Stack | AI Engineer | Typescript
  skills: Typescript|React.js|Node.js|Python|PostgreSQL|artificial intelligence
- **Pujols Nicolas** (`pujolsnicolas`) — https://www.malt.fr/profile/pujolsnicolas
  rate: 750 €/day, city: Paris 02 Bourse
  tagline: Consultant IA senior | Agents, LLM, RAG
  skills: Agent IA|Automatisation IA|RAG|LLMs|Intelligence Artificielle Générative|Agents IA
- **Bruno D.** (`brunoderesende`) — https://www.malt.fr/profile/brunoderesende
  rate: 380 €/day, city: Bayonne, Disponibilité confirmée
  tagline: Power BI | Excel | Consultant Data
  skills: PowerBI|Analyse de données|Data Storytelling|Data Engineer|Data science|Data analysis
- **Christian Hasbani** (`christianhasbani`) — https://www.malt.fr/profile/christianhasbani
  rate: 380 €/day, city: Dijon
  tagline: Développeur Full-Stack – Intégration SAP BTP
  skills: SAP BTP|Intégration ERP|React.js|API REST|Typescript
- **Eva Kasal** (`evakasal`) — https://www.malt.fr/profile/evakasal
  rate: 550 €/day, city: Paris
  tagline: Consultante Adoption IA & Transformation digitale
  skills: Formation|User Interface Design|intelligence artificielle|Conduite du changement|product owner|User Experience Design
- **Eleonora Alakhverdova** (`eleonoraalakhverdova`) — https://www.malt.fr/profile/eleonoraalakhverdova
  rate: 750 €/day, city: Paris
  tagline: Consultante IA | Qualité LLM | Solutions Engineer
  skills: Architecture SI|IA générative|Agent IA|RAG|Transformation digitale|Qualité logicielle
- **Rémy Cariou** (`remycariou`) — https://www.malt.fr/profile/remycariou
  rate: 750 €/day, city: Orange
  tagline: Développeur AI-Augmented · Python/Django + Claude
  skills: Django|Gestion de projet|SQL|Python|Claude Code|PL/SQL
- **Pierre Nadal** (`pierrenadal1`) — https://www.malt.fr/profile/pierrenadal1
  rate: 500 €/day, city: Lyon
  tagline: ML / Computer Vision Engineer · 3D & GenAI
  skills: Machine learning|Computer Vision|Deep Learning|LLM|Python
- **Corentin Corcelette** (`corentincorcelette`) — https://www.malt.fr/profile/corentincorcelette
  rate: 700 €/day, city: Lyon, Disponibilité confirmée
  tagline: Expert Power BI | Fabric | Azure | IA | DAX | ETL
  skills: Microsoft Power BI|Microsoft Fabric|SQL|DAX|Power Query|Azure Data Factory
- **Clément Foltran** (`clementfoltran`) — https://www.malt.fr/profile/clementfoltran
  rate: 710 €/day, city: Paris
  tagline: J'ai envoyé une app Flutter autour de la Lune
  skills: Flutter|Node.js|Supabase|PostgreSQL|intelligence artificielle|Kubernetes
- **Julien Amar** (`julienamar`) — https://www.malt.fr/profile/julienamar
  rate: 800 €/day, city: Paris
  tagline: Directeur de Projets / Responsable Produits
  skills: Gestion de projet|Lancement de produit|Stratégie produit|Direction de programme|Agile Project Management|AWS
- **Nathan Sikati** (`nathansikati`) — https://www.malt.fr/profile/nathansikati
  rate: 550 €/day, city: Paris
  tagline: AI Engineer | Agents IA | RAG | LLM | Sécurité IA
  skills: Python|LangChain / LangGraph|RAG & Agents IA|LLM & IA Générative|FastAPI|Développement de services Backend
- **Max Desplanches** (`maxdesplanches1`) — https://www.malt.fr/profile/maxdesplanches1
  rate: 600 €/day, city: Montreuil, Disponibilité confirmée
  tagline: Lead / Développeur back-end NodeJS TypeScript
  skills: Node.js|Typescript|NestJS|Express|MongoDB|Unity
- **Afed B.** (`hb2`) — https://www.malt.fr/profile/hb2
  rate: 350 €/day, city: Bezons
  tagline: Développeur Fullstack SaaS & IA | Next.Js · React
  skills: Next.js|Typescript|React.js|SAAS|intelligence artificielle|HTML5
- **Louis L.** (`louisloyer`) — https://www.malt.fr/profile/louisloyer
  rate: 700 €/day, city: Paris
  tagline: AI ENGINEER
  skills: Python|LLM & Agents IA|IA générative|Acculturation IA|Data science
- **Mehdi D.** (`mehdiderradji`) — https://www.malt.fr/profile/mehdiderradji
  rate: 290 €/day, city: Le Havre
  tagline: Stack IA pour Solo Founder/Sales Team & Lead Gen
  skills: Automatisation IA|Automatisation des processus métiers|Automatisation Marketing|AI Agents|Prompt engineering|Claude Code
- **Franck Farcy** (`franckfarcy`) — https://www.malt.fr/profile/franckfarcy
  rate: 650 €/day, city: Aix-en-Provence
  tagline: Agents AI - Forward Deployed Engineer
  skills: intelligence artificielle|Agent IA|Automatisation|Python|Application Mobile
- **Youssef El Mkhantar** (`youssefelmkhantar`) — https://www.malt.fr/profile/youssefelmkhantar
  rate: 575 €/day, city: Paris
  tagline: Développeur FullStack Typescript | AWS | LangChain
  skills: Typescript|React.js|Node.js|Amazon Web Services|Agents IA|JavaScript
- **Pedro De Rycker** (`pedroderycker`) — https://www.malt.fr/profile/pedroderycker
  rate: 700 €/day, city: Lyon, Supermalter
  tagline: DevOps, Développeur .NET/NextJS
  skills: Kubernetes|ASP.NET Core|Next.js|Model Context Protocol|Management CI/CD|.NET
- **Alexandre Martel** (`alexandremartel2`) — https://www.malt.fr/profile/alexandremartel2
  rate: 780 €/day, city: Paris
  tagline: Open Source AI Architect & LLM Infrastructure
  skills: Python|GPU|AI Engineer|Data Scientist LLM|MLOps
- **Valentin Dujardin** (`valentindujardin1`) — https://www.malt.fr/profile/valentindujardin1
  rate: 600 €/day, city: Puteaux
  tagline: Administrateur JIRA Atlassian, Service Now
  skills: Définition et suivi des indicateurs (KPI)|IA générative|Service Now|Atlassian JIRA|Gestion administrative|Coaching d'équipe Agile
- **Benjamin C.** (`benjaminchaix2`) — https://www.malt.fr/profile/benjaminchaix2
  rate: 480 €/day, city: Marseille
  tagline: Consultant GEO & Agents IA — contenu visible dans
  skills: Automatisation IA|Agents IA (LangGraph, CrewAI)|Prompt engineering|Intégration API|n8n
- **Tom Rouchy** (`tomrouchy`) — https://www.malt.fr/profile/tomrouchy
  rate: 700 €/day, city: Rennes, Disponibilité confirmée
  tagline: AI & Growth Engineer - Ecommerce/Saas
  skills: intelligence artificielle|Growth hacking|Start-up|Automatisation|Agentic AI|Growth Strategy
- **Corentin F.** (`hackeur`) — https://www.malt.fr/profile/hackeur
  rate: 867 €/day, city: Redon
  tagline: Expert CyberSécurité
  skills: Cybersécurité|Cyber Threat Intelligence|Technical Analysis|Analyse de données|Elasticsearch|SQL
- **Khalifa T.** (`khalifatambadou`) — https://www.malt.fr/profile/khalifatambadou
  rate: 750 €/day, city: Paris
  tagline: AI Engineer LLM & RAG | Claude Code, NestJS, Next.
  skills: NestJs|Next.js|Typescript|Angular|Claude Code|Développement de services Backend
- **Julien Vander Woerd** (`julienvanderwoerd`) — https://www.malt.fr/profile/julienvanderwoerd
  rate: 500 €/day, city: Plumelec, Disponibilité confirmée
  tagline: Product Designer - Figma Expert - UX/UI Designer
  skills: Figma|Product design|User Research|Design System|Claude Code|User Experience (UX)
- **Renaud Potin** (`renaudpotin1`) — https://www.malt.fr/profile/renaudpotin1
  rate: 550 €/day, city: Metz
  tagline: Développeur Unity Mobile Senior
  skills: Unity 3D|Unity|C#|Développement Mobile|iOS
- **Dhan K.** (`duhankoyuncu`) — https://www.malt.fr/profile/duhankoyuncu
  rate: 750 €/day, city: Paris
  tagline: Expert IA en production | Co-fondateur SaaS
  skills: Machine learning|Customer Journey|Generative AI|Generative Design|Claude Code|Revit Architecture
- **Pierre L.** (`pierreluginbuhl`) — https://www.malt.fr/profile/pierreluginbuhl
  rate: 833 €/day, city: Paris
  tagline: Lead Data Architect (Lakehouse/DWH), AI LLM Expert
  skills: Amazon Web Services|SQL|DBT|LLM & Agents IA|Snowflake
- **Maxime M** (`massimomagnifico`) — https://www.malt.fr/profile/massimomagnifico
  rate: 700 €/day, city: Lille
  tagline: COO / CPO / Lead Generation B2B Outbound IA
  skills: Growth hacking|Outbound Marketing|Lead generation|intelligence artificielle|CPO|Opérations
- **Christopher B.** (`christopherbolard`) — https://www.malt.fr/profile/christopherbolard
  rate: 500 €/day, city: Paris
  tagline: AI Engineer & Fullstack Senior · Next.js + LLM
  skills: NestJs|Next.js|Typescript|Node.js|React.js|PHP
- **Ilez M.** (`ilezmankiev`) — https://www.malt.fr/profile/ilezmankiev
  rate: 450 €/day, city: Lille
  tagline: Développeur Front-End — Svelte / React / Angular
  skills: Automatisation IA|Typescript|Svelte|React.js|Angular
- **Aimen Zerroug** (`aimenzerroug`) — https://www.malt.fr/profile/aimenzerroug
  rate: 570 €/day, city: Lyon, Disponibilité confirmée
  tagline: Consultant IA senior — LLM, RAG, agents IA
  skills: CTO|intelligence artificielle|Architecture logicielle|Développement full-stack|Leadership technique
- **Gauthier N.** (`gauthiernadaud1`) — https://www.malt.fr/profile/gauthiernadaud1
  rate: 1 000 €/day, city: Paris
  tagline: Coach Produit & Transformation IA xFounder @Smiirl
  skills: Product Strategy|Start-up|Business model|Intrapreneuriat|Claude Code
- **Illshaad B.** (`illshaadbudureea`) — https://www.malt.fr/profile/illshaadbudureea
  rate: 500 €/day, city: Paris
  tagline: AI Product Builder
  skills: Expert Xano|Intégration d'une API externe|Claude Code|JavaScript|Airtable|Weweb
- **Florian Chambolle** (`florianchambolle`) — https://www.malt.fr/profile/florianchambolle
  rate: 700 €/day, city: Rouen
  tagline: Product Manager IA | Product Owner | IA générative
  skills: product owner|IA générative|AI Product Management|Product management|Automatisation IA|Claude
- **Matys B.** (`matysbeuriot`) — https://www.malt.fr/profile/matysbeuriot
  rate: 600 €/day, city: Paris
  tagline: Growth Engineer | CRO · Tracking · Automatisation
  skills: n8n|Python|intelligence artificielle|Agent IA|AI Automation|Shopify
- **Olivier Petit** (`olivierpetit10`) — https://www.malt.fr/profile/olivierpetit10
  rate: 450 €/day, city: Lyon
  tagline: Senior Développeur Backend
  skills: PHP Symfony|PostgreSQL|RabbitMQ|Docker|API Platform|Automatisation des tests
- **Arthur C.** (`arthurcollenot`) — https://www.malt.fr/profile/arthurcollenot
  rate: 600 €/day, city: Paris
  tagline: CTO · Structuration tech · Architecture SI · 18ans
  skills: Technical project management|Intégration SI|Coordination transverse|Drupal / PHP|Solutions Architect|CTO, Direction technique, Architecture SI
- **Jad Douillet** (`jaddouillet`) — https://www.malt.fr/profile/jaddouillet
  rate: 250 €/day, city: Paris
  tagline: AI Automation Engineer | AI Agents | Claude Code
  skills: ai development|Chatbot Development|Workflow automation|Prompt engineering|AI Content Writing|Traitement automatique des langues (NLP)
- **Hassan K.** (`hassankarim`) — https://www.malt.fr/profile/hassankarim
  rate: 127 €/day, city: Paris, Disponibilité confirmée
  tagline: AI Expert | OpenClaw | GoHighLevel | N8N |Temporal
  skills: Temporal|Automatisation n8n|API|Automatisation|UiPath|JavaScript
- **Jean-Pascal Coutris** (`jeanpascalcoutris`) — https://www.malt.fr/profile/jeanpascalcoutris
  rate: 650 €/day, city: Montpellier
  tagline: Senior iOS Developer | Swift | SwiftUI | UIKit
  skills: Swift|SwiftUI|Clean Architecture|Architecture logicielle|Agentic AI|Tests et assurance qualité
- **Paul Ener A.** (`paulandria`) — https://www.malt.fr/profile/paulandria
  rate: 500 €/day, city: Saint-Julien-en-Genevois, Disponibilité confirmée
  tagline: Ruby on Rails | Laravel | WordPress | WooCommerce
  skills: Ruby on Rails|Laravel|Vue.js|PostgreSQL|Wordpress|Nuxt.js
- **Maxime P.** (`maximephilippe`) — https://www.malt.fr/profile/maximephilippe
  rate: 650 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Consultant Sénior IA & Auto — n8n, Agents IA, RAG
  skills: n8n|RAG|Low-code|Agent IA|Automatisation IA|Développement Mobile
- **Wilfried De Renty** (`wilfriedderenty`) — https://www.malt.fr/profile/wilfriedderenty
  rate: 600 €/day, city: Paris 1er Arrondissement
  tagline: Ingénieur / Architecte IA pour Lead Gen & Ops
  skills: Prospection LinkedIn|Lead generation B2B|Business development|intelligence artificielle|Content marketing|Inbound marketing
- **Anas Rabhi** (`anasrabhi1`) — https://www.malt.fr/profile/anasrabhi1
  rate: 650 €/day, city: Toulouse
  tagline: Data Scientist - IA Générative | LLM, RAG, Agents
  skills: IA générative|RAG|Agent IA|Chatbot IA|LLM Fine-tuning|Data science
- **Yohan F.** (`yohanfleury`) — https://www.malt.fr/profile/yohanfleury
  rate: 500 €/day, city: Paris
  tagline: Développeur React Native (Expo) - Claude Code
  skills: React Native|Typescript|Expo|React.js|Claude Code|redux
- **Defraire Flavien** (`defraireflavien`) — https://www.malt.fr/profile/defraireflavien
  rate: 500 €/day, city: Laval
  tagline: Consultant Intégration IA & Automatisation
  skills: intelligence artificielle|Automatisation IA|Agent IA|Prompt engineering|Intégration API|Marketing
- **Naji Najari** (`najinajari`) — https://www.malt.fr/profile/najinajari
  rate: 700 €/day, city: Paris
  tagline: Senior AI Engineer
  skills: Langchain|Google ADK|LangFuse|Google cloud|Retrieval-Augmented Generation (RAG)
- **Arthur Valette** (`arthurvalette`) — https://www.malt.fr/profile/arthurvalette
  rate: 700 €/day, city: Paris
  tagline: AI Product Designer / Lead UX / IA & SaaS B2B
  skills: UI/UX Design|intelligence artificielle|Lead product designer|AI Automation|User Testing|Prototype
- **Cyril Cottaz Bessette** (`cyrilbessette`) — https://www.malt.fr/profile/cyrilbessette
  rate: 680 €/day, city: Lyon
  tagline: Chef de Projet & Product Manager | IA, RAG
  skills: Gestion de projet|Product management|Management d'équipe|intelligence artificielle|LLM|Gestion de projet IT
- **Vincent Draghi** (`vincentdraghi`) — https://www.malt.fr/profile/vincentdraghi
  rate: 720 €/day, city: Paris
  tagline: Cybersécurité GRC | Risques IA agentique,ISO 42001
  skills: AI Agent|Cybersecurity|Cloud architect|GRC|Risk Management|Cybersécurité
- **Bertrand Radenne** (`bradenne`) — https://www.malt.fr/profile/bradenne
  rate: 600 €/day, city: Lille, Disponibilité confirmée
  tagline: Développeur Web Fullstack Senior | Lead Tech | CTO
  skills: Développeur Fullstack|Inteligence Artificielle|Node.js|React.js|Vue.js|TypeScript
- **Aymen Elkachai** (`aymenelkachai`) — https://www.malt.fr/profile/aymenelkachai
  rate: 600 €/day, city: Paris
  tagline: Software Developer / AI Engineer
  skills: Python|Typescript|Angular|React.js|Node.js
- **Suleiman Mulla** (`suleimanmulla`) — https://www.malt.fr/profile/suleimanmulla
  rate: 650 €/day, city: Paris, Disponibilité confirmée
  tagline: Consultant Customer Success & IA, Chef de projet
  skills: Customer Success Management|Structuration de process|intelligence artificielle|Déploiement SaaS|Agent IA|stratégie client
- **Navinspire Ia** (`navinspireia`) — https://www.malt.fr/profile/navinspireia
  rate: 500 €/day, city: Paris
  tagline: AI Agents, Automation & Consulting
  skills: intelligence artificielle|IA générative|Automatisation|Agent IA|Transformation digitale
- **Kevin Bhurtun** (`kevinbhurtun`) — https://www.malt.fr/profile/kevinbhurtun
  rate: 800 €/day, city: Paris
  tagline: Analytics Engineer | dbt, AI & Semantic Layer
  skills: DBT|Modélisation des données|Agent IA|Data Engineer|Snowflake|Intégration de données (ETL, ELT et entreposage de données)
- **Weijie Tao** (`zitao`) — https://www.malt.fr/profile/zitao
  rate: 500 €/day, city: Paris
  tagline: Full stack, Application Architect
  skills: JavaScript|React.js|Node.js|Python|Fullstack|SQL
- **Sami Heddid** (`samiheddid`) — https://www.malt.fr/profile/samiheddid
  rate: 650 €/day, city: Paris
  tagline: Tech Lead Power BI — Gouvernance Audit & Formation
  skills: Microsoft Power BI|Gouvernance|Big Query|SQL|Microsoft Fabric
- **Franck Parienti** (`franckparienti`) — https://www.malt.fr/profile/franckparienti
  rate: 1 500 €/day, city: Paris
  tagline: Chief AI Officer
  skills: Management d'équipe|Business development|CMO|Stratégie d'entreprise|intelligence artificielle
- **Vincent Duguet** (`vincentduguet`) — https://www.malt.fr/profile/vincentduguet
  rate: 400 €/day, city: Tours
  tagline: Fullstack Developer & IA Engineer | Java · Angular
  skills: Angular|LLM|Agent IA|Java|IA générative|React.js
- **Antoine S.** (`antoinesimon2`) — https://www.malt.fr/profile/antoinesimon2
  rate: 500 €/day, city: Paris
  tagline: Automatisation IA
  skills: Automatisation IA|E-commerce|CRM|n8n|Make|Consultant SEO
- **Carl Haddad** (`carlhaddad`) — https://www.malt.fr/profile/carlhaddad
  rate: 450 €/day, city: Paris
  tagline: Automatisation IA - Agent IA | n8n | Claude Code
  skills: n8n|Claude Code|Agent IA|Analyse des besoins|RAG
- **Rayan Selmi** (`rayanselmi`) — https://www.malt.fr/profile/rayanselmi
  rate: 560 €/day, city: Paris
  tagline: AI Engineer & Fullstack : Agents IA, n8n, Next.js
  skills: React Native|Expo|Next.js|Typescript|Agent IA|Node.js
- **Khalid Hafid-Medheb** (`khalidhafidmedheb`) — https://www.malt.fr/profile/khalidhafidmedheb
  rate: 550 €/day, city: Paris
  tagline: QA Automatisation Cypress & IA | Healthtech/LIMS
  skills: Cypress|Langchain|Automatisation des tests|Agents IA|DevOps|Git
- **Youssef Askri** (`youssefaskri`) — https://www.malt.fr/profile/youssefaskri
  rate: 900 €/day, city: Paris
  tagline: AI Platform Architect — GenAI & Agentic Systems
  skills: Amazon Web Services (AWS)|MLOps|Generative AI|Langchain|Vertex AI|RAG
- **Julien Sacré** (`juliensacre`) — https://www.malt.fr/profile/juliensacre
  rate: 650 €/day, city: Paris
  tagline: Développeur Android
  skills: Android|Jetpack Compose|autonomie|Kotlin|Firebase
- **Samuel K.** (`samuelkhemsi`) — https://www.malt.fr/profile/samuelkhemsi
  rate: 1 100 €/day, city: Paris 13e Arrondissement
  tagline: CTO Fractional FullStack | Claude React Node
  skills: CTO|LLM|React.js|Node.js|PostgreSQL|Symfony
- **Yassine Hachime** (`yassinehachime`) — https://www.malt.fr/profile/yassinehachime
  rate: 750 €/day, city: Paris
  tagline: Expert SharePoint, Microsoft 365, Power Platform
  skills: Power Platform|Microsoft Sharepoint|Migration de données|SharePoint Online|Architecture|Office 365
- **Matthis Blondin** (`matthisblondin1`) — https://www.malt.fr/profile/matthisblondin1
  rate: 600 €/day, city: Paris
  tagline: Product Owner Data | IA
  skills: Gestion de produit|intelligence artificielle|LLM|Méthode agile|Scrum
- **Benjamin Haddad** (`benjaminhaddad`) — https://www.malt.fr/profile/benjaminhaddad
  rate: 520 €/day, city: Vincennes
  tagline: Formateur, Développeur IA, React, Next
  skills: React.js|Typescript|redux|SASS|Next.js|React Hook Form
- **Salim Omrani** (`salimomrani`) — https://www.malt.fr/profile/salimomrani
  rate: 550 €/day, city: Saint-Cloud
  tagline: Developer Fullstack | Expert Java, Angular & IA
  skills: Angular|Spring boot|Spring AI|Claude Code|RAG|AngularJS
- **Michael Pambo Ognana** (`mikamboo`) — https://www.malt.fr/profile/mikamboo
  rate: 700 €/day, city: Lyon
  tagline: Ingénieur DevOps & Cloud
  skills: AWS|Kubernetes|DevOps|intelligence artificielle|Terraform|Google cloud
- **Raouf H.** (`raoufhaouili`) — https://www.malt.fr/profile/raoufhaouili
  rate: 550 €/day, city: Paris
  tagline: Développeur Senior .NET / C#, Architecture
  skills: ASP.NET Core|Architecture logicielle|CQRS / MediatR|Angular/React|PostgreSQL|ASP.NET MVC
- **Paul Annes** (`paulannes`) — https://www.malt.fr/profile/paulannes
  rate: 150 €/day, city: Lyon, Disponibilité confirmée
  tagline: Architecte IA | Agents IA · Claude · n8n · Python
  skills: intelligence artificielle|Agent IA|n8n|Automatisation|Python|Intégration d'une API externe
- **Oussama A.** (`oussamaaouir`) — https://www.malt.fr/profile/oussamaaouir
  rate: 690 €/day, city: Paris
  tagline: Data Analyst/BI | Microsoft Certified PowerBI
  skills: SQL|Python|Microsoft Power BI|Data visualisation|Microsoft Power Query|Pandas
- **Riadh S.** (`riadhsebri`) — https://www.malt.fr/profile/riadhsebri
  rate: 900 €/day, city: Paris
  tagline: SECURITY AND IDENTITY ARCHITECT
  skills: Active Directory|Microsoft Azure|Powershell|Securité informatique|Cybersécurité|Méthode agile
- **Youcef Zeghiche** (`youcefzeghiche`) — https://www.malt.fr/profile/youcefzeghiche
  rate: 550 €/day, city: Paris
  tagline: Lead data analyst
  skills: Google Cloud Platform (GCP)|Tableau software|Big Query|Dataform|DBT|Tableau Prep Builder
- **Félix Bayart** (`felixbayart`) — https://www.malt.fr/profile/felixbayart
  rate: 800 €/day, city: Paris
  tagline: Fractional CTO - Développeur Full Stack - IA & LLM
  skills: CTO|Fullstack|intelligence artificielle|Claude Code|Node.js|React.js
- **Valentin Migliaccio** (`valentinmigliaccio`) — https://www.malt.fr/profile/valentinmigliaccio
  rate: 400 €/day, city: Nancy
  tagline: Développeur Full Stack & 3D Temps Réel
  skills: Fullstack|Unreal Engine 5|Vue.js|JavaScript|Laravel|Modélisation 3D
- **Bilel Essafi** (`bilelessafi`) — https://www.malt.fr/profile/bilelessafi
  rate: 700 €/day, city: Paris
  tagline: Product Owner IA Generative et Agentique
  skills: IA générative|product owner|intelligence artificielle|Product management|Agent IA|Gestion de projet
- **Gary Bissol** (`garybissol`) — https://www.malt.fr/profile/garybissol
  rate: 500 €/day, city: Paris
  tagline: Agentic AI & Growth Systems Engineer / Creative AI
  skills: SEA|Google Analytics|LinkedIn Ads|Webmastering|Search Engine Optimization (SEO)|Adobe Premiere
- **Maxime Gervilla** (`maximegervilla`) — https://www.malt.fr/profile/maximegervilla
  rate: 300 €/day, city: Rouen, Disponibilité confirmée
  tagline: Agents IA | Automatisation intelligente | Processus
  skills: Agent IA|Automatisation IA|Automatisation des processus métiers|Agents Autonomes|Automatisation|Agents IA
- **Clément T.** (`clementthiriet`) — https://www.malt.fr/profile/clementthiriet
  rate: 450 €/day, city: Paris
  tagline: Architecte Agents IA & Automatisation
  skills: Agents IA|IA générative|Automatisation|LLM|RAG|Développement de services Backend
- **Balasuryha Lavakumar** (`balasuryhalavakumar`) — https://www.malt.fr/profile/balasuryhalavakumar
  rate: 400 €/day, city: Paris
  tagline: Ingénieur IA/Logicial
  skills: Python|Java|intelligence artificielle|SQL|Data analysis|artificial intelligence
- **John Guignard** (`johnguignard`) — https://www.malt.fr/profile/johnguignard
  rate: 944 €/day, city: Paris
  tagline: Architecte d'Entreprise & Solutions
  skills: Architecture SI|Gestion de crise|Leadership|Conduite du changement|Fusions-acquisitions
- **Aymeric Mercier** (`aymericmercier`) — https://www.malt.fr/profile/aymericmercier
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: RevOps & HubSpot CRM | Workflows Automation & IA
  skills: RevOps|HubSpot CRM|Workflow automation|Agent IA|Automatisation IA|HubSpot Automation
- **Corentin Billo** (`corentinbillo`) — https://www.malt.fr/profile/corentinbillo
  rate: 500 €/day, city: Paris
  tagline: Software Engineer – Financial Services
  skills: Claude Code|JAVA/JEE|Python|COBOL|Gestion de projet
- **Soulemane Sidibe** (`soulemanesidibe`) — https://www.malt.fr/profile/soulemanesidibe
  rate: 450 €/day, city: Paris
  tagline: Consultant IA appliquée & Automatisation
  skills: Claude Code|Automatisation IA|React Native|Supabase|Gemini|HTML5
- **Baptiste R.** (`baptisterobichon`) — https://www.malt.fr/profile/baptisterobichon
  rate: 520 €/day, city: Lyon
  tagline: Développeur backend
  skills: Laravel|PHP|API|Git|UNIX|Node.js
- **Rimani Bilel** (`rimanibilel`) — https://www.malt.fr/profile/rimanibilel
  rate: 720 €/day, city: Paris
  tagline: Développeur Python, IA Dataiku, LLM, GCP
  skills: Python|Dataiku|Google cloud|Jenkins|LLM
- **Néthanëel B.** (`nethaneelbaptiste`) — https://www.malt.fr/profile/nethaneelbaptiste
  rate: 440 €/day, city: Paris 9e Arrondissement, rating: 4.6, reviews: (11)
  tagline: Ingénieur CRM & Marketing Automation
  skills: Email marketing|CRM|Brevo|marketing automation|Gestion de projet web|Rédaction
- **Loïc Payol** (`loicpayol`) — https://www.malt.fr/profile/loicpayol
  rate: 900 €/day, city: Paris
  tagline: Ingénieur IA & Architecte Backend
  skills: Architecture distribuée|B2B SaaS|Agent IA|Stratégie SI|Conseil|Node.js
- **Adrien Baud** (`adrienbaud2`) — https://www.malt.fr/profile/adrienbaud2
  rate: 499 €/day, city: La Rochelle
  tagline: Expert Automatisation IA | Notion, n8n, Claude
  skills: Automatisation|Agent IA|Notion|n8n|Next.js
- **Sébastien Vérité** (`sebastienverite`) — https://www.malt.fr/profile/sebastienverite
  rate: 700 €/day, city: Sérignan
  tagline: Senior PHP Symfony Developer | SaaS Builder
  skills: Développement Back-End|REST APIs|Automatisation|Docker|intelligence artificielle|PHP
- **Hadi Askari** (`hadiaskari`) — https://www.malt.fr/profile/hadiaskari
  rate: 560 €/day, city: Paris
  tagline: Senior ML Engineer | Production RAG & GenAI System
  skills: Python|LangChain|LangGraph|MLOps|Prompt engineering|LLM
- **Ayoub Mbarek** (`ayoubmbarek`) — https://www.malt.fr/profile/ayoubmbarek
  rate: 700 €/day, city: Paris
  tagline: Tech Lead Python · DevOps & Cloud
  skills: Python|Kubernetes|Microsoft Azure|FastAPI|DevOps|API REST
- **Théo Geniesse** (`theogeniesse`) — https://www.malt.fr/profile/theogeniesse
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: Applications IA & Automatisation sur mesure | B2B
  skills: n8n|Agent IA|Automatisation des processus métiers|Make|Outbound Marketing|Business development
- **Nabil B.** (`nabilbmk`) — https://www.malt.fr/profile/nabilbmk
  rate: 600 €/day, city: Lyon
  tagline: Consultant IA | Systèmes d'agents & Automatisation
  skills: Agent IA|Automatisation IA|Automatisation n8n|Consultant IA|intelligence artificielle|Python
- **Sven Juge** (`svenjuge`) — https://www.malt.fr/profile/svenjuge
  rate: 500 €/day, city: Paris
  tagline: AI Engineer – NLP & LLM Pipelines
  skills: LLM|NLP|Python|API|Langchain|Machine learning
- **Ewan Kerboas** (`ewankerboas`) — https://www.malt.fr/profile/ewankerboas
  rate: 500 €/day, city: Paris
  tagline: Développeur React & Next.js | SaaS · IA
  skills: Next.js|React.js|Développement d'application SaaS|intelligence artificielle|Développement full-stack|Optimisation SEO
- **Ayoub A.** (`ayoubabouabdallah`) — https://www.malt.fr/profile/ayoubabouabdallah
  rate: 622 €/day, city: Paris, Supermalter
  tagline: Lead React Java / Cloud Native Engineer / GenAi
  skills: Kubernetes|intelligence artificielle|React.js|DevOps|Java|JavaScript
- **Maxime K.** (`maximekrier`) — https://www.malt.fr/profile/maximekrier
  rate: 850 €/day, city: Millau, Disponibilité confirmée
  tagline: Consultant expert en systèmes agentiques
  skills: intelligence artificielle|Agent IA|Agentic AI|Conseil|Intégration continue|GitOps
- **Abdelhadi Jbilou** (`abdelhadijbilou`) — https://www.malt.fr/profile/abdelhadijbilou
  rate: 750 €/day, city: Paris, Supermalter
  tagline: Senior Cloud & DevOps Consultant | Expert Azure
  skills: Kubernetes|Docker|Git|DevOps|Terraform|Elasticsearch
- **Taamma Kemil** (`taammakemil`) — https://www.malt.fr/profile/taammakemil
  rate: 550 €/day, city: Paris
  tagline: Expert IA, agents et automatisations (Claude Code)
  skills: Claude Code|Claude Cowork|Claude|Agent IA|MVP|Documentation pour les investisseurs
- **Charles Stimec** (`charlesstimec`) — https://www.malt.fr/profile/charlesstimec
  rate: 600 €/day, city: Porto-Vecchio
  tagline: Expert Réseau, Sécurité & Automatisation IA
  skills: Sécurité réseau|Fortinet|Automatisation|intelligence artificielle|n8n|Veeam
- **Léo Recouvreux** (`leorecouvreux`) — https://www.malt.fr/profile/leorecouvreux
  rate: 520 €/day, city: Nancy
  tagline: Back-end Developer | Hubspot API Expert | n8n
  skills: Typescript|n8n|HubSpot API|Docker|Node.js|Intégration d'une API externe
- **Nad Bennai** (`nadirbennai`) — https://www.malt.fr/profile/nadirbennai
  rate: 550 €/day, city: Paris
  tagline: Développeur Fullstack Senior Laravel - Agents IA
  skills: intelligence artificielle|Agent IA|Laravel|PHP|Prompt engineering|JavaScript
- **Nicolas Binaux** (`nicolasbinaux`) — https://www.malt.fr/profile/nicolasbinaux
  rate: 700 €/day, city: Paris
  tagline: Data & IA Consultant | Finance · Assurance · RGPD
  skills: Automatisation IA|Automatisation Make|Data Product Management|RGPD|Data gouvernance|Conduite du changement
- **Ju N.** (`juni`) — https://www.malt.fr/profile/juni
  rate: 700 €/day, city: Paris
  tagline: Lead Dev Full-Stack · Ex-CTO · TypeScript, React
  skills: React.js|Next.js|Typescript|PostgreSQL|Node.js|redux
- **Vincent Juhel** (`vincentjuhel`) — https://www.malt.fr/profile/vincentjuhel
  rate: 870 €/day, city: Paris, Supermalter
  tagline: Tech Lead AI Engineer | LLM RAG LangChain Python
  skills: Python|Node.js|RAG|Agentic AI|Langchain|Vue.js
- **Jeremy Marchandeau** (`jeremymarchandeau`) — https://www.malt.fr/profile/jeremymarchandeau
  rate: 490 €/day, city: Nice
  tagline: Analytics Engineer • Web Dev • Automatisation IA
  skills: DBT|SQL|Python|Wordpress|Automatisation IA|CSS3
- **François Kerjean** (`francoiskerjean`) — https://www.malt.fr/profile/francoiskerjean
  rate: 530 €/day, city: Brest
  tagline: AI Engineer & AEO | Claude Code
  skills: AEO|GEO|LLM|SEO|Schema.org|Model Context Protocol
- **Ethan B.** (`ethanbenam`) — https://www.malt.fr/profile/ethanbenam
  rate: 500 €/day, city: Paris
  tagline: Consultant IA | Conseil, automatisation & site web
  skills: Création de site web|Référencement SEO/GEO|Formation IA|Consultant IA|Automatisation IA|n8n
- **Oussama B.** (`oussamaboudhri`) — https://www.malt.fr/profile/oussamaboudhri
  rate: 680 €/day, city: Paris
  tagline: Lead Dev Fullstack Senior
  skills: Python|Java|Node.js|Amazon Web Services|Kubernetes|Angular
- **Luc Semon** (`lucsemon`) — https://www.malt.fr/profile/lucsemon
  rate: 400 €/day, city: Lyon 3e Arrondissement
  tagline: Expert Workflows IA | Orchestration | Agent IA
  skills: LLM|Agent IA|Intégrité et gouvernance des données|Transformation digitale|Workflow IA|Fullstack
- **Maïmouna S.** (`maimounasene`) — https://www.malt.fr/profile/maimounasene
  rate: 690 €/day, city: Paris
  tagline: Product Owner Technique | PO IT | API & SI Complex
  skills: Gestion de produit|Design Thinking|Storytelling|Vision produit|C#|SQL
- **Denis Jaffré** (`denisjaffre`) — https://www.malt.fr/profile/denisjaffre
  rate: 600 €/day, city: Versailles
  tagline: Data Engineer | Du besoin métier à la mise en prod
  skills: Python|SQL|Amazon Web Services|PostgreSQL|Claude Code|Intégration de données (ETL, ELT et entreposage de données)
- **Mohamed E.** (`medelharchaoui`) — https://www.malt.fr/profile/medelharchaoui
  rate: 800 €/day, city: Paris
  tagline: Lead AI Engineer | Agentic AI | LLM Generative AI
  skills: Python|RAG|LLMs|Generative AI|Agentic AI|Deep Learning
- **Fawzi Baliouz** (`fawzibaliouz2`) — https://www.malt.fr/profile/fawzibaliouz2
  rate: 510 €/day, city: Paris, Disponibilité confirmée
  tagline: Ingénieur IA | AI Engineer | GenAI | RAG | LLM
  skills: MLOps|RAG|intelligence artificielle|IA générative|Agent IA|Amazon Bedrock
- **Corentin Pierru** (`corentinpierru`) — https://www.malt.fr/profile/corentinpierru
  rate: 580 €/day, city: Lille, Disponibilité confirmée
  tagline: Expert Dust — Je déploie vos équipes d'agents IA
  skills: intelligence artificielle|Agent IA|Automatisation IA|Claude|Dust|Microsoft Excel
- **Timothée Le Moing** (`timotheelemoing`) — https://www.malt.fr/profile/timotheelemoing
  rate: 350 €/day, city: Toulouse, Disponibilité confirmée
  tagline: Chef de projet & Product Owner IT / IA
  skills: Gestion de projet|Conduite du changement|Méthode agile|Product management|intelligence artificielle|Pilotage de projets
- **Laura P.** (`lauraperezfr`) — https://www.malt.fr/profile/lauraperezfr
  rate: 450 €/day, city: Bayonne
  tagline: Full-stack C#.NET · Next.js · IA & Automatisation
  skills: C#|.NET|.net core|LINQ|Microservices|SQL Server
- **Khalid C.** (`amirtech`) — https://www.malt.fr/profile/amirtech
  rate: 480 €/day, city: Lyon
  tagline: Développeur IA | Agents IA | Applications Web SaaS
  skills: IA générative|Agent IA|Développement web|Automatisation|API OpenAI / ChatGPT|intelligence artificielle
- **Julian Salaün** (`juliansalaun`) — https://www.malt.fr/profile/juliansalaun
  rate: 950 €/day, city: Paris
  tagline: Architecte IA · Product & Service Designer
  skills: Prompt engineering|Conception et déploiement d'agents IA|Retrieval-Augmented Generation (RAG)|Service Design|Product design|intelligence artificielle
- **Eric Houzelle** (`erichouzelle`) — https://www.malt.fr/profile/erichouzelle
  rate: 615 €/day, city: Lille, Supermalter
  tagline: AI engineer
  skills: Symfony|Tech Lead|IA générative|RAG|Elasticsearch|Management d'équipe
- **Ethan B.** (`ethanbernier1`) — https://www.malt.fr/profile/ethanbernier1
  rate: 750 €/day, city: Grenoble
  tagline: Application/site/Automatisation/AI/IA | AGILITÉ
  skills: artificial intelligence|Aitable|n8n|Make|Docker|Python
- **Karim Baali** (`karimbaali`) — https://www.malt.fr/profile/karimbaali
  rate: 700 €/day, city: Paris
  tagline: Développeur Fullstack | React · NestJS
  skills: React.js|NestJs|React Native|Typescript|Amazon Web Services|Vite.js
- **Milan B.** (`milanbrousse`) — https://www.malt.fr/profile/milanbrousse
  rate: 125 €/day, city: Paris
  tagline: Développeur python
  skills: Automatisation de processus métier|web scrapping|Développement de bots Telegram / alertes|Déploiement et hébergement|Intégration d'ia|Agent Oracle
- **Julien M.** (`julienmbarek`) — https://www.malt.fr/profile/julienmbarek
  rate: 550 €/day, city: Paris
  tagline: PMO / Pilotage / Consultant IA
  skills: Project Management Office (PMO)|Stratégie IT|Transformation digitale|Automatisation IA|n8n|Visualisation de données
- **Liam B.** (`liamboudraa`) — https://www.malt.fr/profile/liamboudraa
  rate: 450 €/day, city: Dijon
  tagline: Développeur PHP/Symfony · Outils · SaaS · IA
  skills: Symfony|PHP|API Platform|intelligence artificielle|Docker|Architecture logicielle
- **Mariette Le Guellaff** (`mariepalierne`) — https://www.malt.fr/profile/mariepalierne
  rate: 800 €/day, city: Les Sables d'Olonne
  tagline: Consultant IA senior - Audit, formation, agents
  skills: Artificial Intelligence (AI)|IA générative|Consultant IA|Audit IA|DSI de transition|Schéma Directeur SI
- **Axel Montlouis-Calixte** (`axelmontlouis`) — https://www.malt.fr/profile/axelmontlouis
  rate: 125 €/day, city: Paris
  tagline: SaaS Builder qui construit des logiciels de A à Z
  skills: intelligence artificielle|Automatisation IA|Automatisation Make|Automatisation n8n|Agent IA|Zapier
- **Jeffrey O.** (`jeffreyondet`) — https://www.malt.fr/profile/jeffreyondet
  rate: 500 €/day, city: Paris
  tagline: AI Product Builder - Agents IA · Claude Code · MVP
  skills: intelligence artificielle|Automatisation|Supabase|Claude Code|Agents IA|Chatbot IA
- **Xavier Hovasse** (`xavierhovasse1`) — https://www.malt.fr/profile/xavierhovasse1
  rate: 800 €/day, city: Aix-en-Provence
  tagline: Consultant senior IA & Développeur Full-Stack
  skills: intelligence artificielle|RAG|Conduite de projets|React.js|Agent IA|Gestion de projet IT
- **Daouda K.** (`daouda`) — https://www.malt.fr/profile/daouda
  rate: 500 €/day, city: Paris 10e Arrondissement
  tagline: AI Engineer | RAG · LangGraph · Agents LLM
  skills: Langchain|RAG|LangGraph|Python|Prompt engineering|Vue.js
- **Victor Le Barbier** (`victorlebarbier`) — https://www.malt.fr/profile/victorlebarbier
  rate: 500 €/day, city: Bordeaux
  tagline: Growth Manager : attirer → convertir → automatiser
  skills: Stratégie d'entreprise|Business development|Automatisation|Transformation digitale|intelligence artificielle|Prospection B2B
- **Gareth Lovable** (`garethlovable`) — https://www.malt.fr/profile/garethlovable
  rate: 500 €/day, city: Paris
  tagline: AI - Automation - SAAS | Lovable / ClaudeCode
  skills: Lovable|Automatisation|intelligence artificielle|No code|SAAS|Transformation digitale
- **Anas Si Jassi** (`anassijassi`) — https://www.malt.fr/profile/anassijassi
  rate: 700 €/day, city: Paris
  tagline: AI Solution Architect | Copilot · Foundry · BI
  skills: intelligence artificielle|Analyse de données|Data visualisation|Copilot Studio|Microsoft Azure|Microsoft Copilot
- **Kader M.** (`kadermariko`) — https://www.malt.fr/profile/kadermariko
  rate: 590 €/day, city: Paris
  tagline: Consultant Infrastructure VMware | IA
  skills: VMware NSX|VMware Horizon|VSAN|Active Directory|Administration système|Windows Server
- **Dimitri Landes** (`dimitrilandes`) — https://www.malt.fr/profile/dimitrilandes
  rate: 450 €/day, city: Toulouse
  tagline: Développeur Python Automatisation SEO & IA
  skills: Optimisation SEO|Python|intelligence artificielle|Automatisation|Analyse de données|SEO

---
## Term 2: "Model Context Protocol"

- Search URL attempted: https://www.malt.fr/s?q=Model%20Context%20Protocol
- Search-facet snapshot: **NOT ACHIEVABLE this session** — every attempt (with and without cookies) redirected to `https://www.malt.fr/who-are-you?redirect=/s?q=Model%2BContext%2BProtocol` (signup wall). See platform finding above.

- Matching tag: **YES — same tag as Term 1** — `mcp` — https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849
  "Model Context Protocol" is the literal expansion of the MCP acronym, so it maps to the identical `mcp` tag used for Term 1. Rather than re-fetch and duplicate an identical page set, the Term 1 tag-page collection (462 unique profiles) is reused here — see Term 1 section above for the full list. This finding is itself informative: Malt's taxonomy does not distinguish "MCP server" from "Model Context Protocol" as separate concepts — both funnel to one `mcp` tag.

---

## Term 3: "AI agent development"

- Search URL attempted: https://www.malt.fr/s?q=AI%20agent%20development
- Search-facet snapshot: **NOT ACHIEVABLE this session** — redirected to the signup wall (`who-are-you?redirect=/s?q=AI+agent+development`). See platform finding above.

- Matching tag: **YES (close match)** — `AI Agent` (slug `ai-agent`) — https://www.malt.fr/s/tags/ai-agent-69cf759aaff77f733a6b296a
  This tag covers the core concept ("AI agent") though its label doesn't include the word "development" — judged a genuine semantic match since the tag's actual profiles are freelancers who build/develop AI agents, which is exactly what "AI agent development" as a service category means. Per the reference recon, this tag was created 2026-04-03 (decoded from its ObjectId), one of Malt's newest taxonomy entries.

### Tag page collection — `ai-agent` tag — 232 unique profiles

Source pages: `?p=1`, `?p=2`, `?p=3` (100/100/100 raw cards each). Deduped globally by profile handle (300 raw rows -> 232 unique — ~22.7% overlap, consistent with the mcp tag's overlap rate). Collection was stopped after 3 pages given time budget — `?p=4` was confirmed to still return 100 (non-zero), so 232 is a partial sample of a larger pool, not the full ceiling. Not exhaustive, but a substantial, representative sample.

- **Samuel B.** (`samuelsamukbg`) — https://www.malt.fr/profile/samuelsamukbg
  rate: 550 €/day, city: Paris
  tagline: Dev Mobile, Web et Product Owner
  skills: React Native|AI Agent|Mobile development|product owner|iOS|Product management
- **Elisabeth Hamel** (`elisabethhamel`) — https://www.malt.fr/profile/elisabethhamel
  rate: 500 €/day, city: Nantes
  tagline: Développeuse web dans l'impact / associatif / ESS
  skills: CSS3|JavaScript|Wordpress|Performances|AI Agent|Animation
- **Johan Massin** (`johanmassin`) — https://www.malt.fr/profile/johanmassin
  rate: 850 €/day, city: Bordeaux
  tagline: Architecte IA, agents LLM en production
  skills: LLM|Agent IA|Automatisation IA|Agentic AI|Agents Autonomes|SEO
- **Louis Fredice N.** (`louisfredicenjakomolom`) — https://www.malt.fr/profile/louisfredicenjakomolom
  rate: 625 €/day, city: Bordeaux, rating: 5, reviews: (2), Disponibilité confirmée
  tagline: Lead Tech Fullstack & AI Engineer
  skills: Front End Interface Development|Backend Service Development|Software Architecture|DevSecOps|AI Agent|External API integration
- **Hugo Sequier** (`hugosequier`) — https://www.malt.fr/profile/hugosequier
  rate: 600 €/day, city: Paris, Disponibilité confirmée
  tagline: Consultant IA - Agents IA & Computer Vision
  skills: Computer Vision|Data science|Python|Machine learning|AI Agent|artificial intelligence
- **Tom Wilmshorst** (`tomwilmshorst`) — https://www.malt.fr/profile/tomwilmshorst
  rate: 600 €/day, city: Paris
  tagline: Fullstack developer - web, software & ai
  skills: Laravel|Apache Kafka|AI Automation|AI agent|artificial intelligence|Backend Service Development
- **Eddine B.** (`eddineb`) — https://www.malt.fr/profile/eddineb
  rate: 400 €/day, city: Paris
  tagline: Automation & AI Agent | N8n & Make | Airtable
  skills: Make|n8n|Airtable|AI Agent|AI Automation|automation
- **Kevin Benassuly** (`kevinbenassuly`) — https://www.malt.fr/profile/kevinbenassuly
  rate: 600 €/day, city: Paris
  tagline: Data Scientist
  skills: Python|GenAI|Agentic Workflow|NLP|AI Automation|Exploration
- **Kind Dia** (`kinddia`) — https://www.malt.fr/profile/kinddia
  rate: 150 €/day, city: Paris
  tagline: IT, Automation, AI
  skills: Process Automation|Deep Learning|Multi-Agent Systems|Node.js|AI / LLM Integration
- **Shanmukha Preetham Akella** (`shanmukhapreethamakella`) — https://www.malt.fr/profile/shanmukhapreethamakella
  rate: 300 €/day, city: Paris
  tagline: Demand Planning & Data Analytics Consultant
  skills: Microsoft Excel|Python|AI Automation|ERP|AI Agent
- **Xuan-Huy C.** (`xuanhuycao`) — https://www.malt.fr/profile/xuanhuycao
  rate: 600 €/day, city: Paris
  tagline: Senior Rust Engineer - Backend & Systems
  skills: Rust|AI Agent|Back-End development|Blockchain|Trading|Algorithms and Data Structures
- **Emmanuel J.** (`emmanueljo`) — https://www.malt.fr/profile/emmanueljo
  rate: 750 €/day, city: Paris
  tagline: Senior AI and Full-Stack Engineer, LLM RAG SEO GEO
  skills: AI Agent|LLM|Fullstack|Web3|Claude|JavaScript
- **Med Dhifallah** (`meddhifallah`) — https://www.malt.fr/profile/meddhifallah
  rate: 400 €/day, city: Paris
  tagline: AI System && Data Engineer
  skills: intelligence artificielle|Data visualisation|Python|Machine learning|AI Agent|AI and Advanced Analytics
- **Anthony Piotrowski** (`anthonypiotrowski`) — https://www.malt.fr/profile/anthonypiotrowski
  rate: 850 €/day, city: Paris
  tagline: RAG, LLM Evals & AI Automation for Finance
  skills: AI Automation|Data science|RAG|AI Agent|LLM
- **Rayan Hamadeh** (`rayanhamadeh`) — https://www.malt.fr/profile/rayanhamadeh
  rate: 150 €/day, city: Paris
  tagline: Al & Automation Engineer
  skills: Machine learning|Deep Learning|LLM|API|AI Agent|AI Agent
- **Ankur Dixit** (`ankurdixit`) — https://www.malt.fr/profile/ankurdixit
  rate: 600 €/day, city: Paris
  tagline: Lead Solution Architect
  skills: AWS|DevOps|Java|Agentic AI|software architect|Cloud
- **Talha Latif** (`talhalatif`) — https://www.malt.fr/profile/talhalatif
  rate: 240 €/day, city: Paris
  tagline: Mobile App Developer
  skills: Flutter|Firebase|MongoDB|OpenAI|AI Agent|Mobile App Deployment
- **Arnaud Lacoste** (`arnaudlacoste1`) — https://www.malt.fr/profile/arnaudlacoste1
  rate: 300 €/day, city: Marseille
  tagline: CPO & Co-fondateur
  skills: product owner|Hubspot|Finance sector|AI Automation|AI Agent
- **Abbas Mustafa** (`abbasmustafa1`) — https://www.malt.fr/profile/abbasmustafa1
  rate: 350 €/day, city: Rennes
  tagline: AI / ML Engineer
  skills: Machine learning|Agentic AI|LLMs|Deep Learning|FastAPI|Python
- **Ayman Youss** (`aymanyouss1`) — https://www.malt.fr/profile/aymanyouss1
  rate: 200 €/day, city: Paris, Disponibilité confirmée
  tagline: AI & Software Engineering
  skills: Python|C++|AI Automation|AI Agent|artificial intelligence|MLOps
- **Justin Dumas-Carr** (`justindumascarr`) — https://www.malt.fr/profile/justindumascarr
  rate: 650 €/day, city: Paris
  tagline: AI Engineer / Claude Partner
  skills: AI Automation|AI Agent|Machine learning|Claude|Fullstack
- **Shivam Randad** (`shivamrandad`) — https://www.malt.fr/profile/shivamrandad
  rate: 225 €/day, city: Paris
  tagline: AI Video Creator
  skills: video creation|screenwriting|Generative AI Tools|AI Agents|Social media
- **Surabhi Deb** (`surabhideb`) — https://www.malt.fr/profile/surabhideb
  rate: 293 €/day, city: Paris
  tagline: AI Automation Engineer
  skills: n8n|AI Agent|AI Automation|LLM|Python|RAG
- **Guillaume Vallée** (`guillaumevallee3`) — https://www.malt.fr/profile/guillaumevallee3
  rate: 350 €/day, city: Paris, Disponibilité confirmée
  tagline: Growth Operator Paid DTC Brands - AI Native
  skills: Media Buying|E-commerce|Stratégie créative|Tunnel de ventes|AI Agent
- **Nathan G.** (`nathanguihot`) — https://www.malt.fr/profile/nathanguihot
  rate: 600 €/day, city: Paris
  tagline: Architecte IA - Agents, RAG & Automatisation
  skills: RAG|AI Agent|LLM|Python|Langchain|AI Automation
- **Antoine Pierre** (`antoinepierre2`) — https://www.malt.fr/profile/antoinepierre2
  rate: 125 €/day, city: Caen
  tagline: Full Stack Engineer & AI Engineer
  skills: Python|C#|AI Agent|Typescript|Wordpress|React.js
- **Mihir Vaidya** (`mihirvaidya`) — https://www.malt.fr/profile/mihirvaidya
  rate: 200 €/day, city: Paris, Disponibilité confirmée
  tagline: STRATEGY & ANALYTICS
  skills: Machine learning|Python|AI Agent|AI Automation|Data analysis
- **Aghilas Zerrouki** (`aghilaszerrouki`) — https://www.malt.fr/profile/aghilaszerrouki
  rate: 500 €/day, city: Paris
  tagline: Ai Engineer
  skills: Python|Machine learning|artificial intelligence|AI Agent|Docker
- **Rania A.** (`raniaabbes`) — https://www.malt.fr/profile/raniaabbes
  rate: 400 €/day, city: Paris, Disponibilité confirmée
  tagline: Freelance Data & AI Consultant | ML | RAG/LLM
  skills: Machine learning|LLM|RAG|AWS|Data science|artificial intelligence
- **Surriya Balachandar** (`surriyabalachandar`) — https://www.malt.fr/profile/surriyabalachandar
  rate: 180 €/day, city: Nantes, Disponibilité confirmée
  tagline: Robotics Developer
  skills: Python|ROS|AI Agent|simulation|physical AI
- **Mostafa Oukati Sadegh** (`mostafaoukatisadegh1`) — https://www.malt.fr/profile/mostafaoukatisadegh1
  rate: 250 €/day, city: Nice
  tagline: AI Automation & Agentic Systems | APIs, GTM
  skills: AI Agent|SAAS|AI Automation|Marketing Automation|Cloudflare
- **Lucas Perez** (`lucasperez5`) — https://www.malt.fr/profile/lucasperez5
  rate: 450 €/day, city: Avignon, Disponibilité confirmée
  tagline: Consultant IA & Développeur
  skills: AI Automation|AI Agent|Chatbot|Front-End development|Back-End development|intelligence artificielle
- **Zara Serobian** (`zaraserobian`) — https://www.malt.fr/profile/zaraserobian
  rate: 125 €/day, city: Nice, Disponibilité confirmée
  tagline: Software Developer
  skills: JavaScript|Programmation Python|C/C++|AI Agent|artificial intelligence
- **Leria H.** (`leriahuang`) — https://www.malt.fr/profile/leriahuang
  rate: 400 €/day, city: Paris, Disponibilité confirmée
  tagline: Product Owner – Plateforme IA & IT
  skills: Product Development|Agile method|AI Agent|UI Web Design|Data analysis
- **Yipeng Li** (`yipengli`) — https://www.malt.fr/profile/yipengli
  rate: 500 €/day, city: Paris
  tagline: assistant Chef de projet architecture
  skills: Codex AI agent|Revit|Autocad|Sketchup|Rhinoceros 3D
- **Mugesh Murugaiyan** (`mugeshmurugaiyan1`) — https://www.malt.fr/profile/mugeshmurugaiyan1
  rate: 125 €/day, city: Paris, Disponibilité confirmée
  tagline: Founder & Product Builder - Fintech
  skills: Fintech|Fullstack|AI Agent|Product design|AI Automation|PostgreSQL
- **Mariya Mihaylova** (`mariyamihaylova`) — https://www.malt.fr/profile/mariyamihaylova
  rate: 400 €/day, city: Paris, Disponibilité confirmée
  tagline: Chef de projet / Delivery IT
  skills: Agile method|product owner|Requirements specification|AI Automation|AI Agent
- **Albéric Mangin** (`albericmangin`) — https://www.malt.fr/profile/albericmangin
  rate: 125 €/day, city: Nancy, rating: 5, reviews: (1)
  tagline: UX/UI Designer & Web Developer | SEO-optimized web
  skills: Développeur Web Front-end|Landing page|UI/UX Design|SEO|Mobile Design|AI Agents
- **Stan He** (`stanhe`) — https://www.malt.fr/profile/stanhe
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: Product Builder
  skills: Product management|LLM|AI Automation|Customer Journey|AI Agent|Product Strategy
- **Lise D.** (`lisedelobel`) — https://www.malt.fr/profile/lisedelobel
  rate: 1 200 €/day, city: Paris, rating: 5, reviews: (1), Supermalter, Disponibilité confirmée
  tagline: Agentic AI Delivery Manager - Ex-KPMG
  skills: Business plan|Gestion de projet|Data science|AI Agent|Project Management|Transformation digitale
- **Guillaume Lefebvre** (`guillaumelefebvre1`) — https://www.malt.fr/profile/guillaumelefebvre1
  rate: 850 €/day, city: Paris, Disponibilité confirmée
  tagline: Ingénieur IA / LLM | Docteur en IA
  skills: artificial intelligence|LLM|RAG|AI Agent|Python|Python
- **Cedric Huet** (`cedrichuet`) — https://www.malt.fr/profile/cedrichuet
  rate: 550 €/day, city: Paris, Disponibilité confirmée
  tagline: FullStack NextJS, React, AWS | MVP Marketing
  skills: Product-minded development|Next.js|AWS / SST|Tailwind CSS|AI Agent|Software Architecture
- **Deyu Li** (`deyuli`) — https://www.malt.fr/profile/deyuli
  rate: 250 €/day, city: Paris, Disponibilité confirmée
  tagline: IA appliquée | Ingénierie mécanique & visuels IA
  skills: intelligence artificielle|Simulation numérique|Programmation Python|Agent IA|AI Video Production|Python
- **Matthieu Zeilas** (`matthieuzeilas`) — https://www.malt.fr/profile/matthieuzeilas
  rate: 500 €/day, city: Paris, rating: 5, reviews: (4), Disponibilité confirmée
  tagline: Consultant IA/AI AI Agent Fractional AI Lead|3x
  skills: artificial intelligence|AI Automation|AI Agent|AI Strategy|IA Générative|Formation
- **Ivan Ferrante** (`ivanferrante`) — https://www.malt.fr/profile/ivanferrante
  rate: 800 €/day, city: Paris
  tagline: Innovation consultancy and accompanying services.
  skills: Management de l'innovation|Facilitation d'ateliers|AI Agent Development|artificial intelligence|Transformation digitale|Innovation et design thinking
- **Grégoire Mariot** (`gregoiremariot`) — https://www.malt.fr/profile/gregoiremariot
  rate: 790 €/day, city: Paris, rating: 5, reviews: (6), Supermalter, Disponibilité confirmée
  tagline: Consultant IA - Agents IA en production
  skills: Artificial Intelligence (AI)|LLM|Agent IA|AI Agent|AI Agents|Digitalisation
- **Maria Privat** (`mariaprivat`) — https://www.malt.fr/profile/mariaprivat
  rate: 550 €/day, city: Toulouse
  tagline: Enterprise Intelligence Consultant (Freelance)
  skills: Business intelligence|AI Automation|MLOps|AI Agents & Chatbot Integration|Docker, API, MCP, RAG, CAG, Vectors|Custom & Self Hosted Solutions
- **Jean-Michel L.** (`jeanmichelliedlied`) — https://www.malt.fr/profile/jeanmichelliedlied
  rate: 700 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: AI Engineer x Data Engineer
  skills: Agentic AI|LangGraph|Python (Programming Language)|Kubernetes|Forward Deployed Engineer|pydanticAI
- **Roman Shevchenko** (`romanshevchenko`) — https://www.malt.fr/profile/romanshevchenko
  rate: 699 €/day, city: Paris, Disponibilité confirmée
  tagline: AI Engineer | AI Architect | FDE
  skills: LLM|RAG|MLOps|AI Agent|ASR|Fine-tuning
- **Florian B.** (`florianbastin1`) — https://www.malt.fr/profile/florianbastin1
  rate: 870 €/day, city: Paris, rating: 5, reviews: (1), Supermalter, Disponibilité confirmée
  tagline: GenAI Engineer & Solution x Generative AI Lecturer
  skills: Generative AI|RAG|AI Agent|Microsoft Azure|Google cloud|Data science
- **Asmaa Makmouk** (`asmaamakmouk`) — https://www.malt.fr/profile/asmaamakmouk
  rate: 480 €/day, city: Paris
  tagline: LLM Engineer | MLOps & Generative AI
  skills: IA générative|Agent IA|Chatbot IA|Python (Programming Language)|MLOps|Python
- **Antoine D.** (`antoined2`) — https://www.malt.fr/profile/antoined2
  rate: 333 €/day, city: Lyon
  tagline: Software Developer | Data | AI | Full-stack
  skills: Conseil|IA et analyse de données|Agents IA|LLM|MCP|Management CI/CD
- **Benjamin A.** (`benjamin-a`) — https://www.malt.fr/profile/benjamin-a
  rate: 900 €/day, city: Paris, rating: 5, reviews: (7)
  tagline: Head of Growth B2B, AI Automation, AI Agents
  skills: Growth hacking|Agents IA|AI Automation|BtoB Lead Generation|Marketing Ops|Acquisition trafic
- **Mathieu Van Damme** (`mathieuvandamme`) — https://www.malt.fr/profile/mathieuvandamme
  rate: 550 €/day, city: Saint-Paul-Trois-Châteaux
  tagline: Web, Blockchain & AI Ecosystem Builder | Formateur
  skills: Etude de besoin|Agent IA|Développeur Blockchain|Développeur Golang|Cosmos SDK|HTML5
- **Valentin Dosimont** (`valentindosimont`) — https://www.malt.fr/profile/valentindosimont
  rate: 800 €/day, city: Paris
  tagline: Forward Deployed Engineer // DDD // Event Driven
  skills: Rust|Golang|PHP|Open Source|Agent IA|Gestion de projet web
- **Gregory Z.** (`gregoryzavattero`) — https://www.malt.fr/profile/gregoryzavattero
  rate: 400 €/day, city: Marseille
  tagline: IA | Maintenance | Data
  skills: Microsoft Power BI|Agent IA|Automatisation IA|Python|Data science|Electronique
- **Alexandre B.** (`alexandreboussemart`) — https://www.malt.fr/profile/alexandreboussemart
  rate: 800 €/day, city: Nantes
  tagline: Directeur de projet - Transformation digitale
  skills: Gestion de la relation client (CRM)|Gestion de projet|Direction d'équipe|Agent IA|Eloqua|Oracle
- **Hitesh Walia** (`hiteshwalia`) — https://www.malt.fr/profile/hiteshwalia
  rate: 600 €/day, city: Paris
  tagline: Développeur Backend et Data scientist
  skills: artificial intelligence|AI Agent|Python|MCP|Amazon Web Services|Azure DevOps
- **Arthur P.** (`arthurpouzargue`) — https://www.malt.fr/profile/arthurpouzargue
  rate: 550 €/day, city: Paris
  tagline: AI Engineer | RAG, Agents, Python, React
  skills: RAG|Python|React.js|LLM|AI Agents|IA
- **Louis Lecouturier** (`louislecouturier`) — https://www.malt.fr/profile/louislecouturier
  rate: 600 €/day, city: Lille
  tagline: AI Engineer
  skills: Python|Langchain|CrewAI|LangGraph|Agent IA|SQL
- **Isabelle Barbier** (`isabellebarbier`) — https://www.malt.fr/profile/isabellebarbier
  rate: 650 €/day, city: Lyon, Disponibilité confirmée
  tagline: Formation IA | Intelligence Artificielle | Data
  skills: Formation IA|Automatisation IA|SQL|Jamovi|Agent IA|Scikit-learn
- **Peter Brejassou** (`peterbrejassou`) — https://www.malt.fr/profile/peterbrejassou
  rate: 550 €/day, city: Poitiers, Disponibilité confirmée
  tagline: Développeur WordPress & PHP - Sites sur-mesure
  skills: Wordpress|Développement Front-End|Agent IA|Administration système|PHP|HTML5
- **Steven O.** (`stevenontivero1`) — https://www.malt.fr/profile/stevenontivero1
  rate: 300 €/day, city: Aix-en-Provence, Disponibilité confirmée
  tagline: IA • Automatisation • Développement sur mesure
  skills: intelligence artificielle|ChatGPT|Claude Code|Automatisation|Automatisation IA|Agent IA
- **Richard M.** (`richardmuller`) — https://www.malt.fr/profile/richardmuller
  rate: 500 €/day, city: Paris 18e Arrondissement
  tagline: Orchestrateur IA Agent / Software Engineer
  skills: Node.js|Agents IA|Orchestration IA|Claude|C|Linux
- **Clément B.** (`clementblanchette`) — https://www.malt.fr/profile/clementblanchette
  rate: 350 €/day, city: Bayonne
  tagline: Chef de projet énergie / Marketing
  skills: Energies renouvelables|Marketing stratégique|Gestion de projet|Agent IA|IRVE|Management d'équipe
- **Paul Robert** (`paulrobert1`) — https://www.malt.fr/profile/paulrobert1
  rate: 440 €/day, city: Paris
  tagline: Développeur automatisation & IA
  skills: Automatisation n8n|Agent IA|Développement web|Développement Back-End|Programmation Python|Montage vidéo
- **Matthieu Da Conceicao** (`matthieudaconceicao`) — https://www.malt.fr/profile/matthieudaconceicao
  rate: 550 €/day, city: Paris, Supermalter
  tagline: CTO hands-on | IA, Productivité & Scalabilité
  skills: AI Agent|Cybersécurité|CTO|Tech Lead|Google cloud|Laravel
- **Johan Iavarone** (`johaniavarone`) — https://www.malt.fr/profile/johaniavarone
  rate: 850 €/day, city: Paris
  tagline: AI Product Builder & Designer
  skills: Conception de base de données|IA générative|Automatisation IA|Agents IA|business software solutions|N8n
- **Mathieu N.** (`mathieunacry`) — https://www.malt.fr/profile/mathieunacry
  rate: 750 €/day, city: Paris
  tagline: Chef de projet SI
  skills: Gestion de projet|IA et analyse de données|Agent IA|IA générative|Architecture SI|product owner
- **Pierre-Jean S.** (`pierrejeansappeymarinier`) — https://www.malt.fr/profile/pierrejeansappeymarinier
  rate: 550 €/day, city: Le Mans
  tagline: Fullstack Dev / AI
  skills: Next.js|React.js|JavaScript|PostgreSQL|Agent IA|Développement de services Backend
- **Youssef El Mkhantar** (`youssefelmkhantar`) — https://www.malt.fr/profile/youssefelmkhantar
  rate: 575 €/day, city: Paris
  tagline: Développeur FullStack Typescript | AWS | LangChain
  skills: Typescript|React.js|Node.js|Amazon Web Services|Agents IA|JavaScript
- **Alexandre Humeau** (`alexandrehumeau`) — https://www.malt.fr/profile/alexandrehumeau
  rate: 850 €/day, city: Paris, rating: 5, reviews: (3)
  tagline: Chief Product Officer, Product Manager- SaaS, IA
  skills: Product management|Stratégie produit|Agent IA|Product Discovery|Product Delivery|Gestion de projet
- **Peter Cauty** (`pcauty`) — https://www.malt.fr/profile/pcauty
  rate: 750 €/day, city: La Valette-du-Var
  tagline: Principal Engineer
  skills: Agent IA|Automatisation IA|Laravel|Docker|PHP|JavaScript
- **Grégoire Thiolon** (`gregoirethiolon`) — https://www.malt.fr/profile/gregoirethiolon
  rate: 500 €/day, city: Paris
  tagline: Product Designer
  skills: User Experience Design|User Testing|User Research|Product design|Agent IA|Figma
- **Francois Rochet** (`francoisrochet`) — https://www.malt.fr/profile/francoisrochet
  rate: 950 €/day, city: Paris
  tagline: Consultant senior en transformation
  skills: Agent IA|IA générative|Conduite du changement|Transformation des organisations|coaching d'équipe|Facilitation de processus
- **Vincent De Paul N.** (`vincentdepaulnzotegouong1`) — https://www.malt.fr/profile/vincentdepaulnzotegouong1
  rate: 250 €/day, city: Paris, Disponibilité confirmée
  tagline: Consultant IA & Automatisation | ChatGPT & Copilot
  skills: Copilot Studio|AI Agents|Microsoft Copilot|Prompt engineering|Automatisation IA générative|Automatisation
- **Adlane Ould** (`adlaneould`) — https://www.malt.fr/profile/adlaneould
  rate: 450 €/day, city: Paris
  tagline: AI Engineer | Knowledge Systems • AI Agents • RAG
  skills: n8n|Claude|ChatGPT|AI Automation|AI Agent|JavaScript
- **Dan Fluture** (`danfluture`) — https://www.malt.fr/profile/danfluture
  rate: 650 €/day, city: Annecy, Disponibilité confirmée
  tagline: Product & Tech Lead - LLM, IA Agents & RAG
  skills: Product management|SAAS|Prototypage rapide|Agents IA|RAG|UI/UX Design
- **Khalil E.** (`khalilelghoul`) — https://www.malt.fr/profile/khalilelghoul
  rate: 350 €/day, city: Paris
  tagline: Developpeur Web FullStack React NextJs MVP SAAS
  skills: B2B SaaS|Next.js|Agent IA|Agents IA|AI Agent|React.js
- **Thomas Dravigney** (`thomasdravigney`) — https://www.malt.fr/profile/thomasdravigney
  rate: 500 €/day, city: Bordeaux, Disponibilité confirmée
  tagline: Lead AI Architect | AI Agents, RAG, Cloud & MLOps
  skills: intelligence artificielle|Agent IA|RAG|Cloud computing|MLOps|Automatisation IA
- **Karim Dridi** (`karimdridi`) — https://www.malt.fr/profile/karimdridi
  rate: 900 €/day, city: Montpellier
  tagline: Formation & Conseil IA
  skills: OpenAI|Anthropic|Agent IA|Prompt engineering|Clean Architecture|Ingénierie pédagogique
- **Ilyass E.** (`ilyasselfiguigui`) — https://www.malt.fr/profile/ilyasselfiguigui
  rate: 300 €/day, city: Paris
  tagline: Transforme ton Business avec l'IA
  skills: Agents IA|intelligence artificielle|Chatbots|API|n8n|Make
- **Stephane Zibi** (`stephanezibi`) — https://www.malt.fr/profile/stephanezibi
  rate: 1 200 €/day, city: Paris, Supermalter, Disponibilité confirmée
  tagline: Consultant IA | Stratégie, agents & déploiement
  skills: Transformation digitale|intelligence artificielle|Stratégie d'entreprise|IA générative|Agent IA|Fintech
- **Khalil Guedidi** (`khalilguedidi`) — https://www.malt.fr/profile/khalilguedidi
  rate: 550 €/day, city: Paris
  tagline: Développeur Fullstack | Expert Directus & IA
  skills: Next.js|Node.js|Intégration LLM|React.js|Agents IA|Azure OpenAI
- **Matys B.** (`matysbeuriot`) — https://www.malt.fr/profile/matysbeuriot
  rate: 600 €/day, city: Paris
  tagline: Growth Engineer | CRO · Tracking · Automatisation
  skills: n8n|Python|intelligence artificielle|Agent IA|AI Automation|Shopify
- **Mamadou B.** (`mamadouba2`) — https://www.malt.fr/profile/mamadouba2
  rate: 550 €/day, city: Paris 12e Arrondissement
  tagline: Expert No-Code | Chef De Projet Digital
  skills: Agent IA|Automatisation IA|Flutterflow|Claude|IA et analyse de données|Webflow
- **Richard Piel** (`pielrichard`) — https://www.malt.fr/profile/pielrichard
  rate: 750 €/day, city: Rennes, rating: 4.6, reviews: (6), Disponibilité confirmée
  tagline: Expert Automatisation & Agents IA
  skills: intelligence artificielle|Architecture logicielle|IA générative|Agent IA|Nuxt.js|RabbitMQ
- **Niels N.** (`nielsnete`) — https://www.malt.fr/profile/nielsnete
  rate: 480 €/day, city: Paris
  tagline: Senior Webdesigner | WordPress
  skills: Wordpress|intelligence artificielle|Agent IA|Identité visuelle|JavaScript|jQuery
- **Mathieu Bernardi** (`mathieubernardi`) — https://www.malt.fr/profile/mathieubernardi
  rate: 450 €/day, city: Pégomas
  tagline: Data Scientist | RAG | Agent IA agentique | ML
  skills: IA générative|Indexation|IA RAG|Chatbot IA|Agent IA|Langchain
- **Thomas Nogueira** (`thomasnogueira`) — https://www.malt.fr/profile/thomasnogueira
  rate: 250 €/day, city: Cannes
  tagline: Expert Automatisation - Agent IA - Rendez-vous.ai
  skills: Agent IA|Création d'agents IA|Création d'agents IA personnalisés|agent ia vocal|Chatbot IA|Growth hacking
- **Richard Urunuela** (`richardurunuela`) — https://www.malt.fr/profile/richardurunuela
  rate: 550 €/day, city: Nantes, Disponibilité confirmée
  tagline: Consultant IA pour formateurs & TPE
  skills: Automatisation IA|IA Agentique|CI/CD|Agent IA|intelligence artificielle|iOS
- **Wladimir Delcros** (`wladimirdelcros`) — https://www.malt.fr/profile/wladimirdelcros
  rate: 300 €/day, city: Paris
  tagline: Expert Outbound · IA · Automatisation
  skills: Outbound Marketing|SEO|Agent IA|Automatisation n8n|Web Scraping|Start-up
- **Frédéric Aloé** (`fredericaloe`) — https://www.malt.fr/profile/fredericaloe
  rate: 650 €/day, city: Paris, Disponibilité confirmée
  tagline: Développeur Senior & Consultant IT / IA
  skills: Swift|React.js|mac|Node.js|Agent IA|Développement
- **Louis Brotel** (`louisbrotel`) — https://www.malt.fr/profile/louisbrotel
  rate: 800 €/day, city: Paris, Disponibilité confirmée
  tagline: Business design & digital transformation
  skills: Transformation digitale|Business Process Design|Agent IA|Design Thinking|Stakeholder Management|Gestion de projet
- **Nathan Sikati** (`nathansikati`) — https://www.malt.fr/profile/nathansikati
  rate: 550 €/day, city: Paris
  tagline: AI Engineer | Agents IA | RAG | LLM | Sécurité IA
  skills: Python|LangChain / LangGraph|RAG & Agents IA|LLM & IA Générative|FastAPI|Développement de services Backend
- **Antoine P.** (`antoinepuyo`) — https://www.malt.fr/profile/antoinepuyo
  rate: 780 €/day, city: Paris
  tagline: Data engineer spécialisé cloud
  skills: Data Engineering|Google cloud|AI Agent|Data gouvernance|Python|SQL
- **Robin Delattre** (`robindelattre`) — https://www.malt.fr/profile/robindelattre
  rate: 600 €/day, city: Grenoble
  tagline: Référencement Google / SEO - profil technique
  skills: SEO|Webmarketing|Automatisation|LLM & Agents IA|Audit SEO|Symfony
- **Baptiste Moulard** (`baptistemld`) — https://www.malt.fr/profile/baptistemld
  rate: 590 €/day, city: Lyon
  tagline: Chef de projet IA
  skills: Business development|Gestion de projet|Corporate Innovation|IA générative|Agent IA|Project Engineering
- **Vincent Draghi** (`vincentdraghi`) — https://www.malt.fr/profile/vincentdraghi
  rate: 720 €/day, city: Paris
  tagline: Cybersécurité GRC | Risques IA agentique,ISO 42001
  skills: AI Agent|Cybersecurity|Cloud architect|GRC|Risk Management|Cybersécurité
- **Samir Ibbou** (`samiribbou`) — https://www.malt.fr/profile/samiribbou
  rate: 850 €/day, city: Paris
  tagline: Architecte Solutions / Logiciels
  skills: IA générative|Agent IA|Amazon Bedrock|intelligence artificielle|Big Data|Cloud computing
- **Julien R.** (`julienr2`) — https://www.malt.fr/profile/julienr2
  rate: 600 €/day, city: Paris, rating: 5, reviews: (2)
  tagline: Développeur Vue, Nuxt, WebMCP
  skills: JavaScript|vue.js|Firebase|Agent IA|Nuxt.js|Node.js
- **Sanna Daoudi** (`sannadaoudi`) — https://www.malt.fr/profile/sannadaoudi
  rate: 500 €/day, city: Paris
  tagline: Product Builder - Lovable - AI Agent - Make - n8n
  skills: Lovable|Agent IA|Automatisation Make|Make (Integromat)|No code|Intégration de système
- **Tom Chapoton** (`tomchapoton`) — https://www.malt.fr/profile/tomchapoton
  rate: 600 €/day, city: Paris
  tagline: Développeur IA | LLM, Agents, RAG
  skills: LLM|Agents IA|OpenAI|Claude|IA générative|flask
- **Raphaël L.** (`raphaellevy2`) — https://www.malt.fr/profile/raphaellevy2
  rate: 550 €/day, city: Paris 12e Arrondissement, rating: 5, reviews: (2)
  tagline: Lead Dev | CTO
  skills: intelligence artificielle|Agent IA|LLM|Automatisation|Supabase|Application Mobile
- **Abdou Khadre N.** (`abdoukhadrendiaye`) — https://www.malt.fr/profile/abdoukhadrendiaye
  rate: 580 €/day, city: Paris, Disponibilité confirmée
  tagline: Développeur .NET/C#
  skills: IA générative|Agent IA|VB.NET|Batch|WPF|C#
- **Samuel Galiere** (`samuelgaliere`) — https://www.malt.fr/profile/samuelgaliere
  rate: 650 €/day, city: Marseille 11e Arrondissement, Disponibilité confirmée
  tagline: Architecte Logiciel | Expert Notion
  skills: Vue.js|Architecture logicielle|intelligence artificielle|Agent IA|Notion|PostgreSQL
- **Baptiste Morillon** (`baptistemorillon`) — https://www.malt.fr/profile/baptistemorillon
  rate: 650 €/day, city: Paris, Disponibilité confirmée
  tagline: Product Designer Senior, Design System & Agents IA
  skills: Product designer|Agent IA|IA générative|Design System|Stratégie produit|Webflow
- **Guillaume Rodriguez** (`guillaumerodriguez`) — https://www.malt.fr/profile/guillaumerodriguez
  rate: 700 €/day, city: Paris
  tagline: Chef de Projet Digital Senior & IA Creative 360
  skills: Méthode agile|E-commerce|IA générative|Agent IA|Direction de projets|Communication digitale
- **Houssem Maamria** (`houssemmaamria`) — https://www.malt.fr/profile/houssemmaamria
  rate: 800 €/day, city: Paris
  tagline: Architecte IA & Lead Développeur Full-Stack
  skills: Automatisation des tâches|AI agents|FastAPI|Architecte AI|Full-Stack Development|Gestion de boutique basée sur l'IA
- **Virginie S** (`virginiesarachman`) — https://www.malt.fr/profile/virginiesarachman
  rate: 557 €/day, city: Paris
  tagline: IA CAREER & BUSINESS COACH
  skills: intelligence artificielle|Automatisation IA|Agent IA|IA générative|Formation IA
- **Solène D.** (`solenedaligny`) — https://www.malt.fr/profile/solenedaligny
  rate: 640 €/day, city: Paris
  tagline: Product Designer IA & No-code – Brand systems
  skills: Branding|Claude Code|Notion|No code|Agent IA|UX/UI
- **Eliott Guérin** (`eliottguerin`) — https://www.malt.fr/profile/eliottguerin
  rate: 2 000 €/day, city: Paris
  tagline: GenAI for Business | Marketing Advisor | Growth
  skills: intelligence artificielle|Formateur intelligence artificielle|IA générative|Agent IA|Automatisation IA|Stratégie de positionnement
- **Mathias Chaumon** (`mathiaschaumon`) — https://www.malt.fr/profile/mathiaschaumon
  rate: 1 100 €/day, city: Paris
  tagline: Consultant Agentic & AI - Expert +15ans
  skills: Agent IA|Automatisation|Transformation digitale|Stratégie d'entreprise|directeur de projet|winshuttle
- **Lilia D.** (`liliadufour`) — https://www.malt.fr/profile/liliadufour
  rate: 500 €/day, city: Fréjus, Disponibilité confirmée
  tagline: Consultant en IA et Digitalisation des entreprises
  skills: intelligence artificielle|Agent IA|Stratégie webmarketing|Communication digitale|Branding|Webdesign
- **Mikail Turkoglu** (`mikailturkoglu1`) — https://www.malt.fr/profile/mikailturkoglu1
  rate: 900 €/day, city: Angers, Disponibilité confirmée
  tagline: Ingénieur IA | CTO externalisé
  skills: Création d'agent IA|Automatisation IA|Développement web|intelligence artificielle|AngularJS|Node.js
- **Ahmed S.** (`ahmedsoussi`) — https://www.malt.fr/profile/ahmedsoussi
  rate: 667 €/day, city: Paris, rating: 4.7, reviews: (2)
  tagline: Full Stack Developer & AI Engineer
  skills: Agent IA|LLM|Retrieval-Augmented Generation (RAG)|Next.js|Python|JavaScript
- **Nazar S.** (`nazarsyn`) — https://www.malt.fr/profile/nazarsyn
  rate: 635 €/day, city: Bordeaux, Disponibilité confirmée
  tagline: Consultant IA & Automatisation | Agent IA, SaaS
  skills: AI Automation|Gen AI|Agent IA|Workflow automation|n8n|Automatisation n8n
- **Alexandre B.** (`alexandrebaviello`) — https://www.malt.fr/profile/alexandrebaviello
  rate: 550 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: AI Product Builder | Marketing Trafic Management
  skills: Traffic Management|Google AdWords|Meta Ads|Agent IA|Automatisation IA|Growth hacking
- **Mathieu M.** (`mathieumouyren`) — https://www.malt.fr/profile/mathieumouyren
  rate: 350 €/day, city: Saint-Étienne, rating: 5, reviews: (1)
  tagline: Créateur d'Agents IA 100% personnalisés
  skills: n8n|Make (Integromat)|OpenAI|Notion|Zapier|Automatisation des tâches
- **Felix D.** (`felixdominique`) — https://www.malt.fr/profile/felixdominique
  rate: 520 €/day, city: Metz
  tagline: Expert IA & Automatisation | MVP, agents LLM, n8n
  skills: n8n|Chatbot IA|Agent IA|Lovable|Automatisation IA|intelligence artificielle
- **Paul Chauvin** (`paulchauvin`) — https://www.malt.fr/profile/paulchauvin
  rate: 900 €/day, city: Paris, rating: 5, reviews: (3)
  tagline: Expert IA | LLM | RAG
  skills: LLM|Agent IA|RAG|intelligence artificielle|IA générative|Pandas
- **Benjamin A.** (`benjaminarthuys`) — https://www.malt.fr/profile/benjaminarthuys
  rate: 750 €/day, city: Paris
  tagline: Consultant IA & Automatisation | Agents RAG Claude
  skills: Assistant IA|Agent IA|RAG|n8n|Claude Cowork|Animation de formation
- **Victoria J.** (`victoriaj`) — https://www.malt.fr/profile/victoriaj
  rate: 200 €/day, city: Biarritz
  tagline: Experte Customer Care & Conversion
  skills: Marketing du luxe|Agent IA|Gestion relation client|E-commerce|ROI Optimization|Branding
- **Samuel Kauffmann** (`skauffmann`) — https://www.malt.fr/profile/skauffmann
  rate: 800 €/day, city: Paris
  tagline: Fullstack Software Engineer + IA React TypeScript
  skills: intelligence artificielle|Claude Code|AI Agent|Typescript|Next.js|React Native
- **Mathys Mlynarczyk** (`mathysmlynarczyk`) — https://www.malt.fr/profile/mathysmlynarczyk
  rate: 190 €/day, city: Paris, Disponibilité confirmée
  tagline: Expert Automatisation IA | Agents & Workflows
  skills: Automatisation|Agents IA|marketing automation|intelligence artificielle|Génération de leads|Growth hacking
- **Abdelmadjid B.** (`abdelmadjidbelhanafi`) — https://www.malt.fr/profile/abdelmadjidbelhanafi
  rate: 200 €/day, city: Paris
  tagline: DevOps Engineer & AI Solutions Integration
  skills: DevOps|Fullstack|Langchain|Agent IA|CI/CD|JavaScript
- **Mickaël Lambert** (`mickaellambert1`) — https://www.malt.fr/profile/mickaellambert1
  rate: 400 €/day, city: Bordeaux
  tagline: Formateur en Développement Web
  skills: Symfony|React.js|Agent IA|Pédagogie|Rigueur et organisation|HTML5
- **Christophe Commaille** (`christophecommaille`) — https://www.malt.fr/profile/christophecommaille
  rate: 500 €/day, city: Paris 12e Arrondissement
  tagline: AI Engineer and APIs & Fullstack Backend Frontend
  skills: nodejs|api|React.js|intelligence artificielle|Agent IA|javascript
- **Julien Cornille** (`juliencornille`) — https://www.malt.fr/profile/juliencornille
  rate: 820 €/day, city: Paris
  tagline: Tech Lead Fullstack Java / Next.js | VibeCoding CC
  skills: Java|Kubernetes|Spring boot|Agent IA|Claude Code|Angular
- **Ilona Duciel** (`ilonaduciel`) — https://www.malt.fr/profile/ilonaduciel
  rate: 750 €/day, city: Paris
  tagline: AI Product Manager & Designer
  skills: Product management|Product Discovery|User Experience Design|intelligence artificielle|Agent IA|Gestion de projet
- **Loïc Payol** (`loicpayol`) — https://www.malt.fr/profile/loicpayol
  rate: 900 €/day, city: Paris
  tagline: Ingénieur IA & Architecte Backend
  skills: Architecture distribuée|B2B SaaS|Agent IA|Stratégie SI|Conseil|Node.js
- **Alexis F.** (`alexisfaure`) — https://www.malt.fr/profile/alexisfaure
  rate: 650 €/day, city: Bordeaux
  tagline: Architecte Agents IA/LLM · Node.js · AWS
  skills: Typescript|Agent IA|Amazon Web Services|n8n|JavaScript|HTML5
- **Adrien Didier** (`adriendidier4`) — https://www.malt.fr/profile/adriendidier4
  rate: 350 €/day, city: Lyon
  tagline: Développeur web full stack
  skills: Symfony|PHP/MySQL|React.js|Vue.js|Agent IA|HTML5
- **Khalide Bayoumi** (`khalidebayoumi`) — https://www.malt.fr/profile/khalidebayoumi
  rate: 490 €/day, city: Paris
  tagline: Développeur Next.js | Automatisation n8n, Agent IA
  skills: n8n|Automatisation IA|Agent IA|Automatisation n8n|Automatisation|Développement IA
- **Alexis Vivier** (`alexisvivier1`) — https://www.malt.fr/profile/alexisvivier1
  rate: 500 €/day, city: Nantes, rating: 5, reviews: (1)
  tagline: AI & Backend developer - NestJS
  skills: NestJs|Agents IA|Retrieval-Augmented Generation (RAG)|Microservices|Typescript|JavaScript
- **Olivier Prouvost** (`olivierprouvost`) — https://www.malt.fr/profile/olivierprouvost
  rate: 1 200 €/day, city: Toulouse, Disponibilité confirmée
  tagline: Expert et formateur IA, Eclipse RCP, EMF, GIT
  skills: intelligence artificielle|IA générative|Agent IA|Automatisation IA|Eclipse RCP|Eclipse
- **Maxime Chalhoub** (`maximechalhoub`) — https://www.malt.fr/profile/maximechalhoub
  rate: 220 €/day, city: Sceaux
  tagline: Spécialiste Automatisation n8n & Agents IA
  skills: n8n|Agent IA|RAG|LLM|API|Montage vidéo
- **Habib H.** (`habibhadjhenni`) — https://www.malt.fr/profile/habibhadjhenni
  rate: 850 €/day, city: Paris
  tagline: AI Product Engineer · 20 ans d'expérience produit
  skills: Développement web|Logiciel en tant que Service (SaaS)|Direction de projet|Agent IA|IA et analyse de données|Gestion de projet
- **Corentin Hemery** (`corentinhemery`) — https://www.malt.fr/profile/corentinhemery
  rate: 500 €/day, city: Nantes
  tagline: Business Analyst /Consultant opérationnel
  skills: ERP|sap|Business analysis|n8n|AI Agent|Gestion de projet
- **Valentine Montazel** (`valentinemontazel`) — https://www.malt.fr/profile/valentinemontazel
  rate: 500 €/day, city: Paris
  tagline: Consultante / Formatrice - Climat - IA responsable
  skills: IA générative|Agent IA|Fresque du Climat|Adaptation au changement climatique|Conseil|Communication digitale
- **Abdelrhany Medjaheri** (`abdel`) — https://www.malt.fr/profile/abdel
  rate: 650 €/day, city: Paris
  tagline: Développeur Fullstack orienté Produit | IA & Agent
  skills: Fullstack|Agent IA|Claude Code|Mastra|LangFuse|TailwindCSS
- **Nad Bennai** (`nadirbennai`) — https://www.malt.fr/profile/nadirbennai
  rate: 550 €/day, city: Paris
  tagline: Développeur Fullstack Senior Laravel - Agents IA
  skills: intelligence artificielle|Agent IA|Laravel|PHP|Prompt engineering|JavaScript
- **Victor Grandchamp** (`victorgrandch`) — https://www.malt.fr/profile/victorgrandch
  rate: 500 €/day, city: Bordeaux
  tagline: Automatisation Ops & Agents IA | n8n · SalesOps
  skills: Agent IA|Automatisation IA|Automatisation n8n|Claude Code|Prompt engineering|Make
- **Sébastien Romano** (`sebastienromano`) — https://www.malt.fr/profile/sebastienromano
  rate: 300 €/day, city: Aix-en-Provence, rating: 4.8, reviews: (33)
  tagline: développeur python / C# / vba / data scientist
  skills: Python|Machine learning|C#|Deep Learning|Agent IA|VBA
- **Abdellah E.** (`abdellahelkharraze`) — https://www.malt.fr/profile/abdellahelkharraze
  rate: 500 €/day, city: Nice
  tagline: Consultant/formateur Automatisation / IA
  skills: Automatisation n8n|Automatisation Make|Agent IA|Automatisation IA|Génération de leads|SEO
- **Raphael M.** (`raphaelmandica`) — https://www.malt.fr/profile/raphaelmandica
  rate: 450 €/day, city: Rettel
  tagline: Data engineer | Python
  skills: Automatisation|Agent IA|Fullstack|Python|React.js|Strapi
- **Jules Decaestecker** (`julesdecaestecker`) — https://www.malt.fr/profile/julesdecaestecker
  rate: 550 €/day, city: Paris
  tagline: AI Engineer LLM & IA Générative
  skills: AI Engineer|Agent IA|LLM|Python|RAG|JavaScript
- **Maxime K.** (`maximekrier`) — https://www.malt.fr/profile/maximekrier
  rate: 850 €/day, city: Millau, Disponibilité confirmée
  tagline: Consultant expert en systèmes agentiques
  skills: intelligence artificielle|Agent IA|Agentic AI|Conseil|Intégration continue|GitOps
- **Asma D.** (`asmadjedid`) — https://www.malt.fr/profile/asmadjedid
  rate: 800 €/day, city: Paris
  tagline: Consultante IA
  skills: Agent IA|Claude Code|Automatisation|Conseil|Gestion de projet|Méthode agile
- **Alexandre V.** (`alexandrevital`) — https://www.malt.fr/profile/alexandrevital
  rate: 150 €/day, city: Paris
  tagline: Développeur SaaS & IA | Votre MVP de A à Z
  skills: Agent IA|Développement full-stack|SAAS|Développement web|Logiciel en tant que Service (SaaS)|React.js
- **Rudy M.** (`rudymoesta`) — https://www.malt.fr/profile/rudymoesta
  rate: 550 €/day, city: Paris
  tagline: Expert Relation Client & SAV E-commerce & Retail
  skills: SAV|relation client|Shopify|Agent IA|Make|intelligence artificielle
- **Florian Forlini** (`florianforlini`) — https://www.malt.fr/profile/florianforlini
  rate: 800 €/day, city: Rennes, rating: 5, reviews: (2)
  tagline: CTO IA | Architecte IA | Développeur IA | DevOps
  skills: intelligence artificielle|Architecture logicielle|Python|DevOps|LLM|Agents IA
- **Baptiste Andre** (`baptisteandre1`) — https://www.malt.fr/profile/baptisteandre1
  rate: 500 €/day, city: Rennes, rating: 5, reviews: (1)
  tagline: Senior Devops Engineer - Google Cloud Kubernetes
  skills: Node.js|Docker|Microservices|Agent IA|IA Agentique|React.js
- **Abdallah A.** (`abdallahaitessaghir`) — https://www.malt.fr/profile/abdallahaitessaghir
  rate: 500 €/day, city: Méricourt
  tagline: Consultant, Gestion projet, Déploiement agents IA
  skills: Agent IA|Automatisation|Automatisation n8n|Gestion de projet|AMOA|PMO
- **Trystan Gallardo** (`trystangallardo`) — https://www.malt.fr/profile/trystangallardo
  rate: 700 €/day, city: Lyon 7e Arrondissement, rating: 5, reviews: (1)
  tagline: Création d'agent ia pour les réservations de taxi
  skills: Français|Anglais|Agent IA|Automatisation|No code|AI Agents
- **Andranik Hakobyan** (`andranikhakobyan`) — https://www.malt.fr/profile/andranikhakobyan
  rate: 400 €/day, city: Lyon
  tagline: AI Engineer | Agents IA & systèmes intelligent
  skills: inteligence artificielle|LLM|RAG|Agent IA|MCP|Symfony
- **Ulrich Sêmassa Dohou** (`ulrichdohou`) — https://www.malt.fr/profile/ulrichdohou
  rate: 600 €/day, city: Champs-sur-Marne, rating: 5, reviews: (1)
  tagline: Agent IA | Tech Lead Web | Automatisation N8N
  skills: Automatisation IA|Agent IA|Développement full-stack|n8n|IA générative|intelligence artificielle
- **Thomas Siano-Galland** (`thomassianogalland`) — https://www.malt.fr/profile/thomassianogalland
  rate: 550 €/day, city: Paris, rating: 5, reviews: (14)
  tagline: Product Owner & Chef de Projet Digital | Agents IA
  skills: Gestion de projet web|Gestion de projet agile|Agent IA|Stratégie SEO|Product management|Webmastering
- **Pierre Guirriec** (`pierreguirriec1`) — https://www.malt.fr/profile/pierreguirriec1
  rate: 800 €/day, city: Brest
  tagline: Ingénieur IA • LLMs • Agents • LangChain • MCP
  skills: LLMs|Langchain|Agent IA|LangGraph|Github Copilot|OpenAI
- **Nizar N.** (`nizarnouiri`) — https://www.malt.fr/profile/nizarnouiri
  rate: 750 €/day, city: Paris
  tagline: Directeur de projets IT / Head of growth
  skills: Project Management (PMO)|E-commerce|Pilotage de TMA|Automatisation IA|Agents IA|Gestion de projet
- **Michael Lebreton** (`michaellebreton`) — https://www.malt.fr/profile/michaellebreton
  rate: 750 €/day, city: Rennes
  tagline: Auditeur / Formateur / Coach
  skills: Logiciel en tant que Service (SaaS)|Agent IA|Application web|Application métier|Automatisation|Protection des données (RGPD, CCPA)
- **Alexandre G.** (`alexandregillon`) — https://www.malt.fr/profile/alexandregillon
  rate: 450 €/day, city: Paris
  tagline: Expert IA pour PME | Agents IA, AWS Certified
  skills: DevOps|FinOps|Agent IA|Audit SEO|Audit de sécurité|Windows
- **Xavier H.** (`hxavier`) — https://www.malt.fr/profile/hxavier
  rate: 942 €/day, city: Paris
  tagline: Agentic AI Architect & CTO (20 ans d'XP)
  skills: Agent IA|LLMOps|MCP|Automatisation|Réduction des coûts|Paperclip
- **Walid M.** (`walidmecheri`) — https://www.malt.fr/profile/walidmecheri
  rate: 450 €/day, city: Paris
  tagline: Product Builder IA, no-code et automatisation
  skills: Make|n8n|Power Automate|Claude Code|Agent IA|jQuery
- **Foucque Thomas** (`foucquethomas`) — https://www.malt.fr/profile/foucquethomas
  rate: 800 €/day, city: Lyon
  tagline: Product Manager IA Builder technique, Agents IA
  skills: IA Générative / LLM|Product management|Agents IA|n8n / Automatisation|RAG|Compétences relationnelles
- **Antoine Delamare** (`antoinedelamare`) — https://www.malt.fr/profile/antoinedelamare
  rate: 650 €/day, city: Paris, Disponibilité confirmée
  tagline: Développeur IA & Web3 - Rescue code IA & agents IA
  skills: Agents IA|Typescript|React.js|Solidity|Docker|Node.js
- **René Marceau** (`renemarceau`) — https://www.malt.fr/profile/renemarceau
  rate: 600 €/day, city: Paris, Disponibilité confirmée
  tagline: Développeur Full Stack IA | Python, React, LLM
  skills: LLM|RAG|n8n|Python|intelligence artificielle|Agents IA
- **Benjamin R.** (`benjaminrodriguez`) — https://www.malt.fr/profile/benjaminrodriguez
  rate: 850 €/day, city: Paris 16e Arrondissement
  tagline: Expert Produit, Revenue & Automatisation IA
  skills: Product Manager|Stripe|Marketplace|Automatisation|Agent IA|E-commerce
- **Zacharie L.** (`zachlamaziere`) — https://www.malt.fr/profile/zachlamaziere
  rate: 850 €/day, city: Rouen, rating: 4.6, reviews: (5)
  tagline: Architecte IT | Transformation
  skills: Architecture SI|LLM|Agent IA|RAG|Blockchain|Telecommunications
- **Marc Haussaire** (`marchaussaire`) — https://www.malt.fr/profile/marchaussaire
  rate: 680 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Senior Software & AI Engineer - Audit Architecture
  skills: intelligence artificielle|Agent IA|RGPD|Fullstack|Audit de sécurité|Optimisation Code et performance
- **Damien Launay** (`damienoh`) — https://www.malt.fr/profile/damienoh
  rate: 480 €/day, city: Paris
  tagline: Système Agentic - Architecture IA - Automatisation
  skills: Agent IA|n8n|Automatisation IA|Gestion de projet|Cybersécurité|Automatisation n8n
- **Kevin R.** (`kevinrodriguesbastos`) — https://www.malt.fr/profile/kevinrodriguesbastos
  rate: 250 €/day, city: Paris, Disponibilité confirmée
  tagline: Consultant Automatisation, No-Code & IA
  skills: Airtable|Bubble|Make|Agent IA|n8n|Branding
- **Roggy Quentin** (`roggyquentin`) — https://www.malt.fr/profile/roggyquentin
  rate: 650 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Expert Agents IA sur-mesure pour PME | LLM | RAG
  skills: Agents IA|Automatisation|LLM|API OpenAI|Claude API|Agent IA
- **Adrien Demaegdt** (`adriendemaegdt`) — https://www.malt.fr/profile/adriendemaegdt
  rate: 650 €/day, city: Paris, rating: 5, reviews: (5)
  tagline: Architecte Data & RAG | Automatisation IA
  skills: Python|RAG|Chatbot IA|Automatisation n8n|Agent IA|NLP
- **Dan Gheorghiu** (`dangheorghiu`) — https://www.malt.fr/profile/dangheorghiu
  rate: 575 €/day, city: Grenoble
  tagline: AI / Java Architect | LLM Agents| Automation| RAG
  skills: Java Spring Boot|Intégration IA|Agent IA|AI Automation|RAG|BPMN
- **Cartier Antoine** (`cartierantoine`) — https://www.malt.fr/profile/cartierantoine
  rate: 450 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Automatisation IA - Agent IA | n8n | Make
  skills: Automatisation des tâches|Automatisation IA|Agent IA|n8n|Automatisation n8n|Make (Integromat)
- **Marc Miller** (`marcmiller`) — https://www.malt.fr/profile/marcmiller
  rate: 623 €/day, city: Paris
  tagline: Marketing digital - Agent IA & automatisation
  skills: Marketing digital|intelligence artificielle|Agent IA|Automatisation|Stratégie webmarketing|Gestion de projet
- **Yasmine T.** (`yasminetabet1`) — https://www.malt.fr/profile/yasminetabet1
  rate: 900 €/day, city: Paris
  tagline: AI Product Consultant | Agents & Automatisation
  skills: LLM|Prompt engineering|Automatisation IA|Product management|Agent IA|Méthode agile
- **Karl Lameynardie** (`karllameynardie`) — https://www.malt.fr/profile/karllameynardie
  rate: 550 €/day, city: Cannes, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Agents IA | Applications métiers | Full Stack Dev
  skills: Chatbot IA|Automatisation IA|Agent IA|Application métier|Développement full-stack|Gestion de projet
- **Natalya A.** (`natalyaalami`) — https://www.malt.fr/profile/natalyaalami
  rate: 555 €/day, city: Champs-sur-Marne
  tagline: Conception de solutions d'automatisation & IA
  skills: Automatisation n8n|Vibe coding|Agent IA|Automatisation IA|HTML5|CSS3
- **Constantin De La Roche** (`constantindelaroche`) — https://www.malt.fr/profile/constantindelaroche
  rate: 450 €/day, city: Toulouse, Disponibilité confirmée
  tagline: Developer Ruby on Rails - Python | DevOps | Senior
  skills: Création de sites web|Ruby on Rails|SAAS|Claude|Agent IA|Django
- **Thibaut Regerat** (`thibautregerat`) — https://www.malt.fr/profile/thibautregerat
  rate: 900 €/day, city: Paris
  tagline: Consultant IA
  skills: Agents IA|Audit|Intégration|LLM|Python|Flutter
- **Sylvain Chastang** (`sylvainchastang`) — https://www.malt.fr/profile/sylvainchastang
  rate: 500 €/day, Disponibilité confirmée
  tagline: Ingénieur IA — Intégration LLM, agents métier & au
  skills: Automatisation|LLM|RAG|Agent IA|n8n|CRM
- **Thomas Comes** (`thomascomes`) — https://www.malt.fr/profile/thomascomes
  rate: 800 €/day, city: Bordeaux, Supermalter
  tagline: Tech lead produit Rails & IA — POC → prod
  skills: Ruby on Rails|AI Agents|Architecture SI|Tech Lead|Gestion de produit
- **Nicolas Conte** (`nicolasconte`) — https://www.malt.fr/profile/nicolasconte
  rate: 650 €/day, city: Toulouse
  tagline: Product Manager - Product Owner
  skills: Méthode agile|intelligence artificielle|product manager|Agent IA|IA générative|Gestion de projet
- **Lahcen E.** (`lahcenezzahed`) — https://www.malt.fr/profile/lahcenezzahed
  rate: 650 €/day, city: Paris
  tagline: Tech Lead Data | SQL | Java
  skills: Databricks SQL|JavaScript|Java|Architecture SI|Agent IA|HTML5
- **Thomas Calmettes** (`thomascalmettes`) — https://www.malt.fr/profile/thomascalmettes
  rate: 600 €/day, city: Toulouse
  tagline: Développeur Web
  skills: n8n|Wordpress|Agent IA|Chatbot IA|Intégration IA|Automatisation IA
- **Théo Geniesse** (`theogeniesse`) — https://www.malt.fr/profile/theogeniesse
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: Applications IA & Automatisation sur mesure | B2B
  skills: n8n|Agent IA|Automatisation des processus métiers|Make|Outbound Marketing|Business development
- **Samy Jemaï** (`samyjemai`) — https://www.malt.fr/profile/samyjemai
  rate: 930 €/day, city: Paris, Supermalter
  tagline: Lead Product Manager - AI, Design System, Adoption
  skills: Design System|Product management|Product Discovery|Management de l'innovation|Agent IA|Gestion de projet
- **Pierre Bertrand Borel** (`pierrebertrandborel`) — https://www.malt.fr/profile/pierrebertrandborel
  rate: 650 €/day, city: Lyon
  tagline: Software Engineer Java/Node.js
  skills: Java|Node.js|Lead Developer|IA générative|Agent IA|JavaScript
- **Jalal Bricha** (`jalalbricha`) — https://www.malt.fr/profile/jalalbricha
  rate: 750 €/day, city: Paris
  tagline: Product Owner IA / Data
  skills: Agent IA|Product management|IA et analyse de données|ServiceNow|Veeva CRM|AMOA
- **Defraire Flavien** (`defraireflavien`) — https://www.malt.fr/profile/defraireflavien
  rate: 500 €/day, city: Laval
  tagline: Consultant Intégration IA & Automatisation
  skills: intelligence artificielle|Automatisation IA|Agent IA|Prompt engineering|Intégration API|Marketing
- **Stéphane Chaunard** (`stephanechaunard`) — https://www.malt.fr/profile/stephanechaunard
  rate: 350 €/day, city: Toulouse, rating: 5, reviews: (6)
  tagline: Consultant & Formateur IA
  skills: intelligence artificielle|Automatisation IA|Agent IA|Formation IA|Audit IA|Solidity
- **Ali K.** (`alikorsi1`) — https://www.malt.fr/profile/alikorsi1
  rate: 800 €/day, city: Paris
  tagline: Splunk Architect
  skills: Agent IA|Architecture SI|Splunk AWS Ansible Teraform Security|Cybersécurité|Data Security|Splunk
- **Amaury Leproux** (`amauryleproux2`) — https://www.malt.fr/profile/amauryleproux2
  rate: 600 €/day, city: Le Mans, Disponibilité confirmée
  tagline: Développeur IA · Agents autonomes & automatisation
  skills: intelligence artificielle|Agent IA|Développement d'agents IA|Automatisation IA|Chatbot IA|HTML5
- **Benjamin F.** (`benjaminfernandes`) — https://www.malt.fr/profile/benjaminfernandes
  rate: 700 €/day, city: Beauvais, rating: 5, reviews: (1)
  tagline: AI & Automation Engineer | Fullstack Senior
  skills: Agents IA|RAG|n8n|Sylius|Symfony|MCP
- **Arnaud Q.** (`arnaudquintin`) — https://www.malt.fr/profile/arnaudquintin
  rate: 950 €/day, city: Paris, Disponibilité confirmée
  tagline: IA & Transformation PME | Stratégie | Adoption
  skills: intelligence artificielle|AI Agent|Conduite du changement|transformation|Stratégie d'entreprise|Management d'équipe
- **Louis D.** (`louisdesbourdes`) — https://www.malt.fr/profile/louisdesbourdes
  rate: 600 €/day, city: Tours
  tagline: Consultant IA & Automatisation Processus
  skills: Consultant IA|intelligence artificielle|Automatisation IA|Agents IA|Gestion de projet|Business analysis
- **Léa B.** (`leabiette`) — https://www.malt.fr/profile/leabiette
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: Senior SEA & Media Buyer | Hospitality & Tourism
  skills: Audit SEA|Paid Media|LLM & Agents IA|Stratégie webmarketing|SEA|Google AdWords
- **Jessy Bonnotte** (`jessybonnotte2`) — https://www.malt.fr/profile/jessybonnotte2
  rate: 500 €/day, city: Montpellier
  tagline: AI Engineer | Mobile & full-stack
  skills: AI Agents|Application Mobile|LLM|Fullstack|IA|KMM
- **Rémy Fertin** (`remyfertin`) — https://www.malt.fr/profile/remyfertin
  rate: 600 €/day, city: Lille, rating: 5, reviews: (1)
  tagline: Automatisation IA & agents métier pour PME
  skills: IA générative|intelligence artificielle|Agent IA|Automatisation IA|Automatisation|Agents IA
- **Paul Jeandel** (`pauljeandel`) — https://www.malt.fr/profile/pauljeandel
  rate: 550 €/day, city: Marseille
  tagline: Architecte IA | Expert Claude, Claude Code & MCP
  skills: Architecture IA|Claude|Claude Code|Agent IA|Automatisation IA|Anthropic
- **Enguerrand Boulnois** (`enguerrandboulnois1`) — https://www.malt.fr/profile/enguerrandboulnois1
  rate: 550 €/day, city: Aix-en-Provence
  tagline: Conseil Management, Optimisation processus et IA
  skills: Agents IA|intelligence artificielle|IA et analyse de données|Automatisation IA|Conseil en management|Gestion de projet
- **Deborah David** (`deborahdavid`) — https://www.malt.fr/profile/deborahdavid
  rate: 850 €/day, city: Paris
  tagline: AI Product Director
  skills: AI Product Management|Guardrails et évaluation d'agents|Go-to-Market (GTM) Strategy|Agentic AI|Priorisation (RICE, MosCow, ...)|Product Market Fit
- **Pierre Goux** (`pierregoux`) — https://www.malt.fr/profile/pierregoux
  rate: 750 €/day, city: Rennes, rating: 5, reviews: (12)
  tagline: Consultant adoption IA — Équipes Produit
  skills: Automatisation IA|Agent IA|Product management|IA générative|Stratégie de conduite du changement
- **Alexandre Talon** (`nocode`) — https://www.malt.fr/profile/nocode
  rate: 600 €/day, city: Paris, rating: 5, reviews: (2), Disponibilité confirmée
  tagline: Expert NoCode for Good / IA / Vibe coding
  skills: Vibe coding|Agent IA|Lovable|Cursor|Claude Code|Entrepreneuriat social
- **Fatma Aroua** (`fatmaaroua`) — https://www.malt.fr/profile/fatmaaroua
  rate: 520 €/day, city: Paris, rating: 5, reviews: (1)
  tagline: Senior Product Designer · B2C B2B · Design System
  skills: Product design|User Experience Design|Design System|B2B SaaS|AI Agents|User Interface Design
- **Stéphane L.** (`stephaneleleu`) — https://www.malt.fr/profile/stephaneleleu
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: AI & Automation Engineer — Agents IA, APIs & Pytho
  skills: Python|API REST|Agent IA|Automatisation|intelligence artificielle|LLM
- **Yoann Chevallier** (`yoannchevallier`) — https://www.malt.fr/profile/yoannchevallier
  rate: 850 €/day, city: Paris 12e Arrondissement
  tagline: Consultant Agents IA & Automatisation de Process
  skills: intelligence artificielle|Agent IA|Automatisation|Automatisation IA|Chatbot IA|Lean management
- **Colin Blain** (`colinblain`) — https://www.malt.fr/profile/colinblain
  rate: 300 €/day, city: Lyon, rating: 5, reviews: (4)
  tagline: Automatisation Make/Zapier
  skills: Make (Integromat)|Automatisation Zapier|ChatGPT|Notion|Agent IA|Automatisation Make
- **Amin L.** (`aminelounis`) — https://www.malt.fr/profile/aminelounis
  rate: 650 €/day, city: Paris
  tagline: Legal Operations & IA juridique / LegalTech
  skills: Legal Operations|IA Act|Contract Lifecycle Management (CLM)|legaltech|Agent IA|Animation de cérémonies Agile
- **Eric Mahuet** (`ericmahuet`) — https://www.malt.fr/profile/ericmahuet
  rate: 550 €/day, city: Toulouse
  tagline: Consultant IA & Architecture - Tech Lead
  skills: Agent IA|LLM|Langchain|CrewAI|RAG|LangGraph
- **Marina Cormerais** (`marinacormerais`) — https://www.malt.fr/profile/marinacormerais
  rate: 500 €/day, city: Nantes
  tagline: Créatrice d'Agent IA n8n
  skills: Automatisation IA|n8n|React|No code|Agents IA|Développement d'interface Front End
- **Maaike C.** (`maaikecoppens`) — https://www.malt.fr/profile/maaikecoppens
  rate: 750 €/day, city: Montpellier, rating: 5, reviews: (5)
  tagline: Experte Product & IA Conversationnel
  skills: IA générative|IA conversationnelle|IA et analyse de données|AI Product Management|Agents IA|Product Strategy
- **Axel Chevenement Miranda** (`axelchevenementmiranda`) — https://www.malt.fr/profile/axelchevenementmiranda
  rate: 600 €/day, city: Paris
  tagline: Chef de projet IA & Automation expert
  skills: Stratégie webmarketing|Analyse de données|IA et analyse de données|Agent IA|Automatisation|Marketing digital
- **Irvana Popat** (`irvanapopat`) — https://www.malt.fr/profile/irvanapopat
  rate: 450 €/day, city: Paris, Disponibilité confirmée
  tagline: No-Code / Low-Code | Automatisation & Agents IA
  skills: Automatisation|Agent IA|Microsoft Copilot|Claude|AI Builder|Bubble
- **Jonas Pranio** (`jonaspranio`) — https://www.malt.fr/profile/jonaspranio
  rate: 500 €/day, city: Lille
  tagline: Expert Marketing Digital | Growth Marketing
  skills: Automatisation|Agents IA|Meta Ads|Google Ads|Shopify|Acquisition trafic
- **Mahmoud Bengounia** (`mahmoudbengounia`) — https://www.malt.fr/profile/mahmoudbengounia
  rate: 460 €/day, city: Lille
  tagline: Data & AI Engineer
  skills: Microsoft Power BI|Python|Agent IA|RAG|LLMs|SQL
- **Fernandez Jimmy** (`fernandezjimmy`) — https://www.malt.fr/profile/fernandezjimmy
  rate: 350 €/day, city: Montpellier
  tagline: Développeur IA | Agents IA, Automatisation, SaaS
  skills: Développeur IA|Agent IA|Automatisation|Python|React.js|Programmation Python
- **Baptiste Donati** (`baptistedonati`) — https://www.malt.fr/profile/baptistedonati
  rate: 200 €/day, city: Nantes, rating: 5, reviews: (1)
  tagline: Développeur Web & IA | Sites et Apps sur mesure
  skills: site internet|Agent IA|E-commerce|intelligence artificielle|Développeur IA|Wordpress
- **Ilham E.** (`ilhamechemmakhilham`) — https://www.malt.fr/profile/ilhamechemmakhilham
  rate: 400 €/day, city: Melesse
  tagline: Développeuse Full-Stack & IA — Chatbots, Agents vo
  skills: Agent vocal IA (Voicebot)|Chatbot IA|Développement Full-Stack|Automatisation n8n|Programmation Back-end|Programmation front-end
- **Leo Bourrel** (`leobourrel`) — https://www.malt.fr/profile/leobourrel
  rate: 700 €/day, city: Lyon, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: AI Engineer I LLM - RAG - Agents
  skills: Agent IA|Computer Vision|NLP|LLM|Data science|TensorFlow
- **Hatim Rahama** (`timoux44`) — https://www.malt.fr/profile/timoux44
  rate: 750 €/day, city: Nantes
  tagline: Conseil & Transformation IA · Manager Data & GenAI
  skills: IA générative|Direction de programme|Agent IA|Data visualisation|Conduite du changement|Scikit-learn
- **Nathan A.** (`nathanamar`) — https://www.malt.fr/profile/nathanamar
  rate: 800 €/day, city: Levallois-Perret
  tagline: Consultant & Formateur IA | Automatisation | Agent
  skills: ChatGPT|Formation IA|Automatisation|Agent IA|n8n|SQL
- **Nabil Gharbi** (`nabilgharbi`) — https://www.malt.fr/profile/nabilgharbi
  rate: 450 €/day, city: Lyon
  tagline: Développement solution IA, Web et application
  skills: intelligence artificielle|Développement Back-End|Développement Front-End|Machine learning|Agent IA|Node.js
- **Santiago Patino Serna By Godi.ai** (`santiagopatinoserna`) — https://www.malt.fr/profile/santiagopatinoserna
  rate: 550 €/day, city: Paris
  tagline: Agent IA, Automatisation, RAG, LLM, Data Scientist
  skills: Agents IA|Stratégie IA|Automatisation|RAG|LLM|Generative AI
- **Axel M.** (`axelmatano`) — https://www.malt.fr/profile/axelmatano
  rate: 385 €/day, city: Annecy
  tagline: Media Buyer, Google Ads et Facebook Ads
  skills: Facebook Ads|Google AdWords|Automatisation IA|Agent IA|intelligence artificielle|Marketing
- **Antonin Lebas** (`antoninlebas`) — https://www.malt.fr/profile/antoninlebas
  rate: 195 €/day, city: Nantes, Disponibilité confirmée
  tagline: Expert Automatisation IA | n8n, Make, Next.js
  skills: Automatisation|n8n|Agent IA|Next.js|intelligence artificielle|E-commerce
- **Patrice Amande** (`patriceamande`) — https://www.malt.fr/profile/patriceamande
  rate: 800 €/day, city: Paris
  tagline: Consultant & Formateur IA
  skills: Agents IA|Chatbots|Prospection B2B|Automatisation Marketing|Génération de leads|Rédaction web
- **Abigael Moghoa Mbagho** (`abigaelmoghoambagho`) — https://www.malt.fr/profile/abigaelmoghoambagho
  rate: 300 €/day, city: Salon-de-Provence
  tagline: Marketing et communication
  skills: Agent IA|IA générative|Marketing digital|Automatisation|relation client|Stratégie de communication
- **Driss S.** (`drisssaidani`) — https://www.malt.fr/profile/drisssaidani
  rate: 500 €/day, city: Paris
  tagline: Agent IA | Automatisation de votre entreprise
  skills: Landing page|Application web|Agent IA|Création de site web|Application Mobile|Développement d'interface Front End
- **Anastasia K.** (`anastasiakryukova`) — https://www.malt.fr/profile/anastasiakryukova
  rate: 650 €/day, city: Paris
  tagline: Full-Stack AI Engineer | Agents IA, React & Python
  skills: Python|Agent IA|Fast API|React.js|LLM|Node.js

---

## Term 4: "Claude Code"

- Search URL attempted: https://www.malt.fr/s?q=Claude%20Code
- Search-facet snapshot: **NOT ACHIEVABLE this session** — redirected to the signup wall (`who-are-you?redirect=/s?q=Claude+Code`). See platform finding above.

- Matching tag: **NO TAG FOUND — tag-page quota (up to ~100-300+ profiles) not achievable for this term.**
  Searched the full 1,144-tag directory (https://www.malt.fr/freelancers/tags) for "claude", "code", "coding assistant", "ai coding", "harness", "cli", "anthropic", "model context" — no tag named "Claude Code", "Claude", or anything closely synonymous exists. Closest candidates surfaced by the keyword scan were `chatgpt`, `llm`, `openai`, `rag`, `Xcode`, `Codeigniter`, `Low-code`, `No code` — none of these is a genuine semantic match for "Claude Code" (Anthropic's specific CLI coding agent product), so per instructions no substitution was made. This is itself a finding: as of this recon date, "Claude Code" has not yet earned its own Malt tag, even though the term appears very frequently as a *skill* inside other profiles' skill lists (see below) — i.e. there is real supply-side adoption/mention of Claude Code, but Malt's taxonomy team has not (yet) promoted it to a first-class tag the way it did `mcp`, `ai-agent`, `openai`, and `langchain` (all created 2025-11 through 2026-04 per the reference recon's ObjectId-decode).

### Indirect signal — "Claude Code" as a skill string within the mcp/ai-agent tag collections above

Within the two tag collections already gathered above (mcp: 462 profiles, ai-agent: 232 profiles), 51 unique profiles explicitly list "Claude Code" as a skill tag or in their headline (42 hits in the mcp pool, 10 hits in the ai-agent pool, overlap dedupe applied). These are listed here as the closest available substitute for a dedicated Claude Code supply signal:

- **Abdelrhany Medjaheri** (`abdel`) — https://www.malt.fr/profile/abdel
  rate: 650 €/day, city: Paris
  tagline: Développeur Fullstack orienté Produit | IA & Agent
  skills: Fullstack|Agent IA|Claude Code|Mastra|LangFuse|TailwindCSS
- **Abdellah Bourbia** (`abdellahbourbia`) — https://www.malt.fr/profile/abdellahbourbia
  rate: 400 €/day, city: Toulouse
  tagline: Développeur .NET / React | Agents IA & Claude Code
  skills: .NET|JavaScript|Claude Code|IA générative|MCP|Java
- **Fathi Sehla** (`agentclaudemarketing`) — https://www.malt.fr/profile/agentclaudemarketing
  rate: 800 €/day, city: Nantes, rating: 4.7, reviews: (8)
  tagline: Formateur IA & Claude Code en entreprise
  skills: Agents IA|AI Automation|Claude Code|Formation professionnelle|Formation en entreprise|Growth B2B
- **Alexandre A.** (`alexandreayari`) — https://www.malt.fr/profile/alexandreayari
  rate: 800 €/day, city: Paris, rating: 5, reviews: (2)
  tagline: Senior AI Engineer | LLMs · Agents · Claude Code
  skills: Python|ChatGPT|IA générative|Agent IA|Claude Code|SQL
- **Alexandre Chaimbault** (`alexandrechaimbault`) — https://www.malt.fr/profile/alexandrechaimbault
  rate: 450 €/day, city: Marseille, rating: 5, reviews: (1), Disponibilité confirmée
  tagline: Builder Web & Formateur IA | Claude Code | MCP
  skills: Création de sites web|Claude Code|Agent IA|MCP|SEO|Model Context Protocol
- **Alexandre Devaux** (`alexandredevaux`) — https://www.malt.fr/profile/alexandredevaux
  rate: 610 €/day, city: Béziers, Disponibilité confirmée
  tagline: Lead Dev Full-Stack TS · IA agentique (MCP)
  skills: Claude Code|Amazon Web Services|NestJs|Next.js|MongoDB|Typescript
- **Alexandre Hernandez** (`alexandrehernandez5`) — https://www.malt.fr/profile/alexandrehernandez5
  rate: 400 €/day, city: Lyon
  tagline: Développeur Full Stack & IA Agentique - Web/Mobile
  skills: React.js|Next.js|Flutter|Node.js|Claude Code|Gaming
- **Alexandre Pinhas** (`alexandrepinhas`) — https://www.malt.fr/profile/alexandrepinhas
  rate: 525 €/day, city: Paris, rating: 5, reviews: (11), Supermalter
  tagline: Agent IA | Automation n8n | Claude Code
  skills: Agent IA|Automatisation|Product Strategy|Change and Transformation Management|Claude Code|ChatGPT
- **Asma D.** (`asmadjedid`) — https://www.malt.fr/profile/asmadjedid
  rate: 800 €/day, city: Paris
  tagline: Consultante IA
  skills: Agent IA|Claude Code|Automatisation|Conseil|Gestion de projet|Méthode agile
- **Bruno Soulez** (`brunosoulez`) — https://www.malt.fr/profile/brunosoulez
  rate: 835 €/day, city: Paris, Supermalter
  tagline: Développeur Senior — Claude Code & IA
  skills: Efficacité opérationnelle|intelligence artificielle|Claude Code|Node.js|Application Mobile|Coding Experience
- **Carl Haddad** (`carlhaddad`) — https://www.malt.fr/profile/carlhaddad
  rate: 450 €/day, city: Paris
  tagline: Automatisation IA - Agent IA | n8n | Claude Code
  skills: n8n|Claude Code|Agent IA|Analyse des besoins|RAG
- **Corentin Billo** (`corentinbillo`) — https://www.malt.fr/profile/corentinbillo
  rate: 500 €/day, city: Paris
  tagline: Software Engineer – Financial Services
  skills: Claude Code|JAVA/JEE|Python|COBOL|Gestion de projet
- **Dan Magier** (`danmagier`) — https://www.malt.fr/profile/danmagier
  rate: 790 €/day, city: Paris
  tagline: Solution Architect, Tech Lead & Product Builder
  skills: Claude Code|MCP|IA Agentique|Software Craftsmanship|DevOps|Java
- **Davy A.** (`davyabderrahman`) — https://www.malt.fr/profile/davyabderrahman
  rate: 590 €/day, city: Mâcon, Disponibilité confirmée
  tagline: Développeur IA + DevOps
  skills: pyton|intelligence artificielle|Claude Code|DevOps|Chatbot IA|Architecture logicielle
- **Debanjan Mazumdar** (`debanjanmazumdar`) — https://www.malt.fr/profile/debanjanmazumdar
  rate: 600 €/day, city: Paris
  tagline: Automatisation IA | Ingénieur GTM | Claude Code
  skills: Automatisation|CRM|AI Automation|Claude Code|Go-to-Market (GTM) Strategy|intelligence artificielle
- **Denis Jaffré** (`denisjaffre`) — https://www.malt.fr/profile/denisjaffre
  rate: 600 €/day, city: Versailles
  tagline: Data Engineer | Du besoin métier à la mise en prod
  skills: Python|SQL|Amazon Web Services|PostgreSQL|Claude Code|Intégration de données (ETL, ELT et entreposage de données)
- **Dhan K.** (`duhankoyuncu`) — https://www.malt.fr/profile/duhankoyuncu
  rate: 750 €/day, city: Paris
  tagline: Expert IA en production | Co-fondateur SaaS
  skills: Machine learning|Customer Journey|Generative AI|Generative Design|Claude Code|Revit Architecture
- **Ernest A.** (`ernestatem`) — https://www.malt.fr/profile/ernestatem
  rate: 380 €/day, city: Nantes, rating: 4.7, reviews: (3)
  tagline: Automatisation & Agents IA | n8n
  skills: Automatisation des tâches|n8n|Agent IA|Claude Code|Claude API|LLM
- **Fabien Bousquet** (`fabienbousquet`) — https://www.malt.fr/profile/fabienbousquet
  rate: 580 €/day, city: Paris
  tagline: Expert Claude Code | CTO IA hands-on | Apps IA
  skills: Claude Code|Claude|Agent IA|IA générative|CTO|JavaScript
- **Félix Bayart** (`felixbayart`) — https://www.malt.fr/profile/felixbayart
  rate: 800 €/day, city: Paris
  tagline: Fractional CTO - Développeur Full Stack - IA & LLM
  skills: CTO|Fullstack|intelligence artificielle|Claude Code|Node.js|React.js
- **François Kerjean** (`francoiskerjean`) — https://www.malt.fr/profile/francoiskerjean
  rate: 530 €/day, city: Brest
  tagline: AI Engineer & AEO | Claude Code
  skills: AEO|GEO|LLM|SEO|Schema.org|Model Context Protocol
- **Gauthier N.** (`gauthiernadaud1`) — https://www.malt.fr/profile/gauthiernadaud1
  rate: 1 000 €/day, city: Paris
  tagline: Coach Produit & Transformation IA xFounder @Smiirl
  skills: Product Strategy|Start-up|Business model|Intrapreneuriat|Claude Code
- **Gauvain Thery** (`gauvainthery`) — https://www.malt.fr/profile/gauvainthery
  rate: 650 €/day, city: Lorient, Disponibilité confirmée
  tagline: Consultant IA | Claude | Claude Code
  skills: intelligence artificielle|Automatisation|Agent IA|Claude|Développement web|intelligence artificielle
- **Hassan H.** (`hassanhouaiss`) — https://www.malt.fr/profile/hassanhouaiss
  rate: 750 €/day, city: Paris, rating: 5, reviews: (1), Supermalter, Disponibilité confirmée
  tagline: Automatisation & IA | Claude, n8n, Make, Agents IA
  skills: Automatisation IA|n8n automatisation|Claude Code|Claude Cowork|Agents IA|Anthropic
- **Illshaad B.** (`illshaadbudureea`) — https://www.malt.fr/profile/illshaadbudureea
  rate: 500 €/day, city: Paris
  tagline: AI Product Builder
  skills: Expert Xano|Intégration d'une API externe|Claude Code|JavaScript|Airtable|Weweb
- **Jad Douillet** (`jaddouillet`) — https://www.malt.fr/profile/jaddouillet
  rate: 250 €/day, city: Paris
  tagline: AI Automation Engineer | AI Agents | Claude Code
  skills: ai development|Chatbot Development|Workflow automation|Prompt engineering|AI Content Writing|Traitement automatique des langues (NLP)
- **Jeffrey O.** (`jeffreyondet`) — https://www.malt.fr/profile/jeffreyondet
  rate: 500 €/day, city: Paris
  tagline: AI Product Builder - Agents IA · Claude Code · MVP
  skills: intelligence artificielle|Automatisation|Supabase|Claude Code|Agents IA|Chatbot IA
- **Julien Cornille** (`juliencornille`) — https://www.malt.fr/profile/juliencornille
  rate: 820 €/day, city: Paris
  tagline: Tech Lead Fullstack Java / Next.js | VibeCoding CC
  skills: Java|Kubernetes|Spring boot|Agent IA|Claude Code|Angular
- **Julien Vander Woerd** (`julienvanderwoerd`) — https://www.malt.fr/profile/julienvanderwoerd
  rate: 500 €/day, city: Plumelec, Disponibilité confirmée
  tagline: Product Designer - Figma Expert - UX/UI Designer
  skills: Figma|Product design|User Research|Design System|Claude Code|User Experience (UX)
- **Kévin Bagot** (`kevinbagot`) — https://www.malt.fr/profile/kevinbagot
  rate: 450 €/day, city: Paris
  tagline: Product Engineer
  skills: Typescript|Vue.js|Nuxt.js|Claude Code|MCP|Application Mobile
- **Khalifa T.** (`khalifatambadou`) — https://www.malt.fr/profile/khalifatambadou
  rate: 750 €/day, city: Paris
  tagline: AI Engineer LLM & RAG | Claude Code, NestJS, Next.
  skills: NestJs|Next.js|Typescript|Angular|Claude Code|Développement de services Backend
- **Marc P.** (`marcptk`) — https://www.malt.fr/profile/marcptk
  rate: 500 €/day, city: Morlaix, rating: 5, reviews: (13), Disponibilité confirmée
  tagline: Dev | JS | Claude | CTO
  skills: Développeur SaaS|Refactoring|refonte site internet|Claude Code|14 ans d'expérience|Typescript
- **Martin Ratinaud** (`martinratinaud`) — https://www.malt.fr/profile/martinratinaud
  rate: 1 500 €/day, city: Paris, Supermalter, Disponibilité confirmée
  tagline: Fractional Head of AI / CTO
  skills: React.js|Next.js|Claude Code|Agents IA|Formation|MongoDB
- **Mehdi D.** (`mehdiderradji`) — https://www.malt.fr/profile/mehdiderradji
  rate: 290 €/day, city: Le Havre
  tagline: Stack IA pour Solo Founder/Sales Team & Lead Gen
  skills: Automatisation IA|Automatisation des processus métiers|Automatisation Marketing|AI Agents|Prompt engineering|Claude Code
- **Michael Petit** (`michaelpetit`) — https://www.malt.fr/profile/michaelpetit
  rate: 590 €/day, city: Angers, rating: 5, reviews: (35), Disponibilité confirmée
  tagline: Développeur Fullstack Senior | Laravel & Angular
  skills: Laravel|Angular|Claude Code|Formation|Développement full-stack|API
- **Alexandre Talon** (`nocode`) — https://www.malt.fr/profile/nocode
  rate: 600 €/day, city: Paris, rating: 5, reviews: (2), Disponibilité confirmée
  tagline: Expert NoCode for Good / IA / Vibe coding
  skills: Vibe coding|Agent IA|Lovable|Cursor|Claude Code|Entrepreneuriat social
- **Paul Jeandel** (`pauljeandel`) — https://www.malt.fr/profile/pauljeandel
  rate: 550 €/day, city: Marseille
  tagline: Architecte IA | Expert Claude, Claude Code & MCP
  skills: Architecture IA|Claude|Claude Code|Agent IA|Automatisation IA|Anthropic
- **Pierre Rondeau** (`pierrerondeau`) — https://www.malt.fr/profile/pierrerondeau
  rate: 457 €/day, city: Nantes, rating: 5, reviews: (5), Disponibilité confirmée
  tagline: Claude | Automatisation IA | Claude Code
  skills: n8n|IA générative|Automatisation IA|Prompt engineering|Claude|intelligence artificielle
- **Rémy Cariou** (`remycariou`) — https://www.malt.fr/profile/remycariou
  rate: 750 €/day, city: Orange
  tagline: Développeur AI-Augmented · Python/Django + Claude
  skills: Django|Gestion de projet|SQL|Python|Claude Code|PL/SQL
- **Salim Omrani** (`salimomrani`) — https://www.malt.fr/profile/salimomrani
  rate: 550 €/day, city: Saint-Cloud
  tagline: Developer Fullstack | Expert Java, Angular & IA
  skills: Angular|Spring boot|Spring AI|Claude Code|RAG|AngularJS
- **Sébastien Kouadio** (`sebastienkouadio`) — https://www.malt.fr/profile/sebastienkouadio
  rate: 450 €/day, city: Lille
  tagline: Consultant Freelance IA & Automatisation
  skills: N8N|MCP|LLM|MAO|Montage vidéo|Claude Code
- **Samuel Kauffmann** (`skauffmann`) — https://www.malt.fr/profile/skauffmann
  rate: 800 €/day, city: Paris
  tagline: Fullstack Software Engineer + IA React TypeScript
  skills: intelligence artificielle|Claude Code|AI Agent|Typescript|Next.js|React Native
- **Solène D.** (`solenedaligny`) — https://www.malt.fr/profile/solenedaligny
  rate: 640 €/day, city: Paris
  tagline: Product Designer IA & No-code – Brand systems
  skills: Branding|Claude Code|Notion|No code|Agent IA|UX/UI
- **Soulemane Sidibe** (`soulemanesidibe`) — https://www.malt.fr/profile/soulemanesidibe
  rate: 450 €/day, city: Paris
  tagline: Consultant IA appliquée & Automatisation
  skills: Claude Code|Automatisation IA|React Native|Supabase|Gemini|HTML5
- **Steven O.** (`stevenontivero1`) — https://www.malt.fr/profile/stevenontivero1
  rate: 300 €/day, city: Aix-en-Provence, Disponibilité confirmée
  tagline: IA • Automatisation • Développement sur mesure
  skills: intelligence artificielle|ChatGPT|Claude Code|Automatisation|Automatisation IA|Agent IA
- **Taamma Kemil** (`taammakemil`) — https://www.malt.fr/profile/taammakemil
  rate: 550 €/day, city: Paris
  tagline: Expert IA, agents et automatisations (Claude Code)
  skills: Claude Code|Claude Cowork|Claude|Agent IA|MVP|Documentation pour les investisseurs
- **Victor Grandchamp** (`victorgrandch`) — https://www.malt.fr/profile/victorgrandch
  rate: 500 €/day, city: Bordeaux
  tagline: Automatisation Ops & Agents IA | n8n · SalesOps
  skills: Agent IA|Automatisation IA|Automatisation n8n|Claude Code|Prompt engineering|Make
- **Vivien Perrelle** (`vivienperrelle`) — https://www.malt.fr/profile/vivienperrelle
  rate: 500 €/day, city: Lyon, rating: 5, reviews: (3), Disponibilité confirmée
  tagline: Développeur IA | Expert Agents IA & Formateur
  skills: Artificial Intelligence (AI)|Claude Code|Claude|Agent IA|Formateur IA|Retrieval Augmented Generation
- **Walid M.** (`walidmecheri`) — https://www.malt.fr/profile/walidmecheri
  rate: 450 €/day, city: Paris
  tagline: Product Builder IA, no-code et automatisation
  skills: Make|n8n|Power Automate|Claude Code|Agent IA|jQuery
- **Yacine Rouizi** (`yacinerouizi1`) — https://www.malt.fr/profile/yacinerouizi1
  rate: 400 €/day, city: Paris, rating: 4.8, reviews: (4), Disponibilité confirmée
  tagline: Automatisation & Agent IA | n8n | MCP | RAG
  skills: n8n|Automatisation|Agent IA|Automatisation IA|Claude Code|Machine Learning & Deep Learning
- **Yohan F.** (`yohanfleury`) — https://www.malt.fr/profile/yohanfleury
  rate: 500 €/day, city: Paris
  tagline: Développeur React Native (Expo) - Claude Code
  skills: React Native|Typescript|Expo|React.js|Claude Code|redux

---

## Collection summary

| Term | Search facets (24-cap) | Tag matched | Tag page profiles collected |
|---|---|---|---|
| MCP server | 24 cards + full facet panel | `mcp` (shared w/ Term 2) | 462 unique |
| Model Context Protocol | Blocked (signup wall) | `mcp` (same tag as Term 1, reused) | 462 unique (see Term 1) |
| AI agent development | Blocked (signup wall) | `ai-agent` | 232 unique (partial — pagination not exhausted) |
| Claude Code | Blocked (signup wall) | None found | 0 (no tag); 51 indirect skill-mentions surfaced from other tag pools |

Total distinct profile records collected across this file: 462 (mcp) + 232 (ai-agent, only 24 overlap with mcp pool were kept in
their own section for completeness) = collected and written below. The Claude Code section above lists profiles already
counted in the mcp/ai-agent sections (cross-referenced, not double counted as new records).

## CAPTCHA/block events

No CAPTCHA or "Verify you are human" interstitial was encountered at any point. One tab (`tab-6`) was used throughout, per
instructions. The only block encountered was the `/s?q=` signup wall described above — a 302 redirect to
`https://www.malt.fr/who-are-you`, not a CAPTCHA, so the `CAPTCHA_BLOCKED:` protocol does not apply. `en.malt.fr` was not
visited this run (per instructions, www.malt.fr / www.malt.com only); www.malt.com was not tested (not needed — www.malt.fr
worked throughout for tag pages, which is where the actual data volume was collected).
