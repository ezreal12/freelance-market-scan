# AI Agent Harness / MCP Server Development — Market Scan (2026-08-16)

## Answer

Both axes show real, paid demand — not just chatter. **Axis A (AI agent harness / coding-agent
development)** and **Axis B (MCP server development)** each clear Path B's three tests (pain point,
repeat-buyer audience, proven revenue) on Upwork and Fiverr evidence collected this run: Upwork's
"10+ hires" client-history share is 39.5%-56.0% across all five search terms (above even the
mature `python` reference's 37.8%), fixed-price $500+ postings clear 10+ on every term, and Fiverr
gigs built specifically around Claude Code / MCP integration carry review counts up to 223 on a
single listing. Path B (not Path A) was used throughout — personal-fit parameters were declined at
the start of this run, so "opportunity" here means "a niche with proven pain, audience, and revenue
that someone could serve," not "a niche this user specifically could build."

Within those two broad axes, §5's niche-discovery loop tested 5 candidate sub-niches pulled from
Upwork co-occurrence data. Only one — **"AI Bot"** — mechanically clears both the niche-size band
and the demand/supply gap test against both reference niches. Two others (**MCP/agent security
auditing**, **AI-generated-code rescue/fix work**) show strong, cross-platform qualitative evidence
(named Fiverr gigs with real review counts, distinct positioning, premium pricing) but fall on the
wrong side of the mechanical band/gap thresholds this run — exactly the "specific, interesting work
sitting just under the floor" the skill warns a reader deserves to see, so both are reported in
detail rather than silently dropped. Two candidates (**Claude**, **LangChain**) are rejected
outright — one is already a category (bigger than the mature reference), the other is too small and
fails the gap test against both references.

**Mandatory caveat (agreed at Checkpoint 1):** `claude_code` was kept as this scan's emerging
reference niche despite being conceptually adjacent to Axis A itself, and the data collected this
run demonstrates exactly why that weakens Axis A comparisons specifically. On Upwork, "claude code"
alone draws **1,158 job postings** — more than "coding agent" (1,033), one of Axis A's own two
search terms, and nearly as many as "AI agent framework" (1,570). A reference niche that already
outsizes one of the terms it's meant to be a yardstick for cannot cleanly separate "niche" from
"category" for Axis A the way it can for Axis B, where all three MCP terms sit far below both
references. Every niche-band verdict below involving an Axis A term or an Axis-A-flavored candidate
(Claude, AI Bot) should be read with this in mind — Axis B's verdicts are not affected.

## Collection summary

| Platform | Records collected | Target (standard) | Surface | Blocked? |
|---|---|---|---|---|
| Freelancer.com | 5 terms fully enumerated (156 / 1,020 / demand-only / 200 / demand-only records where free-text; 1/1 where skill-tag-matched) + both reference niches (207, 4) | counts + full enumeration | Public REST API | No — zero CAPTCHA/rate-limit risk on this surface |
| Upwork | 5 × (30 job cards + facets + 15 detail bodies + 24-card catalog) + both reference niches (headline + facets) = 150 cards, 75 bodies | counts + 30 cards + 15 bodies + catalog, per term | Job search / detail pages | No |
| Fiverr | 5 × (Phase 1: headline + facets + ~47 cards; Phase 2: 10 gig-detail bodies) + both reference niches (Phase 1 only) = 235+ cards, 50 detail bodies | 1 page + facets + 10 gig bodies, per term | Gig search / gig detail pages | **Yes — 3 times total** (see below) |
| Malt | `mcp` tag (100), `ai-agent` proxy tag (100, explicitly labeled proxy — no exact tag exists for "coding agent"/"AI agent framework"), `python` reference (100), one session-wide search spent on "MCP server" (24 cards + full facet panel, exact total 94) | facets + 1 tag page, per term | Tag pages + one `/s?q=` search | No |

**Term phrasings and axis assignment:** Axis A (agent harness) = "coding agent", "AI agent
framework". Axis B (MCP server dev) = "MCP", "MCP server", "Model Context Protocol". Malt has no
tag for any of the 5 real terms or for `claude_code` — its taxonomy hasn't caught up to this
vocabulary yet (own finding, flagged as a naming-gap signal). The `ai-agent` tag was used as an
explicitly-labeled proxy for Axis A on Malt only.

**Bodies read, per term:** Upwork 15/15 for all 5 terms (one self-correction on "MCP" — initially
shortcut to 4/15, caught and redone to 15/15 mid-run, documented in `raw/upwork.md`). Fiverr 10/10
for all 5 real terms (reference niches are Phase-1-only by design). No term is short on bodies.

**CAPTCHA interruptions this scan: 3, all on Fiverr, all handled per §7** (stop, report, wait,
verify before resuming — never retried or routed around):
1. Phase 1, term "MCP" — solved and cleared live.
2. Phase 2, term "coding agent", ~record 4/10 — **voided, not solved**: the browser closed
   externally before the user could confirm it had cleared, so the block state was lost along with
   the tab; the resumed session simply started fresh navigation rather than reusing it.
3. Phase 2, term "MCP", record 9/10 — solved and **independently verified** (the resuming agent
   re-read the page itself before continuing rather than trusting the "done" report).

Full detail, including URLs/codes where preserved, is logged in `raw/fiverr.md` under "CAPTCHA /
block history."

**Contamination check (§5.2):** run before candidate discovery. The Upwork co-occurrence base was
built from all 150 job cards across the 5 real terms, with 10 cards (5 in "MCP", 5 in "Model
Context Protocol" — German-language and one wireless-engineering false positive) excluded as
already-flagged query noise, leaving a 140-card base. No single search term supplies more than
21.4% of that base (30/140 for the three balanced terms, 25/140 for the two with noise removed) —
well under the 50% threshold, so the base is not a description of one dominant catch-all term.

**Freelancer.com correction (post-Checkpoint-2):** the "AI agent framework" term was initially
capped at 200 of ~1,027 records without justification. This surface carries zero CAPTCHA/rate-limit
risk, so the cap was not defensible; it has since been replaced with a full 12-call offset-walk
enumeration (1,020 unique records against an active_total of 1,024 read moments earlier — the small
gap is normal churn on Freelancer's rolling ~7-day active window, not a shortfall).

## Demand [MEASURED unless noted]

| Term | Axis | Freelancer.com active_total | Upwork "jobs found" | Surface note |
|---|---|---|---|---|
| coding agent | A | 156 (free-text; no skill tag exists) | 1,033 | — |
| AI agent framework | A | 1,020 collected / ~1,024 active (free-text; no skill tag exists) | 1,570 | Free-text total is a loose upper bound, not a clean phrase match |
| MCP | B | **1** (skill-tag id 3104, exact) / 2 (free-text) | 352 | Skill-tag number is the clean read |
| MCP server | B | 200 (free-text; no skill tag) | 116 | — |
| Model Context Protocol | B | **1** (same skill-tag id 3104 as "MCP" — identical underlying tag) / 477 (free-text) | 102 | Free-text total (477) is far larger than skill-tag (1) — loose word matching on "context"/"protocol" separately |
| **python** (ref, mature) | — | 207 (skill-tag id 13) | 2,523 | — |
| **claude_code** (ref, emerging) | — | 4 (skill-tag id 3159) | 1,158 | See Axis A adjacency caveat above |

**Velocity (24h ÷ active_total), Freelancer.com:** coding agent 0.199, AI agent framework 0.120, MCP
server 0.120, Model Context Protocol 0.115, python (ref) 0.140, claude_code (ref) 0.250. MCP's own
skill-tag velocity is undefined (active_total=1, too small to divide meaningfully). Reading these
together: `claude_code`'s velocity (0.250) is the highest of any term or reference measured — one
more data point for the adjacency caveat, since a "reference for emergence" that is itself the most
rapidly-posting term in the whole set is an unusually fast yardstick.

**Client history — repeat-buyer share ("10+ hires"), Upwork, all 5 terms + both references:**

| Term | No hires | 1-9 hires | 10+ hires | 10+ share |
|---|---|---|---|---|
| coding agent | 274 | 265 | 492 | 47.7% |
| AI agent framework | 569 | 379 | 620 | 39.5% |
| MCP | 71 | 90 | 190 | 54.1% |
| MCP server | 27 | 24 | 65 | 56.0% |
| Model Context Protocol | 16 | 33 | 53 | 52.0% |
| python (ref) | 931 | 635 | 952 | 37.8% |
| claude_code (ref) | 250 | 285 | 622 | 53.8% |

Every one of the 5 real terms clears Path B's 30% "10+ hires" floor comfortably, and every one
except "AI agent framework" beats the *mature* python reference's own share — real repeat-buyer
demand, not one-off curiosity postings.

## Supply and pricing [SAMPLED — n stated on every figure]

**Fiverr headline counts (page 1 only, per the "N results" trap):**

| Term | Fiverr | Malt |
|---|---|---|
| coding agent | 1,700+ | no tag (proxy `ai-agent` used instead, see below) |
| AI agent framework | 2,300+ | no tag (proxy `ai-agent` used instead) |
| MCP | 1,500+ | 100 (tag page, one page only — no total exposed) |
| MCP server | 735 | 94 (exact — the one session-wide search) |
| Model Context Protocol | 686 | no tag |
| python (ref) | 21,000+ | 100 (tag page) |
| claude_code (ref) | 3,400+ | no tag, no search spent (Malt has no "claude" tag in its 1,144-tag directory at all) |
| `ai-agent` (Axis A proxy) | — | 100 (tag page) |

**Fiverr gig-detail pricing (n=49 basic-tier prices, 50 gig-detail bodies read across the 5 real
terms):** median **US$100**, range **US$5 – US$3,000**. The lowest prices ($5-$45) are almost all
brand-new sellers with 0-3 reviews; the highest ($2,000-$3,500) are enterprise-framed MCP/agent
security or full-platform builds from established Vetted Pro sellers.

**Revenue evidence (review counts, proxy for completed paid orders), n=44 gigs with a visible review
count out of 50 read:** 18/44 (41%) carry 10+ reviews — comfortably clears Path B's "≥3 gigs with
≥10 reviews" floor for the topic as a whole. The five highest counts found on a single,
substantively on-topic MCP/agent gig: **223** (FuzionDev, agency, MCP-API-connector build), **105**
(Sunmeet S — though this one turned out to be a general coding-tutoring gig, not MCP work
specifically, see Rejected/noise notes), **85** (ryancanadadev, MCP server installation), **84**
(netflixtech, MCP bundled with general full-stack dev), **74** (Malik, multi-agent AI workforce).

**Upwork fixed-price $500+ postings** (Path B revenue floor is ≥10): coding agent 154, AI agent
framework 220, MCP 39, MCP server 12, Model Context Protocol 11 — every term clears the floor, with
Axis A clearing it by a wide margin.

**Upwork proposal-count saturation signal** (n=62 of 75 detail bodies carrying a visible proposal
count; not all detail pages expose this facet): 40/62 (65%) show 20+ competing proposals, 13/62
(21%) show the platform's "50+" ceiling. Real demand, but freelancers are not competing in an empty
field — this is evidence for "it's saturated," not against demand existing.

## Niches found

### AI Bot (candidate — passes niche + gap; Path B partial)

- **Co-occurrence:** 5.0% of the 140-card Upwork base (7 cards) — inside the 3%-25% band.
- **Size band:** Upwork demand **1,936** sits between `claude_code` (1,158) and `python` (2,523) —
  inside the band (niche, not category, not noise).
- **Gap ratio (Upwork demand ÷ Fiverr supply, ratio-of-ratios):** candidate ratio 0.668 (1,936 ÷
  2,900). Against `python` (ratio 0.120): **5.56×** (>1.5, gap). Against `claude_code` (ratio
  0.341): **1.96×** (>1.5, gap). **Passes against both references** — the only one of the 5
  candidates to do so.
- **Path B, partial:** Audience test passes cleanly on already-collected Upwork facet data — "10+
  hires" share is 735/1,932 = **38.0%** (>30% floor), and the $500+ fixed-price facet shows
  114+116+34 = **264 postings** (>>10 floor). The **pain-point leg cannot be claimed**: per §3,
  candidate measurement at standard depth is demand + supply only (1 Upwork search, 1 Fiverr
  search) — no gig-detail or job-detail bodies were read specifically for "AI Bot," so there is no
  quoted-body evidence to cite. Claiming a pain point here without that collection row would violate
  the skill's own evidence rule, so it is left unclaimed rather than inferred from adjacent terms.
- **Verdict: niche = yes, gap = yes, opportunity = incomplete (2 of 3 Path B legs pass on facet
  evidence; pain-point leg not collected at this depth).** A `deep`-tier rerun that reads bodies for
  this specific candidate would settle it either way.

### MCP / agent security auditing (candidate — fails mechanical thresholds; flagged as an
early/below-floor signal, not silently dropped)

- **Co-occurrence:** "Penetration Testing" tag, 3.6% of the base (5 cards) — inside the band.
- **Size band: FAILS.** Best available Upwork demand read (matched phrase "MCP security audit") is
  **27** jobs — far below even the `claude_code` emerging-reference floor of 1,158. By the letter of
  §4's size test this is labeled "noise," not "niche."
- **Gap ratio:** candidate ratio 0.273 (27 ÷ 99 on Fiverr). Against `python`: 2.27× (passes). Against
  `claude_code`: 0.80× (**fails** — must pass both, so overall gap test fails).
- **Why it's reported anyway:** two independent, substantively different Fiverr gigs were found in
  Phase 2 with real pricing and reputation behind them — `taimur74` ("I will security review your ai
  agent and mcp server setup," Vetted Pro, $500-$1,500, 21+ years cybersecurity, explicit OWASP-LLM-
  Top-10 framing) and `luisassist` ("I will develop secure enterprise mcp servers with advanced
  stride security auditing," 32 reviews, $90-$1,150, explicit STRIDE threat-modeling). Both describe
  the same specific pain independently: **`taimur74`** — "A single poisoned tool description, an
  over-permissioned server, or untrusted content fetched mid-task can hijack your agent into leaking
  data or running commands you never intended. Most teams wire these up for capability, not safety."
  **`luisassist`** — "Standard MCP reference servers lack production-grade security. They expose
  your network to indirect prompt injection, tool poisoning, and localhost breaches." Fiverr supply
  for the matched phrase "MCP security audit" is a small, clean 99 results (not noisy — spot-checked
  top result was `luisassist`'s own gig).
- **Verdict: below the measurable floor this run, but a real, narrow, freshly-forming sub-niche.**
  This is precisely the "specific, interesting work that sits just under the floor" the skill warns
  a reader deserves to see — the demand-side job-board footprint (MCP servers are new enough that
  "please secure my MCP server" postings barely exist yet) lags the supply-side signal (specialists
  are already positioning for it). A follow-up scan in 2-3 months, after MCP adoption matures
  further, is the honest next step rather than calling it either a pass or a clean rejection today.

## Rejected candidates

Every candidate considered, whether it passed a test or not, with the exact reason and number vs.
threshold. Tags dropped at each edge of the 3%-25% band are logged too, per §5.3.

| Candidate | Test failed | Number vs. threshold |
|---|---|---|
| **Claude** (11.4% co-occurrence, in-band) | Size band | Upwork demand **3,313** > mature reference `python` (2,523) — this is already a category, not a niche. Also gap-fails against `claude_code` (ratio 1.37×, needs >1.5×). Search-side noise confirmed: Upwork offered "Did you mean clause?" and spot-checked results were mostly generic AI jobs that merely mention Claude as one of several LLM options, not Claude-specific agent work. |
| **LangChain** (3.6% co-occurrence, in-band) | Size band + gap | Upwork demand **317** < emerging reference `claude_code` (1,158) — below-floor, i.e. noise by the size test. Gap ratio vs. `claude_code` is 0.78× (needs >1.5×) — fails. Passes only against `python` (2.20×), and §4 requires both. |
| **AI-generated-code rescue/fix** (3.6% co-occurrence, in-band) | Size band + gap | Best available matched-phrase Upwork demand ("fix ai generated code," spot-checked as on-topic) is **532** — below the `claude_code` floor of 1,158. Gap ratio 0.095 vs. both references (needs >1.5×) — fails badly, because Fiverr supply (5,600+, including a single gig with **270 reviews** — the single strongest revenue number found anywhere in this scan) is disproportionately large relative to measured demand. Reads as a real, well-served niche whose demand may route through referral/community channels this scan's job-board surfaces can't see, rather than a gap. |
| **MCP / agent security auditing** | Size band (gap ratio mixed — see Niches found) | See detailed writeup above — reported in full rather than dropped, since it is qualitatively the strongest of the four rejected/incomplete candidates. |
| **AI Agent Development** (23.6% co-occurrence — technically in-band) | Excluded as not a genuine candidate | This is the Upwork platform's own taxonomy label for Axis A as a whole — the same failure mode the skill's own worked example warns about (a broad catch-all crossing into the band by being broad, not by being specific). Counting it as a "candidate" would just re-describe Axis A itself. |
| **Artificial Intelligence** (26.4%), **Python** (27.1%, the programming language, not the reference niche) | Above the 25% ceiling | Both are categories, not niches, by definition. |
| **AI Development, AI App Development, Machine Learning, API Integration, AI Model Integration** (6.4%-14.3%, in-band) | Excluded as generic/adjacent, not distinct niches | Each describes implementation activity common to nearly all AI-agent or MCP work regardless of which axis, not a coherent sellable service category on its own. |
| **TypeScript, JavaScript, Node.js, React, PostgreSQL, MongoDB, PHP, Java, API Testing, RESTful/REST API, API Development, Back-End Development, Automation, Next.js** (3.6%-13.6%, in-band) | Excluded as tech-stack, not service niches | Programming languages and generic implementation frameworks that appear across this whole topic's job postings as tooling, not as a distinct market segment. |
| Cut at the 3% floor (top of the just-under list, all n=4/140=2.86%) | Below band | AI Chatbot, Database Architecture, Web Development, Full-Stack Development, Google Ads, ChatGPT API, Application Integration, MySQL, HTML5, Deep Learning, Data Analysis, API, Amazon Web Services, Supabase, Docker — logged per §5.3 so a reader can see what was cut just below the line. None were promoted; at n=4 the sampling noise is too large to trust a co-occurrence share this close to the floor. |

## Pain points observed [quoted verbatim, with source URLs]

Across the 50 Fiverr Phase-2 gig-detail bodies read (10 per real term), 15/50 (30%) explicitly
invoke one of a recurring set of friction points in their own sales copy — broken down per term:
coding agent 3/10 (30%), AI agent framework 3/10 (30%), MCP 2/10 (20%), MCP server 4/10 (40%), Model
Context Protocol 3/10 (30%). Combined, this clears Path B's ≥25%-of-bodies floor for both axes.

**"AI tools produce fragile prototypes that need production hardening" (Axis A):**
> "AI tools built you a prototype that breaks with real users? I build production-ready full stack
> SaaS & web apps that actually scale — not demos." — huzaifasaad697,
> https://www.fiverr.com/huzaifasaad697/be-your-mern-stack-react-js-node-js-developer

> "Eliminate manual overhead. Deploy an autonomous digital workforce designed for maximum business
> ROI... Stop basic prompting." — mzparacha,
> https://www.fiverr.com/mzparacha/create-react-website-and-admin-panels

**"Chatbots fail in ways that damage trust" (Axis A):**
> "You tried a chatbot once. It told a customer their order was canceled when it wasn't. Now instead
> of running your business, you're managing a bot." — spiritk,
> https://www.fiverr.com/spiritk/find-issues-in-your-zendesk-that-are-costing-you-time-and-money

**"Your systems are invisible/disconnected from AI without MCP" (Axis B):**
> "AI assistants are powerful but blind to your data. They cannot see your database, your CRM, your
> APIs or your files unless you connect them." — ahmad_raza47,
> https://www.fiverr.com/ahmad_raza47/build-custom-mcp-server-to-connect-your-data-and-apis-to-ai-agent

> "Traditional SaaS is dying. The next billion internet users will be AI Agents... If your SaaS only
> has a frontend GUI, it is invisible to them." — maikel7,
> https://www.fiverr.com/maikel7/make-your-saas-agent-ready-with-model-context-protocol-mcp

**"Unhardened MCP servers are a live security risk" (Axis B, the below-floor security-audit
candidate):**
> "A single poisoned tool description, an over-permissioned server, or untrusted content fetched
> mid-task can hijack your agent into leaking data or running commands you never intended." —
> taimur74, https://www.fiverr.com/taimur74/conduct-a-cloud-security-assessment-of-your-aws-cloud

> "Standard MCP reference servers lack production-grade security. They expose your network to
> indirect prompt injection, tool poisoning, and localhost breaches." — luisassist,
> https://www.fiverr.com/luisassist/develop-secure-enterprise-mcp-servers-with-advanced-stride-security-auditing

**Real customer testimony (not seller copy) confirming the MCP pain point is genuinely felt by
buyers, not just seller marketing:**
> "It was great to work with Bhavesh to build a custom MCP for us that plugs into Claude. This is
> going to save us hundreds of hours every month." — manuvee (buyer review),
> https://www.fiverr.com/bhaveshpamecha/create-custom-mcp-tools-ai-solutions-powered-by-claude

## Limits

- **Path A was not used.** Personal-fit parameters (stack, hours, minimum rate) were declined at the
  start of this run; every opportunity verdict above is Path B only — proven pain + proven audience
  + proven revenue, independent of what this user specifically could build.
- **"AI Bot" cannot carry a full opportunity verdict at this depth.** Its pain-point leg has no
  collection row (§3's per-candidate measurement is demand+supply only, not bodies) — a `deep`-tier
  rerun reading bodies for this specific candidate is the honest next step, not an inferred pass.
- **The `claude_code` adjacency problem (agreed at Checkpoint 1) measurably affects Axis A verdicts.**
  See the Answer section — `claude_code`'s own Upwork demand (1,158) exceeds "coding agent" (1,033),
  one of Axis A's two search terms, which is why the "Claude" candidate's category-vs-niche verdict
  in particular should be read with extra caution.
- **Free-text query surfaces (Freelancer.com `query=`, and to a lesser extent Upwork's own search)
  are loose, word-level matches, not phrase matches**, confirmed repeatedly this run: "Claude" on
  Upwork surfaced generic AI jobs that merely mention Claude in passing (Upwork itself suggested
  "Did you mean clause?"); "AI-generated code" on Upwork (1,960) was confirmed noisy by spot-check
  (top hits were about AI-generated marketing content, not code) before being replaced with the
  cleaner matched phrase "fix ai generated code" (532); Freelancer.com's free-text reads for "AI
  Bot" (854) and "AI-Generated Code" (1,550) were not re-verified by spot-check and should be
  treated as loose upper bounds, not clean counts. Every number in this report that rests on a
  free-text surface is labeled as such inline.
- **Malt has no tag for `claude_code`, or for any of the 5 real search terms** — its taxonomy hasn't
  caught up to this vocabulary. This is a genuine platform limitation, not a collection shortfall
  (accepted as-is at Checkpoint 2); the `ai-agent` proxy tag stands in for Axis A on Malt only, and
  Axis B relies on the `mcp` tag plus the one session-wide `/s?q=MCP+server` search.
- **The Freelancer.com "MCP"/"Model Context Protocol" skill-tag demand reads (both = 1 active
  project) rest on n=1** — too small to compute a stable velocity ratio or to lean on alone; treat
  as a directional signal (MCP-as-a-formally-tagged-skill is brand new on this platform) rather than
  a precise count.
- **Upwork proposal-count saturation evidence (62/75 bodies) is not universal** — 13 of the 75 detail
  pages read did not expose a visible proposal-count facet (mostly private-listing or client-hidden
  postings), so the 65%-at-20+-proposals figure is n=62, not n=75.
- **Every trend/growth claim in this report rests on a single snapshot** (2026-08-16 collection,
  with the Freelancer.com re-enumeration and Fiverr resume happening 2026-08-17). No prior
  `snapshot.json` existed for this topic to diff against, so "growing" claims are limited to
  within-snapshot velocity ratios (24h ÷ active_total) — a real second read, ideally 1-2 weeks out,
  is needed before any claim like "MCP demand doubled" could be supported.
