# AI Agent Harness (Claude Code류 CLI 도구) & MCP 서버 개발 — Market Scan (2026-08-16)

## 요약 (한국어)

Upwork·Freelancer.com(수요)과 Fiverr·Malt(공급) 4개 플랫폼을 스캔한 결과: **"MCP server"라는 좁은 검색어 자체의 수요는 아직 작다** (Upwork 119건, Freelancer.com 활성 프로젝트 1건). 반면 **"AI agent development"라는 넓은 범주는 같은 플랫폼에서 27~70배 더 큰 수치**를 보이는데, 이는 3개 플랫폼(Upwork/Freelancer.com/Fiverr)에서 독립적으로 같은 패턴이 나타난 것이라 우연이 아니다. **"Claude Code"는 그 중간** — Upwork 1,169건, Freelancer.com 활성 5건이지만 **24시간 velocity 60%**로 이 스캔에서 가장 강한 성장 신호를 보였다. 공급 측(Fiverr)에서는 이 공간 전체가 **New Seller 비중 80~89%**로, 아직 매우 최근에 진입한 판매자들이 지배하는 형성 초기 시장임을 시사한다.

## Answer

Demand for the narrow term "MCP server" is still small in absolute terms — 119 open jobs on Upwork, 1 active project on Freelancer.com — but three independent platforms (Upwork, Freelancer.com, and Fiverr) each show the same pattern: broader "AI agent development" listings outnumber MCP-specific ones by roughly 27x-70x, so MCP-as-a-search-term is a genuine sub-niche of a much larger, already-established AI-services market rather than a market of its own. "Claude Code" sits between the two — moderate absolute volume (1,169 Upwork jobs, 5 active Freelancer.com projects) but by far the strongest emergence signal measured this run (60% of its Freelancer.com active projects were posted in the last 24 hours, vs. 13.68% for the mature reference skill "python"). On the supply side, Fiverr's New Seller share sits at 80-89% across every term measured, meaning the sellers competing in this space are almost entirely recent entrants — consistent with a fast-forming market, not a matured one with established leaders yet.

## Collection summary

| Platform | Records collected | Target | Surface | Blocked? |
|---|---|---|---|---|
| Freelancer.com | 75 project records across 6 resolved skill ids (demand) + 5 niche-candidate skills measured | ~100/skill ceiling | Public REST API | No |
| Upwork | 120 job cards (30/term × 4) + 4 facet snapshots | 120 | Job search, `sort=recency` | No (one self-clearing interstitial, not a block) |
| Fiverr | 182 gigs (46 + 48 + 43 + 45) | ~188 (47×4) | `/search/gigs?query=` page 1 | **Yes, twice** — both resolved by manual CAPTCHA solve; final count is complete (4/4 terms) |
| Malt | 24 search cards (1/4 terms) + 694 tag-page profiles (`mcp`: 462, `ai-agent`: 232) | 24×4 search + up to ~324/term tag page | `/s?q=` search + `/s/tags/` | Partial — signup wall (not CAPTCHA) blocked search facets for 3/4 terms; tag pages unaffected |

**Term phrasings used:** "MCP server", "Model Context Protocol", "AI agent development", "Claude Code" — chosen to cover two facets of the requested topic (MCP protocol work, and general AI-agent/harness development work).

## Demand `[MEASURED]`

### MCP-specific demand — lead with Upwork (largest, most reliable sample)

| Term | Upwork "N jobs found" | Source |
|---|---|---|
| MCP server | **119** | https://www.upwork.com/nx/search/jobs/?q=MCP%20server&sort=recency |
| Model Context Protocol | **105** | https://www.upwork.com/nx/search/jobs/?q=Model%20Context%20Protocol&sort=recency |

Freelancer.com's count for the identical concept (skill id 3104) is **1 active project** (1 posted last 7 days, 0 in 24h — velocity 0.00%). Given here for context/velocity only, not as the headline figure — n=1 is too small to support a standalone demand claim.

### Claude Code demand — the strongest emergence signal in the dataset

| Source | Active/open | 7d | 24h | Velocity (24h/active) |
|---|---|---|---|---|
| Upwork "Claude Code" | **1,169 jobs found** | — | — | — |
| Freelancer.com `claude_code` (id 3159) | 5 | 5 | 3 | **60.00%** |
| Freelancer.com `python` (id 13, reference) | 212 | 203 | 29 | 13.68% |

Claude Code's velocity is more than 4x the mature reference skill's. Absolute n (5) is too small for a price/saturation claim, but as a pure emergence signal this is the standout number in the scan.

### "AI agent development" is a broad category, not a niche — triangulated across 3 independent platforms

| Platform | What it measures | Narrow term (MCP server) | Broad term (AI agent development) | Ratio broad:narrow (own-platform, DERIVED) |
|---|---|---|---|---|
| Upwork | client demand (jobs posted) | 119 | 3,187 | **26.8x** |
| Freelancer.com | client demand (active projects, summed across the 4-skill cluster the term resolves to — see Adjacent Niches) | 1 | 70 | **~70x** (⚠ noisy — n=1 denominator) |
| Fiverr | seller supply (gig listings) | 735 | 20,000+ | **~27x** (Fiverr's "20,000+" is rounded/truncated, not exact) |

Each ratio is computed within its own platform — never compared as raw counts across platforms, since Upwork/Freelancer.com measure job postings and Fiverr measures gig listings, different units. The finding is that two independently-measured ratios (Upwork 26.8x, Fiverr ~27x) converge despite measuring opposite sides of the market (demand vs. supply) on different platforms — that convergence, not either number alone, is the strong claim here.

## Supply and pricing `[SAMPLED — n stated on every figure]`

### Fiverr gig starting prices (USD, page-1 listings)

| Term | n | Median | Range |
|---|---|---|---|
| MCP server | 46 | $100 | $25 - $3,000 |
| Model Context Protocol | 48 | $90 | $10 - $3,000 |
| AI agent development | 43 | $100 | $50 - $1,800 |
| Claude Code | 45 | **$30** | $5 - $500 |

Claude Code's median is notably lower — the underlying gigs skew toward setup/configuration/teaching ("I will setup claude code...", "I will teach you how to use claude code...") rather than custom build work.

### Malt day rates (EUR/day)

| Tag | n | Median | Range | Covers |
|---|---|---|---|---|
| `mcp` | 450 | €590/day | €125 - €950/day | "MCP server" + "Model Context Protocol" (Malt's taxonomy doesn't distinguish these — both resolve to the same tag) |
| `ai-agent` | 227 | €550/day | €125 - €950/day | "AI agent development" (closest genuine semantic match) |
| Claude Code | — | — | — | **No dedicated Malt tag exists.** 51 profiles mention it as a skill within the pools above (42+10, deduped) — not independently priced. |

**Freelancer.com budget figures are deliberately omitted here** — MCP (n=1) and Claude Code (n=4-5) both fail the n≥20 floor, and the adjacent clusters that do qualify (e.g. "AI Development", n=60) mix unnormalized currencies (USD/INR/EUR/GBP/AUD/SGD/CAD) not converted this run.

### Saturation signal — Fiverr New Seller share `[DERIVED]`

| Term | New Seller | Total (level facet) | Share |
|---|---|---|---|
| MCP server | 600 | 678 | **88.5%** |
| AI agent development | 16,000 | 19,800 | **80.8%** |
| Claude Code | 2,900 | 3,320 | **87.3%** |
| Model Context Protocol | — | — | facet not shown by Fiverr for this query |

Consistently 80-89% across every term where the facet was available — read as "still forming," not "saturated": a market dominated by brand-new sellers hasn't had time to develop established competitors yet.

## Demand vs. supply `[DERIVED, with a gap flagged]`

MCP: 119 Upwork jobs vs. 735 Fiverr gigs (≈1:6.2) and vs. 450 Malt `mcp`-tagged profiles (≈1:3.8). Alongside the 88.5% New Seller share, this reads as supply running ahead of proven demand — sellers positioning before confirmed work exists. **This has no reference-niche baseline and is a HYPOTHESIS, not fully derived**: this run measured python's/claude_code's *demand* but not their Fiverr/Malt *supply*, so there's no "normal ratio" comparator to judge whether MCP's ratio is unusual.

## Adjacent niches — 1 round, standard tier

| Candidate | FL co-occurrence (n=75) | Cross-platform echo | Measured demand (FL: active/7d/24h, velocity) |
|---|---|---|---|
| AI Automation | 32.0% (24/75) | Fiverr "Automations & Agents" consistently top-2 category; Malt "Automatisation IA"/"n8n" present (below Malt's own floor) | 44/43/6 — **13.64%** |
| AI Integration | 29.3% (22/75) | Fiverr "AI Integrations" category prominent on all 4 terms | 35/34/1 — 2.86% |
| AI Model Development | 28.0% (21/75) | Weak — Upwork "AI Model Integration" 7.5%, below floor | 39/39/1 — 2.56% |
| AI Chatbot Development | 25.3% (19/75) | Fiverr "Chatbot Development"/"AI Chatbot Development" prominent | 40/40/3 — 7.50% |
| AI Content Creation | 22.7% (17/75) | FL-only — **flagged as likely noise**, see below | 98/97/12 — 12.24% |

All five have real demand (35-98 active) but none matches Claude Code's emergence signal — velocities run 2.56%-13.64%, close to python's 13.68% baseline. These are established, moderately-growing categories that agent-harness/MCP work sits inside as a small slice, not undiscovered niches.

**Judgment flag on "AI Content Creation":** manually inspecting the underlying "AI Development" (id 2986) project list — the largest contributor here — shows many co-occurring projects are unrelated video/image-generation gigs. Likely crossed the floor because "AI Development" is a broad catch-all tag, not because content creation is genuinely adjacent to agent/MCP work. Included per the mechanical rule rather than silently dropped.

**Excluded before measurement** (duplicates of already-measured seed concepts, not "top 5" casualties): Upwork's "AI Agent Development" tag (20.0%) and Malt's "Agent IA" (37.3%, French for "AI Agent"). Malt's "intelligence artificielle" (22.6%) excluded as too generic.

**Sub-threshold, `HYPOTHESIS` only** (didn't cross any single platform's own floor): RAG (Malt 13.6%), n8n (Malt 12.9%), LangChain (Upwork 5.0%, Malt 3.2%) — worth a dedicated follow-up round; this run stopped at 1 round per depth tier, not because the pool went dry.

## Limits

- Freelancer.com price/budget claims dropped for MCP and Claude Code (n=1, n=4-5) — gate failure honored, not worked around.
- Malt search-facet quota met for only 1/4 terms — a signup wall blocked every subsequent `/s?q=` search this session (new finding beyond the reference doc). Tag pages, unaffected, supplied the bulk of the data instead.
- Fiverr required 2 manual CAPTCHA solves to reach 4/4 term completion.
- No comparison baseline exists (first scan of this topic, confirmed before collection started) — no growth-over-time claims, only velocity-ratio emergence signals.
- MCP demand:supply ratio lacks a reference-niche baseline — labeled HYPOTHESIS.
- "AI Content Creation" niche candidate likely a false positive from a broad tag bucket — flagged, not silently included or dropped.
- Fiverr's "20,000+"/"3,400+" are rounded displays, not exact counts — cross-platform ratio triangulation is directionally strong, not numerically precise.
- Niche discovery ran exactly 1 round (standard tier cap) — pool not exhausted; a further round is possible if wanted.

---

*Independently spot-checked by the test supervisor: Fiverr "Claude Code" price stats (n=45, median $30, range $5-$500) and the three New Seller share calculations were recomputed from the raw data files and matched exactly.*
