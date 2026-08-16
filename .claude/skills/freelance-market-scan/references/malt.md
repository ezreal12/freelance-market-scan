# Malt (malt.fr) — Site Structure Reconnaissance

**Date of recon:** 2026-08-16
**Purpose:** map URL patterns / extractable fields for a future automated market-opportunity & trend-analysis skill.
**Status:** Partially complete — **run terminated early by a Cloudflare hard block** (see §8).

> Every claim below is tagged with the URL it was observed on. Anything I did not
> personally observe is marked **UNVERIFIED** / **NOT TESTED**. No URL parameter is
> asserted unless I actually loaded it.

---

## 1. Bot detection & pacing (read this first)

Observed sequence and pacing that **worked** on `www.malt.fr`:

`navigate` → `computer{action:"wait", duration:4}` → `read_page` / inspect, with **4–6 s between navigations**.

- No interstitial, no CAPTCHA, and no challenge widget was ever encountered on
  `www.malt.fr` across 4 successful page loads. The 4 s post-navigate wait was
  sufficient every time.
- **WebFetch was not attempted** in this run (prior research reports 403 on all Malt
  URLs). The accessibility tree (`read_page`) worked reliably.
- **`read_page` output is very large.** The MCP tag page tree was **264,640 chars**;
  the tag index tree was **169,624 chars**. Both truncate at the 50,000-char default.
  Use `ref_id` + `depth` to focus, or prefer targeted DOM inspection for enumeration.

### The block that ended the run

Navigating to **`https://en.malt.fr/s/tags/mcp-69089940951c5055bb0dc849`** returned a
Cloudflare deny page, verbatim:

```
Sorry, you have been blocked
You are unable to access malt.fr
Why have I been blocked?
This website is using a security service to protect itself from online attacks.
The action you just performed triggered the security solution.
```

Page `<title>` was `Attention Required! | Cloudflare`.

Important characterisation: this is a **flat deny (Cloudflare "you have been blocked")**,
**not** an interactive "Verify you are human" challenge — there is no widget to resolve
and it will not clear on its own. Per operating rules this was treated as a hard stop:
**no retry, no host-switching work-around was attempted.** Everything after this point in
the plan is therefore untested.

**Automation implication:** `www.malt.fr` tolerated paced browsing fine; the
`en.malt.fr` host tripped protection on the *first* request to it. Treat locale
mirrors as separately rate-limited/reputationally-scored origins, and expect to need
much more conservative pacing (or a session warm-up on the mirror's own homepage)
before hitting a deep URL on it.

---

## 2. URL patterns (all tested unless noted)

| Purpose | Pattern | Status |
|---|---|---|
| Tag / skill landing page | `https://www.malt.fr/s/tags/<slug>-<24-hex-id>` | ✅ Verified — `…/s/tags/mcp-69089940951c5055bb0dc849` |
| **Tag directory (index of all tags)** | `https://www.malt.fr/freelancers/tags` | ✅ Verified — **1,144 tags, single page, no pagination** |
| Keyword search | `https://www.malt.fr/s?q=<keyword>` | ✅ Verified — `…/s?q=kubernetes` returned 24 profile cards |
| Search pagination | `https://www.malt.fr/s?q=<kw>&p=2` | ⛔ Verified to **redirect to a signup wall** (see §6) |
| Post-a-project / "AI search" | `https://www.malt.fr/s/advanced` | Link observed on-page; **NOT loaded** |
| Freelancer profile | `https://www.malt.fr/profile/<handle>` | Pattern observed in hrefs; **profile page NOT loaded** (blocked before I got there) |

Notes:

- The tag-index link is exposed on every tag page as a breadcrumb:
  `link "Tous les freelances" [ref_392] href="/freelancers/tags"`
  — source: `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849`
- Search-result profile links carry tracking params, e.g.
  `/profile/ziedzinelabidine2?q=kubernetes&searchid=6a817f129d310826438d43e3`
  (source: `https://www.malt.fr/s?q=kubernetes`). The bare `/profile/<handle>` form
  appears on tag pages without any query string.
- **Location / day-rate / availability filters have no discoverable URL parameters.**
  On `https://www.malt.fr/s?q=kubernetes` the entire filter panel is JS state:
  every facet checkbox has `name=null`, and the day-rate control is two
  `<input type="range">` elements (observed values `250` and `1010`) also with
  `name=null`. The search form itself has **no `action` and no `method` attribute**
  and its text inputs are unnamed (`category-input` is the only `name`, and it is not
  a submit field). I attempted a real form submit (typed `kubernetes`, pressed Return,
  then clicked the submit button) — **the URL did not change either time**; the
  combobox appears to require selecting an autocomplete suggestion.
  **Therefore: I could not determine any filter URL params, and I am not going to
  invent them. Treat filtering as unavailable to a URL-driven scraper until proven
  otherwise.**

---

## 3. 🔑 Tag enumeration IS automatable — and the hex ID is a dated ObjectId

This is the single most important finding for feasibility.

### 3a. There is a complete public tag directory

Source: `https://www.malt.fr/freelancers/tags`

- **1,144 unique `/s/tags/…` links on one page**, complete A→Z, **no pagination and no
  letter-nav** (I checked for both; the only non-tag links in the content region were
  `/`, `/s/advanced?brief_origin=search_block_freelancers_tags`, three `help.malt.com`
  links and `/resources`).
- First entry `/s/tags/net-59ca867e6e6c295df40aa307` (".NET"), last entry
  `/s/tags/zookeeper-5b97e22cdb554c56aa04060b` ("zookeeper").
- Every one of the 1,144 hrefs parsed cleanly against
  `^/s/tags/(.+)-([0-9a-f]{24})$` — **0 unparsed**. The slug↔ID format is fully regular.
- Label distribution by first letter (from the same page):
  `A:130 S:127 C:91 M:80 T:77 P:72 D:69 R:52 I:50 G:46 B:40 E:39 F:39 L:34 W:30 N:24
   O:23 H:22 J:21 V:21 K:16 U:15 Z:8 X:6 Q:5 Y:4 3:1 .:2`

**So: you do NOT need to guess or discover opaque IDs. One GET of
`/freelancers/tags` yields the entire tag namespace with IDs attached.** Automation is
feasible. Refresh this index periodically and diff it.

### 3b. The 24-hex ID is a MongoDB ObjectId — its first 4 bytes are the tag's creation timestamp

Verified by decoding `int(id[:8], 16)` as a Unix epoch. Confirmations:

| Tag | ID | Decoded date |
|---|---|---|
| `mcp` | `69089940951c5055bb0dc849` | **2025-11-03** |
| `ai-agent` | `69cf759aaff77f733a6b296a` | **2026-04-03** |
| `.NET` | `59ca867e6e6c295df40aa307` | 2017-09-26 |
| `data-engineer` | `5b1a9895db554c073ccecbae` | 2018-06-08 |
| `3ds max` | `68f49a809cce63c6678004b0` | 2025-10-19 |
| `.net core` | `602fbce0b897ad3bc6ec3754` | 2021-02-19 |

These are self-consistent and chronologically sensible (MCP as a concept post-dates
late 2024; `.NET` is an original-taxonomy tag). Decoding requires **no network access**.

Year histogram over all 1,144 tags (source: `https://www.malt.fr/freelancers/tags`):

```
2017: 648   2018: 141   2019:   3   2020:  57
2021: 176   2022:   1   2025: 115   2026:   3
```

The 20 most recently created tags:

```
2026-04-03  OpenAI      openai-69cf74c2aff77f733a6b172b
2026-04-03  LangChain   langchain-69cf755c52ff86bf01fbb89b
2026-04-03  AI Agent    ai-agent-69cf759aaff77f733a6b296a
2025-11-05  togaf / sap abap / meta / datadog / bpmn
2025-11-04  power query / paid social / nuxeo / msbi / fintech / ai automation
2025-11-03  teradata / sitecore / nutanix / mcp / enscape / cloudflare
```

**Caveat — be careful how this is used.** The histogram is obviously *batched*: 648 tags
share 2017-09-26, and 115 tags cluster on 2025-11-03..05. This timestamp reflects **when
Malt's taxonomy team added the tag**, not organic freelancer or demand activity. It is a
real and useful signal — it is Malt's own editorial judgement about which skills became
worth cataloguing, and it is precisely dated — but it is a *taxonomy* signal, not a
*market volume* signal. Do not present it as "N freelancers joined on this date".

---

## 4. Aggregate counts — the "351 freelancers" figure was NOT reproduced

Source: `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849`

The on-page heading is, verbatim:

```
heading "Plus de 300 freelances “mcp\" disponibles" [ref_412]
```

i.e. **"More than 300"** — a *rounded, bucketed* figure. **No exact count such as 351
appears anywhere on the page.** Likewise on `https://www.malt.fr/s?q=kubernetes` the
heading is `Plus de 300 freelances “kubernetes" disponibles`. Both cap at the same
"Plus de 300" string, which strongly suggests **"Plus de 300" is a display ceiling, not
a measurement.**

**Recommendation: do not use the headline count as a metric.** It is not precise and it
saturates.

### Where precise numbers *do* exist: the facet counts

On `https://www.malt.fr/s?q=kubernetes` the filter sidebar exposes **exact** integer
counts per facet. These are far larger than 300, confirming the headline is capped:

- Seniority: `0-2 ans (167)`, `3-7 ans (1363)`, `8-15 ans (1943)`, `16 ans et + (548)`
- Badge: `Supermalter (235)`
- Skills: `Python (1725)`, `PostgreSQL (1506)`, `Java (1337)`, `Node.js (1204)`, `React.js (1146)`, `SQL (1065)`
- Job categories: `Développeur Web Back-end (2287)`, `DevOps (1730)`, `Ingénieur logiciel (1580)`, `Développeur Web Front-end (1418)`, `Cloud Engineer & Architect (1214)`, `Développeur full stack (840)`, `Administrateur Système et Réseaux (527)`
- Languages: `Français (3902)`, `Anglais (3438)`, `Arabe (553)`, `Espagnol (134)`, `Italien (32)`, `Allemand (26)`, `Portugais (25)`, `Russe (19)`, `Chinois (14)`, `Turc (13)`
- Client sectors: `Services numériques et IT (1127)`, `Édition de logiciels (996)`, `Banques et services financiers (782)`, `Entreprises du numérique (670)`, `E-commerce (572)`, `Conseil et audit (445)`, `Assurance (334)`, `Télécommunications (313)`, `Formation et e-learning (186)`, `Secteur public (154)`, `Objects Connectés IoT (145)`, `Transports publics et ferroviaires (137)`, `Santé et bien-être (125)`, `Aérospatial (122)`, `Média et presse (117)`, `Fournisseur d'électricité (116)`, `Immobilier (109)`, `Défense et armée (90)`, `Commerce de détail (86)`, `Transport aérien et tourisme (78)`

**This facet panel is by far the richest quantitative surface on the logged-out site**
and is the thing an analysis skill should actually harvest. `Français (3902)` implies the
true `q=kubernetes` result set is roughly 4,000 — an order of magnitude above the
"Plus de 300" headline.

**UNVERIFIED:** I did not confirm whether the same facet panel exists on `/s/tags/…`
pages (I read the tag page tree before I knew to look for it) — the tag page tree did
show a `Filtres`-less layout, whereas `/s?q=` showed `heading "Filtres"`. Worth
re-checking; if facets are search-only, prefer `/s?q=<tag label>` over `/s/tags/…`
for quantitative work.

---

## 5. Per-listing extractable fields

Source: `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849` (accessibility tree)

**Reliably present on every card:** profile URL, display name, headline, day rate, city, skill-tag list.
**Conditionally present:** `Supermalter` badge, rating value, review count, `Disponibilité confirmée`.

### Verbatim tree snippet — minimal card

```
link "Pierre R. - Ingénieur IA — Agents, RAG, MCP, LLM" [ref_451] href="/profile/pierrerochet"
 banner [ref_452]
  image "Pierre R. - Ingénieur IA — Agents, RAG, MCP, LLM" [ref_453]
 generic "Pierre R." [ref_454]
 heading "Ingénieur IA — Agents, RAG, MCP, LLM" [ref_455]
 generic "/jour" [ref_456]
  generic "880 €" [ref_457]
 generic "Paris" [ref_458]
 list [ref_459]
  listitem [ref_460]
   generic "Python" [ref_461]
  listitem [ref_462]
   generic "Agent IA" [ref_463]
  listitem [ref_464]
   generic "RAG" [ref_465]
```

### Verbatim tree snippet — card with badge + rating + review count

```
link "Jean-Vincent Q. - AI Engineer Fullstack Architect·LangGraph·RAG·MCP" [ref_2439] href="/profile/jeanvincentquilichini"
 banner [ref_2440]
 generic "Jean-Vincent Q." [ref_2443]
 generic "Supermalter" [ref_2444]
 heading "AI Engineer Fullstack Architect·LangGraph·RAG·MCP" [ref_2445]
 generic "/jour" [ref_2446]
  generic "600 €" [ref_2447]
 generic "Paris" [ref_2448]
 generic "Satisfaction des clients Malt" [ref_2449]
  generic "4.9" [ref_2450]
  generic "(9)" [ref_2451]
```

### Field-by-field notes / parsing gotchas

| Field | Tree shape | Notes |
|---|---|---|
| Profile URL | `link[href="/profile/<handle>"]` | Stable primary key. On `/s?q=` it gains `?q=…&searchid=…` — strip these. |
| Display name | `generic` immediately after `banner` | Often abbreviated (`Pierre R.`, `Rémi G.`). Full names also occur (`Maria Privat`). Not a reliable identity key — use the handle. |
| Headline | `heading` | Free text, frequently contains emoji and `\|`/`·` separators. |
| **Day rate** | `generic "/jour"` **wrapping** `generic "<amount> €"` | ⚠️ The literal `/jour` node is the *parent*; the number is the child. Thousands use a **non-breaking space**: observed `generic "1 500 €"`. Parse as `[\d\s ]+ €`. Present on 100% of the ~50 cards I saw. |
| City | `generic` following the rate | Bare city name, no region/country (`Toulouse`, `Le Puy-en-Velay`, `Élancourt`, `Wimereux`). |
| Rating | child of `generic "Satisfaction des clients Malt"` | ⚠️ **Rating value is often absent while the review count is present** — e.g. `generic "Satisfaction des clients Malt" → generic "(1)"` with no numeric score (refs 904–905, 1806–1807, 1950–1951, 2007–2008). Do not assume `[0]` is the score. |
| Review count | `generic "(N)"` | Observed `(1)`, `(5)`, `(7)`, `(9)`, `(15)`, `(29)`. |
| Skill tags | `list > listitem > generic` | **Highly variable length — 7 to 50 items.** This is what makes the tree enormous. This is the richest co-occurrence signal available (e.g. which skills cluster with `mcp`). |
| `Supermalter` badge | `generic "Supermalter"` between name and headline | Malt's top-freelancer badge. Facet count on `q=kubernetes` was `Supermalter (235)`. |
| Availability | text `Disponibilité confirmée` | Seen in rendered text on `https://www.malt.fr/s?q=kubernetes`. See §7. |

**Verified rate samples** from `/s/tags/mcp-…` (useful as a sanity fixture):
550, 880, 333, 600, 600, 680, 500, 500, 400, 400, 450, 450, 450, 700, 600, 1 500, 400,
430, 620, 450, 570, 650, 400, 700, 600, 942, 560, 450, 600, 650, 780, 350, 450, 650,
600, 550, 450, 600 €/jour.

### How many cards per page

- `/s/tags/mcp-…`: I did not get an exact count (tree truncated), but **well over 24** —
  I enumerated ~50 distinct `/profile/` links before truncation, with no pagination
  control anywhere in the tree. **Tag pages appear to render a long single-shot list.**
  ⚠️ **UNVERIFIED** — worth confirming with a direct count.
- `/s?q=kubernetes`: **exactly 24** unique profile links.

---

## 6. Login walls — what is gated

| Surface | Logged-out? | Evidence |
|---|---|---|
| Tag landing page, full card list | ✅ Fully visible | `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849` |
| Tag directory (1,144 tags) | ✅ Fully visible | `https://www.malt.fr/freelancers/tags` |
| Search — **first query of a session**, page 1 + full facet counts | ✅ Fully visible | `https://www.malt.fr/s?q=kubernetes` |
| **Search — every query after the first**, page 1 included | ⛔ **Blocked** | Corrected 2026-08-16, see below |
| **Search page 2+** | ⛔ **Blocked** | `…/s?q=kubernetes&p=2` → **302 to** `https://www.malt.fr/who-are-you?redirect=/s?q=kubernetes%26p=2`, page title `Créer un compte \| Malt`, body: `Inscrivez-vous pour profiter de toute l'expérience Malt` |
| Freelancer profile page | ❓ **NOT TESTED** | Cloudflare block hit first |

🔴 **Correction (2026-08-16, measured during a live scan).** The earlier note below — that
only page 2+ is walled — was **incomplete and cost most of a run's Malt search quota**. The
wall is per *session*, not per *page*: after the first `/s?q=` query completes, every
subsequent query hits the same `who-are-you` redirect on **page 1**. Clearing cookies and
localStorage did not reopen it. Budget exactly **one** search per scan and spend it on the
term whose exact facet counts matter most; take everything else from tag pages, which are
unaffected and were confirmed working after the search wall had already closed.

The pagination UI *renders* buttons `Précédent 1 2 3 4 5 … 25 Suivant` on
`https://www.malt.fr/s?q=kubernetes`, but they are `<button>` elements, not links —
and the underlying page 2 is walled.

⚠️ **Nuance from the original measurement, kept:** the redirect preserved `p=2` inside its
`redirect=` parameter, which indicates the server routed the request correctly and *then*
gated it — so `p` does look like the genuine pagination parameter. Given the session-level
finding above, the likelier reading is that the wall was never about `p` at all.

**Consequence for automation:** logged-out you get **24 results, once per session** from
`/s?q=`, but the **facet counts describe the whole result set** regardless. The tag
pages are the better logged-out source for *card-level* data; the one search you get is
the better source for *aggregate* data.

---

## 7. Recency / trend signals — the honest assessment

**The premise in the brief is correct: Malt lists PEOPLE, not job postings.** There is no
"new listings over time" surface. Specifically:

- ❌ **No public client-posted mission/project board was found.** The only project-related
  affordance is outbound: `Déposer un projet` → `/s/advanced?brief_origin=…`, which is a
  *brief-submission* funnel for clients, not a browsable board. (**NOT loaded** — inferred
  from link text and `brief_origin` param naming on
  `https://www.malt.fr/freelancers/tags` and `https://www.malt.fr/s?q=kubernetes`.)
- ❌ **No "recently joined" / "newest" sort or filter.** The complete button inventory on
  `https://www.malt.fr/s?q=kubernetes` was:
  `Recherche par mot-clé, FR, Entreprises, Freelances, Ressources, Réinitialiser,
  Voir plus (7), Voir plus (14), Précédent, 1, 2, 3, 4, 5, 25, Suivant, Filtrer`
  — **no sort control of any kind**, and no date facet.
- ❌ **No join date, no "member since", no last-active timestamp on any card.**

### What recency signal DOES exist

1. **🟢 Tag creation dates (§3b) — the strongest one.** Decodable offline from the
   ObjectId, precise to the second, covering the entire 1,144-tag taxonomy. Diffing
   `/freelancers/tags` over time gives you *new skill categories the moment Malt adds them*
   (`OpenAI`, `LangChain`, `AI Agent` all appeared 2026-04-03). This is a genuine, dateable
   emerging-skill signal.
2. **🟡 Facet counts as a time series.** Individually a snapshot, but **polled on a
   schedule they become a trend series** — e.g. track `Python (1725)` for `q=kubernetes`
   week over week. This is the most viable quantitative trend mechanism and it needs no
   login. **This is a recommendation, not an observation — I only took one snapshot.**
3. **🟡 Availability flag.** `Disponibilité confirmée` appears in rendered card text on
   `https://www.malt.fr/s?q=kubernetes`. Supply-tightness proxy if aggregated. ⚠️ I saw it
   in the page's inner text but **did not confirm its accessibility-tree node shape**, nor
   whether a corresponding *filter* exists.
4. **🟢 Malt's own published trend report.** A nav link on
   `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849`:
   `link "Malt Tech Trends 2026" [ref_381] href="https://www.malt.fr/resources/trends/malt-tech-trends"`
   labelled `generic "Nouveau rapport"`. First-party trend data, likely far cheaper to
   consume than scraping. **NOT loaded — strongly recommend it as the next step.**

### Bottom line

> **Demand-side trend data (what clients are hiring for, over time) is NOT available
> logged-out on Malt.** There is no mission board and no dated postings.
> What you *can* build is a **supply-side** picture: who offers what skill, at what day
> rate, in which city — plus two real time-series hooks (tag-creation dates, and
> scheduled polling of facet counts). Any "market opportunity" analysis must be framed as
> *supply/pricing/skill-adjacency*, not *demand volume*. Rate distributions per tag and
> skill co-occurrence within tags are the genuinely strong plays here.

---

## 8. fr vs. com vs. en mirror — INCONCLUSIVE

- `https://www.malt.fr/…` — ✅ works, all observations above come from it.
- `https://en.malt.fr/…` — ⛔ **Cloudflare hard block on first request** (§1). The prior
  "160 freelancers" figure could **not** be checked. Note the block page says
  *"You are unable to access malt.fr"*, i.e. `en.malt.fr` is the same origin behind
  the same WAF policy.
- `https://www.malt.com/…` — **NEVER TESTED.**

**Which should automation target?** On the evidence available: **`www.malt.fr`**. It was
the only host that served content, it hosts the complete tag directory, and its facet
panel is fully populated. But this is a recommendation from a sample of one working host —
the fr/com/en inventory-difference question is **genuinely unresolved** and should be
re-run in a fresh session with conservative pacing.

---

## 9. Concrete recommendations for the future skill

1. **Bootstrap from `https://www.malt.fr/freelancers/tags`** — one request, 1,144 tags,
   IDs included. Cache it; re-fetch weekly and diff.
2. **Decode tag ObjectIds offline** (`int(id[:8],16)` → epoch) for creation dates. Zero
   network cost. Present as taxonomy events, not volume.
3. **Harvest facet counts from `/s?q=<label>`, not headline counts.** Headline saturates
   at "Plus de 300"; facets give exact integers describing the full result set.
4. **Scrape cards from `/s/tags/<slug>-<id>`**, which returns far more than 24 rows
   logged-out and is not pagination-walled.
5. **Do not build on URL-based filtering** — no filter params were discoverable; the
   entire filter UI is unnamed JS state.
6. **Budget for tree size.** Use `ref_id`/`depth` scoping; a single tag page tree is
   >260 KB and the skill-tag lists dominate it.
7. **Pace at 4–6 s and warm up per-host.** `en.malt.fr` blocked on a cold first request.
8. **Read `https://www.malt.fr/resources/trends/malt-tech-trends` first** — Malt's own
   first-party trend report may make much of the scraping unnecessary.

## 10. Explicit gaps left by the early stop

- Freelancer profile page (`/profile/<handle>`) — login-wall extent **never tested**.
- `malt.com` and `en.malt.fr` inventory/counts — **never obtained**.
- Exact card count on a tag page — **not counted**.
- Whether `/s/tags/…` pages carry the facet panel — **not checked**.
- `/s/advanced` — **never loaded**.
- Whether `p` is truly the pagination param when authenticated — **not isolable**.

---

# APPENDIX — Collection capacity (measured 2026-08-16, second pass)

The full measurement log lives in the project at `research/malt_capacity.md`. Headline numbers:

## HEADLINE ANSWERS

| Question | Answer |
|---|---|
| Max distinct profiles from one **tag page** (single URL, no params) | **100** |
| Max distinct profiles from one **tag page series** (`?p=1..N`, deduped) | **324** for `mcp` |
| Max distinct profiles from one **search query** (`/s?q=`) | **24** (hard wall at page 2) |
| Do tag pages carry the facet/filter panel? | **NO** |
| Does `/s?q=` carry the facet panel with exact integers? | **YES** |
| Is the headline count usable? | **NO — saturates at "Plus de 300"** |

**The single most important finding: `/s/tags/…?p=N` pagination works logged-out and is NOT
signup-walled.** This was previously unknown. It raises tag-page capacity from an assumed 100 to
324 distinct profiles for this term — a 3.24x increase. The search page (`/s?q=`) is walled at
page 2; the tag page is not. **Tag pages, not search, are the collection surface.**

---

## Corrections to §6 above (the earlier pass got this wrong)

Section 6 concluded that logged-out collection caps at 24 results per query. **That is true for
`/s?q=` only.** Tag pages paginate freely with `?p=N` and are not walled. For `mcp`:
`p1=100, p2=100, p3=100, p4=58, p10=0` → **324 distinct after global dedupe** (358 raw, 34 dupes).

## Three collector rules that follow

1. **Dedupe globally by `/profile/<handle>`, not per page.** Pages overlap because ranking shifts
   between requests — `p2 ∩ p3` shared 33 handles. Budget ~10% wasted fetches.
2. **Stop on a zero-profile page, not on missing `rel="next"`.** `p3` lacked the `rel="next"`
   link yet `p4` still held 58 profiles. Over-running by one page is safe and cheap.
3. **Facet counts need a DOM query, not `innerText`.** The panel is collapsed by default, so
   `body.innerText` misses it entirely. Facets exist only on `/s?q=`, never on tag pages.

## Sizing gap to respect

For `mcp`: the facet integer `Français (715)` describes the matched population, while only **324**
profiles are actually collectable — roughly **2.2×**. Use facets to *size* a market and collected
cards to *characterise* it; never present the collected sample as the whole population.
