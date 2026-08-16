---
name: freelance-market-scan
description: Research market opportunities, niches, demand/supply gaps, pricing, and trends across the four global freelance marketplaces — Upwork, Fiverr, Malt, and Freelancer.com — by collecting a stated number of live listing records per platform, saving every record with its source URL, and labelling each conclusion with the evidence that supports it. Use this whenever the user wants to know what freelance work is in demand, what a skill or service sells for, whether a niche is saturated or emerging, which platform to list a service on, how a market is trending over time, or wants competitor/pricing research on any of these four sites — including when they name only one platform, describe the goal in their own words ("is there money in X", "what should I sell", "who else offers this", "부업 시장 조사"), or ask to re-run a previous scan for comparison.
---

# Freelance Market Scan

A market claim is only worth as much as the count behind it. This skill exists to make that count
explicit: how many records were collected, from which surface, and which conclusions that sample
can and cannot support.

Two failure modes to design against. The first is a confident report built on a handful of
listings — §3 and §4 exist for that. The second is subtler and cost a whole run before it was
caught: **a cheap measurable proxy quietly taking the place of the concept it was standing in
for.** §4 exists for that one, and it comes before everything else for a reason.

## 1. What each platform can answer, and how much it will give you

Capacities were measured directly (2026-08-16). They set what any quota can legitimately ask for.

| Platform | Surface | Records per request | Max per term | Demand data? |
|---|---|---|---|---|
| **Freelancer.com** | public REST API | ~100 per response | **complete** — `freelancer_api.py --limit N` walks `offset` for you (measured: 201 unique for skill 13 over 4 calls, vs. 97 from a single call) | **Yes, strongest.** Exact epoch timestamps, `from_time` windows |
| **Upwork** | job search | 10 cards/page, `&page=N` | complete (119 results = 12 pages) | **Yes, strong.** "Posted X ago" + `sort=recency` + exact facet counts |
| **Upwork** | job detail page | 1 | — | **Yes.** Full body, proposal count, client hire history, spend |
| **Upwork** | project catalog | 24/load, **no working page param** | 24 (JS "Load More" only) | No dates at all |
| **Fiverr** | gig search | 48 slots → **~47 distinct** | **~660** (15 pages for 735 results) | **No.** No creation date exists anywhere |
| **Fiverr** | gig detail page | 1 | — | No — but carries **review count and total orders**, the only proven-revenue evidence on any of the four |
| **Malt** | tag page `?p=N` | 100/page | **~324** (p4=58, p10=0, ~10% cross-page overlap) | **No.** No mission board logged out |
| **Malt** | search `/s?q=` | 24 | **24, and only for the first query of a session** — the signup wall closes after one search, page 1 included | No — but this is the only exact-facet surface |

**Only Freelancer.com and Upwork carry demand.** Fiverr and Malt list supply. This is not a
preference, it is what the sites publish — a "this niche is hot" claim sourced from Fiverr gig
counts is unsupported no matter how many gigs were counted. Say so rather than dressing it up.

**Fiverr is the fragile one, and §3 now spends more navigations there.** Blocking is per-IP and
shared across every tab and agent in the session. In a multi-term `standard` scan, expect **at
least one CAPTCHA** — it happened on 4 of 4 attempts on the day these capacities were measured.
That is not a reason to skip Fiverr; it is a reason to sequence Fiverr's work so the
highest-value reads (search page 1, facet panel) happen before the optional ones (gig detail
pages), and to treat a block as a partial result rather than a failed run.

## 2. Scan parameters — settle the numbers before collecting

Ask the user for these unless they've already said. Offer the defaults; don't interrogate them.

| Parameter | Default | Notes |
|---|---|---|
| **Search terms** | — | Minimum 2. See below for why one is never enough. |
| **Depth** | `standard` | `quick` / `standard` / `deep`, defined in §3 |
| **Platforms** | all four | Drop any the question can't use, and say which and why |
| **Comparison baseline** | previous scan if one exists | Enables real trend claims |

**Personal fit — ask once, accept "skip".** These three decide which definition of *opportunity*
§4 uses, so ask them at the start of every run:

| Parameter | Used for |
|---|---|
| Tech stack / what you can actually build | filters candidates to buildable ones |
| Hours available per week | filters out work whose typical scope exceeds it |
| Minimum acceptable rate or project size | filters out priced-out-of-reach work |

**If the user declines or skips any of them, do not ask twice and do not stall.** Fall back to
§4's Path B — collect every candidate with a proven pain point, a proven audience, and proven
revenue, regardless of whether the user could personally deliver it. Path B is a legitimate
output, not a degraded one: "here is where money demonstrably changes hands" is useful even to
someone who can't serve that market yet. State in the report which path was used.

**If the topic has more than one axis, split the terms across them explicitly.** "Agent harness
*and* MCP servers" is two markets sharing a sentence, and a term set that drifts onto one of them
produces a report that looks complete while one axis sits at zero records. Name the axes before
choosing terms, give each **at least 2 phrasings**, and label which term serves which axis in the
report's collection summary — otherwise a later reader cannot tell whether an axis was weak in
the market or merely under-searched.

**Why a single term is never enough:** on Fiverr, `/gigs/mcp` reported 1,502 services while
`/search/gigs?query=mcp server` reported 735 for the same concept — a 2× gap from wording alone.
Any market size read from one term is an artefact of that term. Collect at least two phrasings
(e.g. `MCP`, `MCP server`, `Model Context Protocol`) and report the spread.

**Always measure two reference niches alongside the target**, whatever the topic:

- a large mature one (e.g. `python`, id 13)
- a comparable emerging one (e.g. `claude_code`, id 3159)

Re-measure them every run rather than hardcoding — they drift. Absolute thresholds like "50+ jobs
means a good market" are invented; a ratio against a niche of known character is defensible.

**Measure the reference niches on the supply side too** — their Fiverr result count and Malt tag
count, not just their Freelancer.com demand. This costs two extra searches and it is the only
thing that makes a gap claim possible at all (§4). A run that measures reference demand but not
reference supply can compute a demand:supply ratio and then has nothing to compare it against —
which is exactly how a real gap finding degrades into an unusable `HYPOTHESIS`.

## 3. Depth tiers — what each one actually collects, per term

| | `quick` | `standard` | `deep` |
|---|---|---|---|
| Terms | 2 | 3-5 | 5-10 |
| Freelancer.com | counts + 100 records | counts + **full enumeration** | full + co-occurrence expansion |
| Upwork jobs | headline + facet panel | + 3 pages (30 cards) | + walk `sort=recency` to the window edge |
| **Upwork job bodies** | 0 | **15 detail pages** (proposals, client hires, full text) | 30 |
| Fiverr | 1 page (~47 gigs) | 1 page + facet panel | 3 pages (~140), IP budget permitting |
| **Fiverr gig bodies** | 0 | **10 gig pages** (review count, packages, scope) | 20 |
| **Upwork catalog (supply)** | 0 | **1 load (24 services, hard cap)** | 1 load |
| Malt | search facets only | facets + 1 tag page (100) | facets + full tag series (~324) |
| **Reference-niche supply** | 0 | **both, on Fiverr + Malt** | both, all surfaces |
| **Per-candidate measurement** | 0 | **1 Fiverr search + 1 Upwork search each** | + Malt tag each |
| Niche expansion rounds | 0 | 1 | until dry, max 3 |

Every row above is **per search term**, except the last two, which run once per scan.

**The Upwork catalog row is deliberately included despite being statistically too small.** 24 is a
hard ceiling — the "Load More" control is JS-only and no page parameter works — so the count is a
presence-and-price signal, never a supply denominator. Any figure derived from it carries
`SAMPLED (n≤24)` and an explicit sentence in the report saying it is too small to be stable. Its
value is that it is the only supply reading taken on the *same site* as a demand reading, so it
sanity-checks the cross-platform gap ratio without being asked to carry it.

`quick` answers "does demand exist and what does it pay". `standard` supports a niche and gap
verdict. `deep` is for discovering niches the user hasn't named yet.

**Per-candidate measurement needs both sides *and* both platforms.** Fiverr gives the supply
count for the gap test; Upwork gives the headline count plus the `Client history` facet, which is
the only place the Path B audience test (§4) can be read. A candidate measured on Fiverr alone
can never pass Path B — the test would have no data, so every candidate would fail for a reason
that is about the collection plan rather than the market.

### Navigation budget — count it before dispatching

Browser requests, not per term but for the whole scan, so the number can be checked against
Fiverr's tolerance:

| | `quick` (2 terms) | `standard` (4 terms) | `deep` (6 terms) |
|---|---|---|---|
| Upwork | 2 | 12 + 60 bodies + 4 catalog + 5 candidate = **81** | ~210 |
| **Fiverr** | 2 | 4 + 40 bodies + 5 candidate + 2 reference = **51** | ~140 |
| Malt | 1 | 1 search + 4 tag pages + 2 reference = **7** | ~20 |
| Freelancer.com | 0 (API) | 0 (API) | 0 (API) |
| **Total** | **~5** | **~139** | **~370** |

**A `standard` scan is an attended run, not a background job.** §1 records a Fiverr CAPTCHA on 4
of 4 attempts at a small fraction of 51 navigations, and the quota is completed rather than
degraded (§7) — so plan on **roughly 5-10 manual CAPTCHA solves** across a 4-term scan and tell
the user that before dispatching, so they can choose a smaller depth if they aren't free to sit
with it. Order Fiverr's work so that each block costs as little progress as possible: search and
facet reads first (they carry the gap test), gig bodies last.

**The bolded rows are the ones that make §4's definitions reachable.** Bodies are where a pain
point is stated in words; a tag taxonomy of a few thousand fixed skill names cannot express one.
Candidate supply is the denominator of every gap claim. Dropping either row silently converts
this skill back into a category-counter.

## 4. Definitions — what "niche", "gap", and "opportunity" each mean here

Read this before §5, and check every sentence of the report against it.

An earlier version of this skill defined a niche as *"a tag appearing in ≥20% of demand
records."* That is a definition of a **large adjacent category** — a tag crosses 20% precisely by
being broad — so the loop was structurally incapable of returning a niche and returned five big
categories instead, confidently. The lesson generalises: when a concept is hard to measure and a
proxy is easy, name the substitution out loud or it will happen silently.

Three distinct things, three distinct tests.

### Niche — a narrow, coherent pocket of demand

Platform data alone settles this. Both tests are bands, and both are **relative** — there is no
absolute listing count anywhere in this skill, on purpose.

- **Size band:** demand sits **at or above the emerging reference niche and below the mature
  one**, measured **on the same platform** as the reference.
- **Co-occurrence band:** share of the seed's demand records is **within 3%–25%**.

Why no absolute floor: Freelancer.com's `active_total` is a rolling ~7-day window while Upwork's
"N jobs found" counts everything still open, so a single number like "15 listings" means two
different things depending on which platform answered — and both meanings drift as the whole
market grows. Comparing against two niches of known character, re-measured the same day on the
same surface, survives all of that.

The bands matter more than any single edge. Above the mature reference you have a category, not a
niche; below the emerging one you have noise. Report the candidate's number **and both reference
numbers** side by side so the reader can see exactly where it sat and disagree if they want.

### Gap (공급 부족) — demand outruns supply, relative to normal

- **`(demand ÷ supply)` for the candidate, divided by the same ratio for each reference niche,
  > 1.5** — and computed against **both** references, not the more flattering one.

Units cancel in that ratio-of-ratios, which is the *only* reason an Upwork job count may be set
against a Fiverr gig count. A raw cross-platform ratio on its own (`119 jobs : 735 gigs`) is not
a finding and must not be reported as one.

### Opportunity — a niche with a gap that someone can actually win

Two paths, decided by whether the user gave §2's personal parameters.

**Path A — personal parameters supplied.** Niche + gap + all three of:
buildable with the stated stack · typical scope fits the stated weekly hours · typical price
clears the stated minimum. Evidence for scope and price comes from the bodies read in §3.

**Path B — parameters declined (the default fallback).** Niche + gap + all three below. Path B
ignores who the user is and asks only whether money demonstrably moves here.

| Path B test | Minimum evidence | Read from |
|---|---|---|
| **Pain point is real** | the same problem stated in **≥25% of the bodies read for that term** (25 bodies at `standard`, so ≥7), quoted verbatim in the report | Upwork job bodies, Fiverr gig descriptions |
| **Audience is real** | buyers are repeat buyers, not one-offs: Upwork `Client history` facet **≥30% at "10+ hires"**, or ≥50 total Fiverr reviews across the term's page-1 gigs | Upwork facet panel, Fiverr gig cards |
| **Revenue is real** | **≥3 gigs with ≥10 reviews each** (each review implies a completed paid order), or Upwork fixed-price facet showing **≥10 postings at $500+** | Fiverr gig pages, Upwork budget facet |

Those three floors are starting values — report each one's measured number next to the reference
niches' same numbers, so a reader can see whether the floor was generous or strict for this
market rather than trusting the constant.

### Evidence table — every claim, and the §3 row that must have run

A claim whose collection row did not run does not go in the report as a hedged sentence. It does
not go in at all. This column exists because the two claims that failed in the last full run were
exactly the two with no matching collection row.

| Claim | Minimum evidence | Requires §3 row |
|---|---|---|
| "Demand exists for X" | exact count from ≥1 demand platform, on ≥2 term phrasings | FL counts / Upwork headline |
| "Demand is growing" | FL velocity ratio (24h ÷ active), **or** ≥2 snapshots ≥7 days apart | FL counts |
| "X is emerging vs. mature" | velocity ratio vs. **both** reference niches | FL counts + references |
| "It pays $N" | **n ≥ 20** listings; report median, range, and n | Fiverr/Malt/Upwork listings |
| "It's saturated" | Upwork proposals from ≥10 detail pages, **or** Fiverr New Seller facet share | **Upwork job bodies** |
| "Competitors package it as Y" | ≥10 full listing bodies read, not just titles | **Fiverr gig bodies** |
| "Z is a niche" | the two niche tests above | FL/Upwork co-occurrence |
| "Z is underserved" | the gap test above, vs. **both** references | **per-candidate supply + reference supply** |
| "Z is an opportunity" | Path A or Path B in full | **bodies + candidate supply** |
| **Any trend claim from Fiverr or Malt alone** | **Not supportable in a single run** — omit or mark as requiring a second snapshot | — |

**Why n ≥ 20 for prices:** below roughly ten listings a single outlier moves the median enough to
flip a recommendation. Twenty is also cheap — one Fiverr page yields ~47, one Malt tag page 100.
Report n every time; a median without its n is not a finding.

**Label every number in the report:** `MEASURED` (read off a platform, with URL) · `DERIVED`
(computed from ≥2 measured numbers) · `SAMPLED (n=…)` · `HYPOTHESIS` (reasoning past the data —
must be visibly marked).

## 5. Niche discovery — the loop, and where its candidates come from

1. **Build the co-occurrence base from Upwork job cards first.** Each card carries client-side
   tags and matches the search term directly, which is what makes it usable. Freelancer.com's
   API is the better *measuring* instrument (exact counts, timestamps) but a poor *candidate
   source* — see the contamination check below.
2. **Contamination check, before counting anything.** For each seed skill/term, compute what
   fraction of the base its records represent. If one broad catch-all supplies **>50% of the
   base**, the tally is measuring that catch-all, not the topic. Say so and either drop it or
   count it separately. In the last full run, 60 of 75 Freelancer.com records came from the
   generic `AI Development` (id 2986) bucket while the actual topic skills supplied 5 — every
   "niche" that emerged was a description of that bucket.
3. **Candidates = tags inside the 3%–25% band** (§4) and not already measured. Log the tags
   dropped at each edge, with their share — the ones just under the floor are where the specific,
   interesting work tends to sit, and a reader deserves to see what was cut.
4. **Measure each of the top 5 candidates on both sides**: demand (one Freelancer.com API call,
   plus an Upwork headline count) *and* supply (one Fiverr search count). Demand alone cannot
   produce a gap verdict, so a demand-only measurement is not a shortcut, it is a dead end.
5. **Apply the §4 tests** and record, per candidate, which test it failed.
6. Repeat from step 1 with any candidate that passes, until a round produces **zero** new
   candidates in-band, or 3 rounds, whichever first.

## 6. Workflow

1. **Settle parameters** (§2), including the personal-fit question, and state which platforms are
   in and out with one line of why. Note which opportunity path (§4) the run will use.
2. **Create the output directory** in the project — these accumulate so future runs can diff:
   ```
   <project>/market-scans/<YYYY-MM-DD>-<topic>/
   ├── raw/{freelancer-com,upwork,fiverr,malt}.md   # every record + source URL
   ├── snapshot.json                                 # headline counts, for diffing
   └── report.md
   ```
   If a previous scan exists, read its `snapshot.json` first and lead the report with the change.
3. **Dispatch one subagent per platform, never two on one site.** Verified: a second tab opened
   against Fiverr seconds after the first triggered a CAPTCHA immediately. Send them in one
   message so they run in parallel. Each agent gets:
   - its own tab (`tabs_create` once, then that tabId in *every* call)
   - its reference file to read first: `references/<platform>.md`
   - **its numeric quota from §3** — state the record target explicitly, not "gather some data"
   - its output path, and the rule that every record carries its source URL
   - a **filename prefix** for scratch files — sibling agents share one scratchpad and have
     overwritten each other's files mid-run
   Freelancer.com's agent needs no browser: point it at `scripts/freelancer_api.py`.
4. **Run the completeness gate** (§8) before analysing.
5. **Analyse** using §4, always against the reference niches. **The co-occurrence tally (§5) is
   the orchestrator's job, not any platform agent's** — it reads `raw/upwork.md` and
   `raw/freelancer-com.md` together and counts across both. A platform agent asked to do it can
   only see its own site, which is how a tally ends up describing one platform's taxonomy rather
   than the topic.
6. **Write the report yourself** (§9). Subagents are blocked from writing report files — they
   return their findings as text and the orchestrator persists them. Only `raw/*.md` and
   `snapshot.json` are written by the platform agents.

## 7. 🔴 CAPTCHA protocol — stop and hand the tab to the user

You cannot solve CAPTCHAs and must not try; retrying deepens the block.

**Detect:** Fiverr `"It needs a human touch"` / `ERRCODE PXCR…`; any `"Verify you are human"` or
Turnstile widget; an Upwork/Malt interstitial still present after ~10s.

**Distinguish a flat deny** — Cloudflare's `"Sorry, you have been blocked"` has no widget, so the
user cannot fix it either. Report it as a blocked host and route around it at the planning level
(`en.malt.fr` denies while `www.malt.fr` works fine). Malt's signup wall is likewise **not** a
CAPTCHA — do not escalate it, just record the shortfall.

**Subagent:** stop immediately, no retry, no host-switching. First line of the return, exactly:

```
CAPTCHA_BLOCKED: tabId=<tab> url=<url> code=<code or none>
```

then whatever was collected — partial data still counts toward quota.

**Main agent:** front the tab with `tabs_select`, then tell the user right away — which tab, URL,
and code — and ask them to complete it. Let the other platforms' agents keep running; they are
independent. On confirmation, verify the page actually cleared before resuming — a user saying
"done" and the page actually being clear are two different facts, and only the second one is
evidence.

**Blocks interrupt the scan; they do not shrink it.** Resume from the blocked URL and carry the
quota to completion, escalating again as many times as it takes, rather than substituting a
cheaper source or quietly settling for what was collected. A gap verdict computed from a
half-measured supply count is worse than a slow scan, because nothing downstream shows that the
denominator was short.

Two things make repeated escalation survivable, and both are the collecting agent's job:

- **Append to `raw/<platform>.md` as each term finishes**, never only at the end. A block that
  costs a resumed navigation is an inconvenience; a block that costs an hour of unwritten
  collection is a lost run.
- **Keep a running count of escalations** and return it. The report states how many times the
  user was interrupted, so the true cost of a scan at this depth is visible when choosing the
  depth next time.

## 8. Completeness gate — run before writing anything

Check each, and state the result in the report rather than quietly proceeding:

- [ ] At least one **demand** platform returned data (else: no demand claim is possible at all)
- [ ] At least **2 term phrasings** measured per topic
- [ ] Both **reference niches** measured this run — **demand and supply**
- [ ] **Bodies read for every term**, counted per term (else: no pain-point, packaging, or
      saturation claim for that term — a term short on bodies fails alone, it does not borrow
      another term's reading)
- [ ] **Every niche candidate has a supply number** (else: no gap or opportunity claim)
- [ ] Contamination check (§5.2) run and its result recorded
- [ ] Every price claim has **n ≥ 20**, or is dropped
- [ ] Every trend claim has a velocity ratio or a prior snapshot, or is dropped
- [ ] Every platform's actual record count is recorded — including shortfalls from blocks

A failed gate is a finding, not an embarrassment. "Fiverr was CAPTCHA-blocked after 47 gigs, so the
price median is n=47 from one page rather than the planned 140" is a better report than silence.

## 9. Report format

```markdown
# <Topic> — Market Scan (<date>)

## Answer
3-5 sentences answering exactly what was asked. Name which opportunity path (§4 A or B) was used.

## Collection summary
Platform | records collected | target | surface | blocked?
Bodies read, **per term**. Term phrasings used, which topic axis each serves, and the spread
between them. **How many times the user was interrupted to clear a CAPTCHA** — this is the real
price of the depth tier and belongs where the next person choosing a tier will see it.

## Demand            [MEASURED unless noted]
Counts per term per platform, each with its URL. Velocity ratios vs. both reference niches.

## Supply and pricing   [SAMPLED — n stated on every figure]
Median, range, n. Distribution across platforms.

## Niches found
Each with: demand count shown **beside both reference niches' counts** (the size band), the
co-occurrence share and where it sat in the 3–25% band, supply count, gap ratio vs. both
references, and the Path A/B tests it passed. Mark any figure resting on the Upwork catalog
`SAMPLED (n≤24)` and say in words that it is too small to be stable.

## Rejected candidates      ← never omit this section
Every candidate that was measured or considered and did not make it, with the exact reason:
which test it failed, and its number vs. the threshold. Include tags cut at both edges of the
band, with their shares. A reader must be able to disagree with a rejection.

## Pain points observed     [quoted verbatim, with source URLs]
The recurring problems stated in the bodies read, with how many bodies each appeared in.

## Limits
Gate failures, blocks, quota shortfalls, and every claim that could not be supported.
```

**When nothing passes, say so plainly** — "no candidate met the niche + gap tests this run" —
then give the full Rejected candidates section, why the run came up empty (contaminated base?
supply never measured? bodies not read?), and what a follow-up would have to collect. An empty
result with a complete rejection log is a real finding. Weak candidates promoted to fill space
are not, and they read as conclusions no matter how they are labelled.

Write `snapshot.json` beside it — headline counts per platform per term, plus the collection
counts — so the next run produces a real time series rather than another isolated snapshot.

Save local files and give paths; don't publish as an Artifact unless asked.

## 10. Browser mechanics that will otherwise cost a run

- **`read_page`, not `get_page_text`** — the latter returns nav chrome only on Fiverr and errors on
  Upwork interstitials. On Fiverr, `javascript_tool` running `document.body.innerText` is cheaper
  than `read_page` *and* recovers review counts the accessibility tree omits.
- **Prefer `javascript_tool` over navigating.** Same-page reads cost no HTTP request and have never
  triggered bot detection. This is the single best way to stay under Fiverr's radar.
- **Upwork and Malt need a wait:** `navigate` → `wait` 4-5s → read. Fiverr usually renders at once.
- **Malt search is one query per session.** The signup wall closes after the first `/s?q=`,
  page 1 included, and clearing cookies does not reopen it. Spend that single search on the term
  whose exact facet counts matter most, and get everything else from tag pages.
- **Trees are enormous** — 50KB (Upwork) to 264KB (Malt tag pages). Pass a large `max_chars`, scope
  with `ref_id`/`depth`, or query the DOM. Upwork `/services/*` exceeds the tool's hard cap; use
  targeted DOM queries there.
- **Dedupe correctly.** Fiverr's `data-gig-id` is `<gigId>_<index>` — split on `_` or every page
  looks perfectly unique. Malt tag pages overlap ~10% across `?p=N`; dedupe globally by handle and
  stop on a zero-result page, not on a missing `rel="next"`.
- **Read headline counts from page 1 only.** Fiverr's "N results" string reports the *remainder* on
  the last page (page 15 read "8 results" for a 735-result query) — reading it from an arbitrary
  page silently corrupts a trend series.
- **`find` only searches the last cached `read_page` tree** — call `read_page` first.
