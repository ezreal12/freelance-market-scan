# Niche Candidate Discovery — Raw Data (§5)

Collected 2026-08-17, after Checkpoint 2. This file holds the co-occurrence tally and the
per-candidate demand/supply measurements for §5 niche discovery — the orchestrator-level analysis
step that reads `raw/upwork.md` and `raw/freelancer-com.md` together, per the skill's instruction
that the co-occurrence tally is the orchestrator's job, not a platform agent's. It was originally
worked in the session scratchpad and is copied here verbatim (numbers unchanged) so it has the same
permanent, diffable home as every other raw file in this scan, rather than living only in a
temporary/overwritable location.

---

## 1. Co-occurrence base

Built from all 150 Upwork job cards across the 5 real search terms (30 cards × 5 terms) in
`raw/upwork.md`, each card's "Skill tags" column. 10 cards already flagged as query-noise directly
in `raw/upwork.md` (5 in "MCP" — German-language jobs; 5 in "Model Context Protocol" — German-language
jobs plus one wireless/RF-engineering false positive) were excluded before tallying, leaving a
**140-card base**.

**Contamination check (§5.2):** term share of the 140-card base — AI agent framework 30/140 (21.4%),
Coding agent 30/140 (21.4%), MCP 25/140 (17.9%), MCP server 30/140 (21.4%), Model Context Protocol
25/140 (17.9%). No single term supplies more than 21.4% — well under the 50% contamination
threshold, so the base is not a description of one dominant term.

**Tag tally, 188 distinct tags across the 140-card base.** Tags relevant to candidate selection
(full band and its edges — the complete 188-tag list is mechanical and not reproduced in full here,
but every number below is a direct read from the same `Counter` pass over `raw/upwork.md`'s tag
columns):

### In the 3%-25% co-occurrence band

| Tag | n | Share | Disposition |
|---|---|---|---|
| AI Agent Development | 33 | 23.6% | **Excluded** — this is Upwork's own taxonomy label for Axis A as a whole, the same failure mode as the skill's own "AI Development bucket" cautionary tale. Not a new candidate. |
| API Integration | 20 | 14.3% | Excluded — generic implementation activity, not a distinct service niche |
| TypeScript | 19 | 13.6% | Excluded — tech-stack, not a niche |
| JavaScript | 18 | 12.9% | Excluded — tech-stack |
| **Claude** | 16 | 11.4% | **Selected as candidate 1** |
| Node.js | 13 | 9.3% | Excluded — tech-stack |
| AI Development | 13 | 9.3% | Excluded — generic AI-adjacent catch-all |
| Machine Learning | 11 | 7.9% | Excluded — generic, not specific to either axis |
| OpenAI API | 11 | 7.9% | Excluded — generic implementation activity |
| AI App Development | 11 | 7.9% | Excluded — generic catch-all |
| React | 11 | 7.9% | Excluded — tech-stack |
| PostgreSQL | 10 | 7.1% | Excluded — tech-stack |
| AI Model Integration | 9 | 6.4% | Excluded — generic implementation activity |
| **AI Bot** | 7 | 5.0% | **Selected as candidate 2** |
| API Testing | 6 | 4.3% | Excluded — generic technical activity |
| RESTful API | 6 | 4.3% | Excluded — tech-stack |
| Next.js | 6 | 4.3% | Excluded — tech-stack |
| REST API | 6 | 4.3% | Excluded — tech-stack |
| **LangChain** | 5 | 3.6% | **Selected as candidate 3** |
| MongoDB | 5 | 3.6% | Excluded — tech-stack |
| API Development | 5 | 3.6% | Excluded — generic technical activity |
| Back-End Development | 5 | 3.6% | Excluded — generic technical activity |
| PHP | 5 | 3.6% | Excluded — tech-stack |
| Java | 5 | 3.6% | Excluded — tech-stack |
| Automation | 5 | 3.6% | Excluded — too generic (spans both axes and far beyond) |
| **AI-Generated Code** | 5 | 3.6% | **Selected as candidate 4** (measured as "fix/audit AI-generated code" — see §3) |
| **Penetration Testing** | 5 | 3.6% | **Selected as candidate 5** (measured as "MCP/agent security audit" — see §3) |

### Above the 25% ceiling (category, not niche)

| Tag | n | Share |
|---|---|---|
| Python | 38 | 27.1% |
| Artificial Intelligence | 37 | 26.4% |

### Dropped at the 3% floor (top of the just-under list, logged per §5.3 so a reader can see what
was cut — all n=4/140=2.86%)

AI Chatbot, Database Architecture, Web Development, Full-Stack Development, Google Ads, ChatGPT API,
Application Integration, MySQL, HTML5, Deep Learning, Data Analysis, API, Amazon Web Services,
Supabase, Docker. None promoted — at n=4 the sampling noise is too large to trust a share this close
to the floor.

---

## 2. Per-candidate demand and supply

Each candidate was measured on Upwork (demand — headline + facets, same surface as the 5 main
terms) and Fiverr (supply — headline count, same surface as the 5 main terms), per §3's
per-candidate row. Freelancer.com demand was also pulled where a skill-tag match exists (clean
read) or via free-text (noted as loose where used). Reference-niche numbers for the gap-ratio
calculation are in `raw/upwork.md` (Upwork), `raw/fiverr.md` (Fiverr), and `raw/freelancer-com.md`
(Freelancer.com) — restated here only as the ratios actually used, not re-collected.

**Reference ratios (Upwork demand ÷ Fiverr supply) used for every gap calculation below:**
- python (mature): 2,523 ÷ 21,000 = **0.1201**
- claude_code (emerging): 1,158 ÷ 3,400 = **0.3406**

### Candidate 1 — Claude

- **Upwork:** https://www.upwork.com/nx/search/jobs/?q=Claude&sort=recency — **"3,313 jobs found"**
  - Facets: Experience level — Entry Level 142, Intermediate 1,832, Expert 1,337. Job type — Hourly
    2,334, Fixed-Price 979. Fixed-price budget — <$100: 263, $100-$500: 306, $500-$1K: 138,
    $1K-$5K: 226, $5K+: 46. Client history — No hires 663, 1-9 hires 847, 10+ hires 1,801. Project
    length — <1mo 1,319, 1-3mo 1,643, 3-6mo 1,266, >6mo 2,022.
  - Note: search UI offered "Did you mean clause?" but executed the Claude query as requested (not
    a typo-corrected set). Loose keyword match likely includes many jobs where Claude is just one of
    several LLM options mentioned (e.g. "ChatGPT, Perplexity, Gemini, and Claude"), not agent/
    integration work specifically built around Claude.
- **Fiverr:** https://www.fiverr.com/search/gigs?query=Claude — **"7,100+ results"**
- **Freelancer.com:** skill-tag id 3029 "Claude (Anthropic)" — active_total **6**, posted_7d 5,
  posted_24h 0. Source: `https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=3029`
- **Gap ratio:** 3,313 ÷ 7,100 = 0.4666. Vs. python: 3.884× (passes >1.5). Vs. claude_code: 1.370×
  (fails >1.5). **Overall gap test: fails** (must pass both references).
- **Size band:** Upwork demand 3,313 > mature reference python (2,523) — **already a category, not
  a niche.**
- **Verdict: rejected** — size band fails outright; gap test fails against claude_code.

### Candidate 2 — AI Bot

- **Upwork:** https://www.upwork.com/nx/search/jobs/?q=AI%20Bot&sort=recency — **"1,936 jobs found"**
  - Facets: Experience level — Entry Level 73, Intermediate 1,094, Expert 769. Job type — Hourly
    1,155, Fixed-Price 781. Fixed-price budget — <$100: 248, $100-$500: 269, $500-$1K: 114,
    $1K-$5K: 116, $5K+: 34. Client history — No hires 743, 1-9 hires 454, 10+ hires 735. Project
    length — <1mo 1,059, 1-3mo 1,302, 3-6mo 896, >6mo 1,022.
- **Fiverr:** https://www.fiverr.com/search/gigs?query=AI%20bot — **"2,900+ results"**
- **Freelancer.com:** no skill-tag match; free-text query active_total **854** — not spot-checked,
  treat as a loose upper bound, not a clean count (same word-level-matching caveat documented
  elsewhere in this scan).
- **Gap ratio:** 1,936 ÷ 2,900 = 0.6676. Vs. python: 5.557× (passes). Vs. claude_code: 1.960×
  (passes). **Overall gap test: passes both references.**
- **Size band:** Upwork demand 1,936 sits between claude_code (1,158) and python (2,523) — **inside
  the band.**
- **Path B facet evidence (from the same Upwork read above):** Client-history "10+ hires" share =
  735/1,932 = **38.0%** (passes the 30% audience floor). Fixed-price $500+ postings = 114+116+34 =
  **264** (passes the ≥10 revenue floor).
- **Verdict: niche + gap confirmed.** Opportunity verdict incomplete — no gig/job bodies were read
  specifically for this candidate at standard depth (§3's per-candidate row is demand+supply only),
  so the pain-point leg of Path B is not claimed. See `report.md` for the full writeup.

### Candidate 3 — LangChain

- **Upwork:** https://www.upwork.com/nx/search/jobs/?q=LangChain&sort=recency — **"317 jobs found"**
  - Facets: Experience level — Entry Level 7, Intermediate 161, Expert 149. Job type — Hourly 190,
    Fixed-Price 127. Fixed-price budget — <$100: 43, $100-$500: 45, $500-$1K: 18, $1K-$5K: 17,
    $5K+: 4. Client history — No hires 120, 1-9 hires 90, 10+ hires 107. Project length — <1mo 165,
    1-3mo 195, 3-6mo 152, >6mo 186.
- **Fiverr:** https://www.fiverr.com/search/gigs?query=LangChain — **"1,200+ results"**
- **Freelancer.com:** skill-tag id 2878 "LangChain" — active_total **1**, posted_7d 1, posted_24h 0.
  Source: `https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=2878`
- **Gap ratio:** 317 ÷ 1,200 = 0.2642. Vs. python: 2.200× (passes). Vs. claude_code: 0.776× (fails).
  **Overall gap test: fails.**
- **Size band:** Upwork demand 317 < emerging reference claude_code (1,158) — **below the band
  (noise, not niche).**
- **Verdict: rejected** — fails both the size band and the gap test.

### Candidate 4 — AI-Generated Code (measured as "fix/audit AI-generated code")

- **Upwork (broad, original tag text):** https://www.upwork.com/nx/search/jobs/?q=AI-generated%20code&sort=recency
  — **"1,960 jobs found"**
  - Facets: Experience level — Entry Level 81, Intermediate 996, Expert 883. Job type — Hourly
    1,201, Fixed-Price 759. Fixed-price budget — <$100: 181, $100-$500: 256, $500-$1K: 122,
    $1K-$5K: 157, $5K+: 43. Client history — No hires 560, 1-9 hires 500, 10+ hires 897. Project
    length — <1mo 977, 1-3mo 1,245, 3-6mo 898, >6mo 1,117.
  - Note: **query noise confirmed by spot check** — top results are generic AI-automation jobs that
    merely contain the phrase "AI-generated" (e.g. AI-generated summaries) or even AI-generated
    *content* (TikTok creator content), not jobs about fixing/auditing/rescuing AI-generated *code*
    specifically. Treated as HYPOTHESIS-grade, not used in the gap calculation.
- **Upwork (matched phrase, used for the gap calculation):** https://www.upwork.com/nx/search/jobs/?q=fix%20ai%20generated%20code&sort=recency
  — **"532 jobs found"**. Spot-checked: top result was a genuinely on-topic job (audit/fix a
  Lovable-built SaaS platform) — clean.
- **Fiverr:** https://www.fiverr.com/search/gigs?query=fix%20ai%20generated%20code — **"5,600+
  results"**. Top result: Shahid Latif — "I will refactor and fix messy ai generated code into
  clean, production ready code" — 5.0, **270 reviews**, from US$80. 270 reviews on a single gig is
  the single strongest revenue signal found anywhere in this scan (next closest: FuzionDev 223,
  ryancanadadev 85).
- **Freelancer.com:** no skill-tag match; free-text (original tag) active_total **1,550**, free-text
  (matched phrase "fix ai generated code") active_total **1,637** — neither spot-checked, both
  treated as loose upper bounds.
- **Gap ratio (using the matched-phrase Upwork number):** 532 ÷ 5,600 = 0.0950. Vs. python: 0.791×
  (fails). Vs. claude_code: 0.279× (fails). **Overall gap test: fails badly.**
- **Size band:** Upwork demand 532 < emerging reference claude_code (1,158) — **below the band.**
- **Verdict: rejected on the mechanical tests**, despite the strongest single revenue number in the
  scan — Fiverr supply (5,600+) is disproportionately large relative to measured Upwork demand,
  suggesting this work is real and well-served but may route through referral/community channels
  this scan's job-board surfaces under-count, rather than a genuine demand/supply gap. See
  `report.md` Rejected Candidates section.

### Candidate 5 — Penetration Testing (measured as "MCP/agent security audit")

- **Upwork (broad, combined phrase):** https://www.upwork.com/nx/search/jobs/?q=MCP%20Penetration%20Testing&sort=recency
  — **"119 jobs found"**. Note: loose OR-style token match (search UI itself suggested "Did you
  mean mcp peneration testing?"); top result was an NHS digital-health CREST/CHECK penetration test
  — general security work unrelated to AI agents. Not used in the gap calculation.
- **Upwork (narrow, exact phrase):** https://www.upwork.com/nx/search/jobs/?q=%22AI%20agent%20security%22&sort=recency
  — **"4 jobs found"**.
  - Facets: Experience level — Entry Level 0, Intermediate 2, Expert 2. Job type — Hourly 3,
    Fixed-Price 1. Client history — No hires 0, 1-9 hires 0, 10+ hires 4 (all 4). Project length —
    <1mo 1, 1-3mo 1, 3-6mo 2, >6mo 3.
  - Note: exact-phrase match is too narrow (real postings would not phrase it exactly this way);
    n=4 is too small for a stable read, though notable that all 4 have 10+ prior hires from that
    client.
- **Upwork (matched phrase, used for the gap calculation):** https://www.upwork.com/nx/search/jobs/?q=MCP%20security%20audit&sort=recency
  — **"27 jobs found"**. Spot-checked: top result genuinely on-topic (secure multi-tenant AI/MCP
  integration platform).
- **Fiverr:** https://www.fiverr.com/search/gigs?query=mcp%20security%20audit — **"99 results"**.
  Spot-checked as clean — top result was `luisassist`'s own gig (see `raw/fiverr.md` Phase 2, "MCP
  server" term).
- **Freelancer.com:** skill-tag id 996 "Penetration Testing" (bare tag) — active_total **9**,
  posted_7d 9, posted_24h 1, velocity 0.1111. Source:
  `https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1&jobs%5B%5D=996`. Free-text
  "MCP security audit" — active_total **440**, not spot-checked, loose upper bound. Bare skill-tag
  996 measures the large, unrelated general-pentesting market and is not comparable to the
  AI-agent/MCP-security niche this candidate is actually about — logged for completeness, not used
  in the gap calculation.
- **Gap ratio (using the matched-phrase Upwork number):** 27 ÷ 99 = 0.2727. Vs. python: 2.270×
  (passes). Vs. claude_code: 0.801× (fails). **Overall gap test: fails** (must pass both).
- **Size band:** Upwork demand 27 << emerging reference claude_code (1,158) — **far below the band
  (noise, by the letter of the test).**
- **Verdict: rejected on the mechanical tests**, but flagged as the qualitatively strongest
  below-floor candidate — two independent, substantively different Fiverr gigs (`taimur74`,
  `luisassist`) with real pricing/reputation and matching, independently-stated pain points. See
  `report.md` for the full writeup and quoted evidence.

---

## 3. Source data note

This file was compiled from `candidates_upwork.json` and `candidates_fiverr.json`, generated during
this session's §5 analysis pass, plus direct `freelancer_api.py` calls (URLs cited inline above).
Every number here matches what was reported to the coordinator at Checkpoint 3 — this is a copy
into a permanent location, not a re-measurement.
