# Fiverr Site Structure — Reconnaissance for Market/Trend Analysis Skill

Recon date: **2026-08-16**. All observations logged out (anonymous), single warmed browser tab.
Every claim below carries the source URL it came from. Items I did not test are marked **UNTESTED** or **UNCERTAIN**.

---

## 0. TL;DR for the future skill

| Need | Answer |
|---|---|
| Browse/search URL | `/search/gigs?query=<term>` works; `/gigs/<tag>` works; `/categories/<cat>/<sub>/<nested>` works |
| Pagination | `&page=N`, 48 results/page — **tested** |
| Sorting | `&filter=auto` (relevance), `&filter=rating` (best selling), `&filter=new` (newest arrivals) — **tested** |
| Filters | `&ref=key:val` — `,` for multi-value, `|` for multi-key — **tested** |
| Aggregate counts | Yes, but **rounded** above ~100 and inconsistent between surfaces |
| Recency signal | **Yes** — `filter=new`, review relative dates, "Last delivery", "Member since" |
| Login wall | **None** for gig pages, seller profiles, reviews, or listings |
| Bot detection | No CAPTCHA at ~5-6s pacing across 12 navigations |

---

## 1. Tool-usage notes (important for whoever automates this)

- **`read_page` is the right tool for structure, but it is huge.** Fiverr listing pages produce 80–96 KB of accessibility tree. `read_page` truncates at `max_chars` (default 50000) and, past a token ceiling, dumps to a file instead of returning inline.
  - `/gigs/mcp` tree = 81,368 chars; `/search/gigs?query=mcp server` = ~92 KB; the `filter=new` variant = ~96 KB.
- **`get_page_text` was reported useless on Fiverr** (nav chrome only). I did not use it. **However — `javascript_tool` running `document.body.innerText` DOES return the full listing content**, verified on `/search/gigs?query=mcp%20server`, `/categories/programming-tech/ai-coding/ai-integrations`, and gig/profile pages. This is far cheaper than `read_page` and is the recommended extraction path for text fields. Source: every JS call in this session.
- `javascript_tool` was also used to read `location.href` and to grep the embedded i18n bundle inside `document.documentElement.innerHTML` — this is how the full filter/sort vocabulary was recovered without clicking through every dropdown.

---

## 2. URL patterns

### 2.1 Confirmed working patterns

| Pattern | Example (visited) | What it is |
|---|---|---|
| `/gigs/<tag>` | `https://www.fiverr.com/gigs/mcp` | Tag landing page, gig grid |
| `/search/gigs?query=<urlencoded>` | `https://www.fiverr.com/search/gigs?query=mcp%20server` | Full search with filter bar + sort |
| `/categories/<cat>` | `https://www.fiverr.com/categories/ai-services` | Marketing/vertical landing page — **no gig grid, no counts** |
| `/categories/<cat>/<sub>/<nested>` | `https://www.fiverr.com/categories/programming-tech/ai-coding/ai-integrations` | Real listing page with grid, filters, counts, pagination |
| `/<username>` | `https://www.fiverr.com/kicsitke` | Seller profile |
| `/<username>/<gig-slug>` | `https://www.fiverr.com/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents` | Gig detail |
| `/categories/trending` | `https://www.fiverr.com/categories/trending` | Editorial "Trending Services" page |

Additional patterns seen in Fiverr's own markup (**UNTESTED** — I read the hrefs but did not navigate them):

- `/categories/<cat>/buy/<sub>/<facet-value>?ref=<key>%3A<value>` — facet landing page.
  Source: `https://www.fiverr.com/categories/ai-services` markup, e.g.
  `/categories/graphics-design/buy/ai-art-prompt/midjourney?source=ai-vertical-design&ref=ai_engine%3Amidjourney%7Cseller_level%3Atop_rated_seller%2Clevel_two_seller&expert_listings=true`
- Locale subdomains: `de.`, `es.`, `fr.`, `br.`, `it.`, `nl.` — e.g. `https://de.fiverr.com/categories/ai-services`. Source: `/categories/ai-services` markup.

### 2.2 Query parameters — TESTED

| Param | Values | Evidence |
|---|---|---|
| `query` | url-encoded search term | `/search/gigs?query=mcp%20server` returned "Results for mcp server" |
| `page` | integer | Pagination links on `/search/gigs?query=mcp%20server`; navigating `...&page=2` returned a different result set |
| `filter` | `auto` / `rating` / `new` | See §3 — each confirmed by clicking the Sort dropdown and reading `location.href` |
| `ref` | `key:value`, `,`-joined values, `|`-joined keys | Applying "Top Rated Seller" in the UI produced `...&ref=seller_level%3Atop_rated_seller` and dropped 735 → **10 results** |
| `offset`, `limit` | `offset=-20`, `limit=48` | Present in Fiverr's own pagination hrefs; `limit=48` matches the observed 48 cards/page (`pos=1`…`pos=48`) |
| `source` | tracking (`pagination`, `drop_down_filters`, `sorting_by`, `category_tree`, `top_nav`, `gig_cards`, `TagPage`) | Cosmetic; safe to omit |
| `showprofessioncampaign` | `false` | In Fiverr's pagination hrefs |
| `ref_ctx_id`, `funnel`, `imp_id`, `pckg_id`, `pos`, `context_type`, `context_referrer` | tracking / impression IDs | Regenerated per request; `pos` is the useful one (rank within page) |

Full pagination href verbatim from `https://www.fiverr.com/search/gigs?query=mcp%20server`:

```
https://www.fiverr.com/search/gigs?query=mcp%20server&source=pagination&filter=auto&page=2&offset=-20&limit=48&ref_ctx_id=0c05600607b74b108f07430bf8a7df01&showprofessioncampaign=false
```

Category pages use the identical scheme, from `https://www.fiverr.com/categories/programming-tech/ai-coding/ai-integrations`:

```
https://www.fiverr.com/categories/programming-tech/ai-coding/ai-integrations?source=pagination&filter=rating&page=2&offset=-20&limit=48&ref_ctx_id=79e666dbcb7e4fb0a74b6f733f43fba5&showprofessioncampaign=false
```

### 2.3 NEGATIVE RESULT — bare filter params are ignored

I navigated to:

```
https://www.fiverr.com/search/gigs?query=mcp%20server&seller_level=top_rated_seller&delivery_time=1&page=2
```

Result: **735 results**, Level 2 sellers still in the grid, no active-filter chips, no "Clear all" control. The `seller_level=` and `delivery_time=` params were **silently ignored**.

The working form is the packed `ref` param. Fiverr's own links confirm the grammar:

```
ref=ai_engine%3Amidjourney%7Cseller_level%3Atop_rated_seller%2Clevel_two_seller
   = ref=ai_engine:midjourney|seller_level:top_rated_seller,level_two_seller
```
(`%3A`=`:` key/value, `%2C`=`,` multi-value, `%7C`=`|` multi-key.)
Source: hrefs on `https://www.fiverr.com/categories/ai-services`.

### 2.4 Category facet params (from Fiverr's own dropdown links — **UNTESTED** standalone)

From the Category dropdown on `https://www.fiverr.com/search/gigs?query=mcp%20server`:

```
/search/gigs?query=mcp%20server&search_in=everywhere&source=drop_down_filters
/search/gigs?query=mcp%20server&search_in=category&source=drop_down_filters&sub_category=520
/search/gigs?query=mcp%20server&search_in=category&source=drop_down_filters&sub_category=520&nested_sub_category=2736
```

So `search_in=everywhere|category`, `sub_category=<numeric id>`, `nested_sub_category=<numeric id>`.
Observed IDs: AI Development `520`, AI Integrations `520/2736`, Email Automations `194/2427`, Automations & Agents `140/2937`, AI Technology Consulting `520/2958`, Web Traffic `68`, AI Websites & Software `520/2956`, Email Platform Support `194/2132`, AI Implementation & Deployment `520/3061`, API & Integrations `140/2704`.

---

## 3. Sorting — and the trap in "Newest arrivals"

The Sort dropdown on `/search/gigs` offers exactly **three** options (screenshot-confirmed):
`Relevance` (default, checked), `Best selling`, `Newest arrivals`.

Clicking each and reading `location.href`:

| UI label | URL | Result count for `query=mcp server` |
|---|---|---|
| Relevance | `.../search/gigs?query=mcp%20server` (implicitly `filter=auto`) | **734 results** |
| Best selling | `.../search/gigs?query=mcp%20server&source=sorting_by&filter=rating` | **734 results** |
| Newest arrivals | `.../search/gigs?query=mcp%20server&source=sorting_by&filter=new` | **279 results** |

> ⚠️ **`filter=new` is a FILTER, not just a sort.** The result set shrinks 734 → 279. It does not merely reorder the same corpus; it restricts to some "new arrivals" window. **The length of that window is UNKNOWN — I could not determine it.** Treat 279/734 as "share of listings Fiverr classifies as new", not as "all gigs sorted by date".

**Category listing pages default to `filter=rating` (Best selling), not relevance** — the Sort control on `https://www.fiverr.com/categories/programming-tech/ai-coding/ai-integrations` read "Best selling" on load and its pagination links carry `filter=rating`.

### Larger sort vocabulary in the i18n bundle (**NOT exposed in the UI, UNTESTED**)

Recovered verbatim from the embedded i18n JSON on `https://www.fiverr.com/search/gigs?query=mcp%20server`:

```json
"sorting":{"sort_by":"Sort by:","best_selling":"Best selling","newest_arrivals":"Newest arrivals",
"recommended":"Recommended","relevance":"Relevance","price_desc":"Price: High to low","price_asc":"Price: Low to high"}
```

`recommended`, `price_desc`, `price_asc` exist as strings but **did not appear in the dropdown and I did not test any corresponding `filter=` value**. Do not assume they work.

---

## 4. Aggregate counts — where they appear and how much to trust them

| Surface | URL | Exact string observed |
|---|---|---|
| Tag page | `https://www.fiverr.com/gigs/mcp` | `"1502 services available"` |
| Search (relevance) | `https://www.fiverr.com/search/gigs?query=mcp%20server` | `"734 results"` |
| Search (best selling) | `...&filter=rating` | `"734 results"` |
| Search (newest) | `...&filter=new` | `"279 results"` |
| Search + top-rated filter | `...&ref=seller_level%3Atop_rated_seller` | `"10 results"` |
| Category listing | `https://www.fiverr.com/categories/programming-tech/ai-coding/ai-integrations` | `"9,600+ results"` |

### Reliability warnings — read before using these as market-size signals

1. **Rounding.** Category-facet counts on the `mcp server` search were `(300) (200) (100) (90) (80) (30) (20) (20) (20) (10)` — every one a round number. Seller-level facets were `New Seller (600)`, `Level 2 (40)`, `Level 1 (30)`, but `Top Rated Seller (8)` and `Agency (3)`. So **small counts look exact, large counts are bucketed**. Source: Category and Seller-details dropdowns on `/search/gigs?query=mcp%20server`.
2. **`+` suffix.** `9,600+ results` — an explicit cap/approximation. Source: the ai-integrations category page.
3. **Run-to-run drift.** The same query returned `734 results` and then `735 results` minutes later with no filter change. Do not treat single-digit deltas as signal.
4. **Tag page vs. its own `<title>`.** `/gigs/mcp` says `1502 services available` while its page title is `"24 Best Mcp Services To Buy Online | Fiverr"`. These disagree by ~60×. The `<title>` number is marketing copy, not a count. **Use the on-page "N services available" string, not the title.**
5. **Tag count ≠ search count.** `/gigs/mcp` → 1502; `/search/gigs?query=mcp server` → 734. Different corpora/matching. Never mix the two in one time series.

**Recommendation:** pick ONE surface per tracked term (search `filter=auto` is the most controllable) and hold it fixed across snapshots. Deltas are meaningful; absolute values are not.

---

## 5. Per-listing extractable fields

### 5.1 Verbatim accessibility-tree shape — tag page

Source: `https://www.fiverr.com/gigs/mcp` (one complete card, a "Fiverr's Choice" example):

```
  link "Go to gig" [ref_99] href="/rupendrakrishna/architect-mcp-servers-and-multi-agent-ai-orchestration?context_referrer=tag_page&source=TagPage&ref_ctx_id=4f7eee9027e04e8382f01d8e9f34ebd4&pckg_id=1&pos=1&fiverr_choice=true&imp_id=73846b76-4e9b-4abf-b31f-8bc455a69587"
   image "architect mcp servers and multi agent ai orchestration" [ref_100]
  button [ref_101]
  generic "Rupendra K" [ref_102]
   image "Rupendra K" [ref_103]
  link [ref_104] href="/rupendrakrishna?source=gig_cards&referrer_gig_slug=architect-mcp-servers-and-multi-agent-ai-orchestration&ref_ctx_id=4f7eee9027e04e8382f01d8e9f34ebd4&context_referrer=tag_page&imp_id=73846b76-4e9b-4abf-b31f-8bc455a69587"
   generic "Rupendra K" [ref_105]
  generic "FIVERR'S" [ref_106]
  generic "CHOICE" [ref_107]
  link "Go to gig" [ref_108] href="..."
   heading "I will architect mcp servers and multi agent ai orchestration" [ref_109]
  generic "5.0" [ref_110]
  link "Go to gig" [ref_111] href="..."
   generic "From" [ref_112]
    generic "US$150" [ref_113]
```

A card carrying a **review count** (the only one of 28 rating nodes on this page that did — see §5.3):

```
  generic "Level 2" [ref_148]
  link "Go to gig" [ref_149] href="/sunmeetsingh26/teach-or-help-you-learn-react-nodejs-angular-mongodb-mysql?...&pos=4&imp_id=..."
   heading "I will teach or help you learn ai development, nextjs, mcp, flutter" [ref_150]
  generic "4.8" [ref_151]
  generic "105" [ref_152]
  link "Go to gig" [ref_153] href="..."
   generic "From" [ref_154]
    generic "US$30" [ref_155]
```

A **Vetted Pro** card with no rating at all:

```
  generic "Vetted Pro" [ref_163]
  link "Go to gig" [ref_164] href="/taimur74/conduct-a-cloud-security-assessment-of-your-aws-cloud?...&pos=5&imp_id=..."
   heading "I will security review your ai agent and mcp server setup" [ref_165]
  link "Go to gig" [ref_166] href="..."
   generic "From" [ref_167]
    generic "US$500" [ref_168]
  generic "Offers video consultations" [ref_169]
```

### 5.2 Verbatim accessibility-tree shape — search page

Source: `https://www.fiverr.com/search/gigs?query=mcp%20server`:

```
link "Go to gig" [ref_165] href="/muzamilh607/build-advanced-ai-systems-llm-apps-rag-pipelines-ai-agents-ocr-automations-mcp?context_referrer=search_gigs&ref_ctx_id=0c05600607b74b108f07430bf8a7df01&pckg_id=1&pos=2&context_type=auto&funnel=0c05600607b74b108f07430bf8a7df01&imp_id=e7525d96-a3ad-4369-8e95-d028cda4a9f3"
 image "automate your business using ai agents, multiagents, dynamic agents, mcp servers" [ref_166]
 list [ref_167]
  listitem [ref_168]
  listitem [ref_169]
  listitem [ref_170]
button [ref_171]
generic "Muzamil H" [ref_172]
 image "Muzamil H" [ref_173]
link [ref_174] href="/muzamilh607?source=gig_cards&referrer_gig_slug=build-advanced-ai-systems-llm-apps-rag-pipelines-ai-agents-ocr-automations-mcp&ref_ctx_id=0c05600607b74b108f07430bf8a7df01&imp_id=e7525d96-a3ad-4369-8e95-d028cda4a9f3"
 generic "Muzamil H" [ref_175]
generic "Level 2" [ref_176]
link "Go to gig" [ref_177] href="..."
 heading "I will automate your business using ai agents, multiagents, dynamic agents, mcp servers" [ref_178]
generic "5.0" [ref_179]
link "Go to gig" [ref_180] href="..."
 generic "From" [ref_181]
  generic "US$100" [ref_182]
```

Structurally identical to the tag page except the card is **flat** (no wrapping `region`) and hrefs carry `context_referrer=search_gigs` + `context_type=auto` instead of `context_referrer=tag_page` + `source=TagPage`.

### 5.3 Field reliability table

| Field | In a11y tree? | Notes |
|---|---|---|
| Gig URL / slug | ✅ always | `href` on `link "Go to gig"`. Repeated 3× per card (image, heading, price) — dedupe. |
| Gig title | ✅ always | `heading "I will …"` or `heading "Our agency will …"` (agency accounts) |
| Thumbnail alt text | ✅ always | Usually equals the title minus the "I will" prefix — a useful cross-check |
| **URL slug ≠ title** | — | ⚠️ Real example: slug `teach-or-help-you-learn-react-nodejs-angular-mongodb-mysql` vs title `I will teach or help you learn ai development, nextjs, mcp, flutter`. **Sellers rewrite titles without changing slugs.** Never derive the title from the slug. Source: `/gigs/mcp` |
| Seller username | ✅ always | First path segment of the profile `href` (e.g. `/rupendrakrishna?source=gig_cards`) |
| Seller display name | ✅ always | Appears **twice** (`generic` + nested `image` alt) |
| Seller level badge | ⚠️ when present | `"Level 1"`, `"Level 2"`, `"Top Rated"`, `"Vetted Pro"`. **Absent = New Seller** (no explicit badge). Counts on `/gigs/mcp`: Level 2 ×10, Level 1 ×6, Top Rated ×3, Vetted Pro ×2 |
| Star rating | ⚠️ when present | Bare `generic "5.0"`. Absent when the gig has no reviews. 28 of ~32 cards on `/gigs/mcp`; 19 on the search page; **0 on `filter=new`** |
| **Review count** | ❌ **unreliable** | Only **1 of 28** rating nodes on `/gigs/mcp` was followed by a count node, and **0 of 19** on `/search/gigs?query=mcp%20server` — yet `body.innerText` for the same page yields `4.8\n(41)`, `4.9\n(5)`, `5.0\n(2)`. **Parse review counts from `innerText`/DOM, not the a11y tree.** |
| Starting price | ✅ always | `generic "From"` → child `generic "US$150"`. Currency prefix follows the session currency (USD here) |
| Fiverr's Choice | ⚠️ split | Two sibling nodes: `generic "FIVERR'S"` + `generic "CHOICE"`. Also flagged in the href as `&fiverr_choice=true` — **the href flag is the more robust signal** |
| Video consultations | ✅ when present | `generic "Offers video consultations"` (8× on `/gigs/mcp`, 14× on search) |
| Rank position | ✅ always | `pos=N` in the href, 1-indexed, **resets each page** (observed `pos=1`…`pos=48`) |
| **"Ad" / promoted flag** | ❌ **not extractable** | Clearly visible in screenshots next to seller names, but **0 occurrences in the a11y tree across all three listing pages, and absent from `body.innerText` too**. Likely a CSS pseudo-element. **UNCERTAIN** — re-test before relying on it; today it needs a screenshot to detect. |
| Delivery time | ❌ not on cards | Only a filter control ("Delivery time"); delivery days appear on **gig detail pages** only |
| Order/queue count | ❌ | Not present anywhere logged out (see §7) |

---

## 6. Recency & trend signals — the honest assessment

This was the priority question. Summary: **Fiverr gives you real recency signals, but no absolute gig-creation dates.**

### ✅ What EXISTS

1. **`filter=new` ("Newest arrivals")** — `https://www.fiverr.com/search/gigs?query=mcp%20server&source=sorting_by&filter=new`
   Returns newest-first ordering AND restricts the set (734 → 279). Cards in this mode had **zero rating nodes** — consistent with genuinely new, unreviewed gigs. Their hrefs carry `context_type=new`.
   Verbatim first result: `heading "I will build, deploy hermes agent nous research subagent skill memory mcp on vps server"` at `pos=1`, no rating, `US$90`.
   ⚠️ The "new" window length is **UNKNOWN**.

2. **Review timestamps (relative) — the strongest signal available.**
   Source: `https://www.fiverr.com/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents`, Reviews section, logged out:
   ```
   alexanders555  Honduras  5  2 days ago  "Thanks for your time!"  US$50 Price  1 day Duration
   rachaeldiamond United Kingdom 5 5 days ago "Excellent work and attention to detail…" US$400-US$600 Price  2 weeks Duration
   ```
   Each review yields: buyer handle, **buyer country**, star rating, **relative date**, text, **price band actually paid**, **project duration**. Seller-profile reviews add the **subcategory** the order was in (e.g. `AI Technology Consulting`) and an `Ongoing collaboration` marker. Source: `https://www.fiverr.com/kicsitke`.
   → Review dates are a **demand proxy**: counting reviews in the last N days per tag measures actual transactions, not just supply.

3. **"Last delivery"** on gig detail pages — `Last delivery: about 23 hours`. A liveness/activity signal. Source: `https://www.fiverr.com/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents`.

4. **"Member since"** on gig detail pages — `Member since: Jul 2022`. Seller (not gig) account age. Same source.

5. **Portfolio item dates** on seller profiles — `From: April 2026`. Source: `https://www.fiverr.com/kicsitke`.

6. **`New Seller` facet count** — `New Seller (600)` of 735 for `mcp server`. A supply-influx proxy: 82% of sellers on this term are unranked. Source: Seller-details dropdown on `/search/gigs?query=mcp%20server`.

7. **Absence of a rating** on a card is itself a weak "recently listed / never sold" flag.

### ❌ What does NOT exist

- **No gig creation date, anywhere.** Not on cards, not on gig detail pages, not in the a11y tree, not in `innerText`.
- **No absolute review dates.** Only relative ("2 days ago", "3 weeks ago", "2 months ago"). Resolution degrades badly past ~1 month — "2 months ago" could be 45–89 days.
- **No order-count / "in queue" / "orders completed" figure** logged out. I explicitly tested for `orders in queue` on the gig page: **not present**.
- **No historical/time-series data of any kind.** No "views", no trend arrows, no growth percentages, no search-volume figures.
- **`/categories/trending` is editorial, not data.** Source: `https://www.fiverr.com/categories/trending` — it is a hand-curated set of themed link groups ("Publish Your Book", "Build Your Brand", "Find a Job", "AI Services", "Create Your Website") with **no counts, no ranks, no dates, and zero `/gigs/` tag links**. Useful only as a snapshot of what Fiverr's marketing team is pushing; worth diffing over time, but it is not a ranked trend feed.
- **No public API** was found or attempted.

### ⇒ Design consequence for the skill

**Trend detection on Fiverr must be built on self-collected longitudinal snapshots.** There is no server-side trend surface to read. The practical recipe:

- Per tracked term, snapshot on a fixed cadence: total `results` at `filter=auto`, total at `filter=new`, the seller-level facet distribution, and the price distribution of the first N pages.
- Track the **ratio** `filter=new / filter=auto` as a supply-velocity index.
- Scrape review dates from the top-K gigs per term as a **demand** index (this is the only transaction-level data available).
- Diff `/categories/trending` and tag-page counts between runs.
- Hold every parameter fixed between snapshots; §4 rounding makes small deltas noise.

---

## 7. Login walls — essentially none

All of the following were fully readable **logged out** (page header showed `Join` / `Sign in`, confirming anonymous):

| Surface | URL | Visible logged out? |
|---|---|---|
| Tag listing | `/gigs/mcp` | ✅ full grid + count |
| Search listing | `/search/gigs?query=mcp%20server` | ✅ full grid, all filters, sort, pagination |
| Category listing | `/categories/programming-tech/ai-coding/ai-integrations` | ✅ full grid + `9,600+ results` |
| **Gig detail** | `/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents` | ✅ full description, all 3 package tiers w/ prices + delivery days + feature lists, hourly rate, structured metadata, breadcrumb, seller box, **full review list**, related tags, seller's other gigs, "People Who Viewed This Service Also Viewed" |
| **Seller profile** | `/kicsitke` | ✅ rating, level, profession, country, languages, skills, hourly rate, local time, online status, avg response time, gig list w/ prices, portfolio w/ dates, **full review list w/ rating breakdown** |

Gig detail page yields rich structured metadata logged out, e.g. from `/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents`:

```
Basic / Standard / Premium tiers → "MCP Setup  US$195  … 3-day delivery  1 implementation  1 agent  Database integration  Training  Documentation"
Hourly: US$55/hour
Breadcrumb: Programming & Tech / AI Development / AI Implementation & Deployment
Seller box: Adam T · Level 2 · 5.0 (2 reviews) [gig] · 4.9 (13) [seller] · From Hungary · Member since Jul 2022 · Avg. response time 1 hour · Last delivery about 23 hours · Languages Hungarian, English
Facets: AI engine {ChatGPT, Claude, Gemini, Grok, DeepSeek, Perplexity, Hugging Face, Ollama}
        Tools & frameworks {LangChain, LangGraph, LlamaIndex, OpenAI Agents SDK, n8n}
        AI solution type {AI agent, AI chatbot, Rag system, AI workflow, AI copilot, AI assistant, Internal AI tool}
        Purpose {Knowledge management, Research, Workflow automation, Document processing, Data analysis, Reporting, Employee productivity, Internal operations}
Rating breakdown: Seller communication level 5 / Quality of delivery 5 / Value of delivery 5
```

**Only thing gated:** ordering/messaging (`Continue`, `Contact me` → `/login`). Reviews are paginated (`1-5 out of 13 Reviews` on the profile) — deeper review pages are **UNTESTED**.

---

## 8. Category / tag taxonomy — how to enumerate

### 8.1 Top-level categories

From the persistent nav bar (present on every page, source: `https://www.fiverr.com/gigs/mcp`):

```
/categories/trending                                Trending 🔥
/categories/graphics-design?source=category_tree    Graphics & Design
/categories/programming-tech?source=category_tree   Programming & Tech
/categories/online-marketing?source=category_tree   Digital Marketing
/categories/video-animation?source=category_tree    Video & Animation
/categories/writing-translation?source=category_tree Writing & Translation
/categories/music-audio?source=category_tree        Music & Audio
/categories/business?source=category_tree           Business
/categories/finance?source=category_tree            Finance
/categories/ai-services                             AI Services
/categories/lifestyle?source=category_tree          Personal Growth
/categories/consulting-services                     Consulting
/categories/data?source=category_tree               Data
/categories/photography?source=category_tree        Photography
```
Plus `/categories/end-to-end-projects` (footer only, source: `/categories/ai-services`).

### 8.2 Sub / nested categories

`https://www.fiverr.com/categories/ai-services` yielded **73 unique category URLs**. Real examples (verbatim hrefs):

```
/categories/programming-tech/ai-coding
/categories/programming-tech/ai-coding/ai-applications
/categories/programming-tech/ai-coding/ai-chatbot
/categories/programming-tech/ai-coding/ai-integrations
/categories/programming-tech/ai-coding/ai-fine-tuning
/categories/graphics-design/ai-art-prompt
/categories/graphics-design/buy/ai-art-prompt/midjourney
/categories/graphics-design/buy/ai-art-prompt/stable-diffusion
/categories/graphics-design/buy/ai-art-prompt/dall-e
/categories/video-animation/video-art/ai-video-art
/categories/video-animation/buy/music-videos/ai-generated
/categories/video-animation/buy/buy-spokesperson-video/ai-avatar
/categories/music-audio/voice-synthesis-ai
/categories/music-audio/voice-synthesis-ai/text-to-speech
/categories/music-audio/voice-synthesis-ai/voice-cloning
/categories/music-audio/voice-synthesis-ai/speech-recognition
/categories/business/ai-consulting
/categories/business/ai-consulting/ai-strategy
/categories/business/ai-consulting/ai-lessons
/categories/writing-translation/proofreading-editing/ai-content-editing
/categories/writing-translation/custom-writing-prompts
/categories/data/data-science
/categories/data/data-analytics
/categories/data/data-visualization
/categories/data/data-labeling-annotation
/categories/programming-tech/buy/website-development/e-commerce?ref=website_type%3Ae_commerce
```

Also present in the footer of every page: a **`Service Catalog`** link — likely the complete taxonomy index. **UNTESTED** (I did not visit it), but it is the obvious starting point for a full crawl.

### 8.3 Tag pages (`/gigs/<tag>`) — enumerate via GIG DETAIL PAGES

This is the key discovery for tag enumeration. **Category landing pages contain zero `/gigs/` links** (verified: 0 matches on both `/categories/ai-services` and `/categories/programming-tech/ai-coding/ai-integrations`).

Tag links live in a **"Related tags"** block at the bottom of **gig detail pages**. Source: `https://www.fiverr.com/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents`:

```
Related tags
Mcp server   Claude mcp
→ /gigs/mcp-server
→ /gigs/claude-mcp
```

The same page also exposes its own taxonomy position:
```
/categories/programming-tech/ai-coding?source=gig_sub_category_link
/categories/programming-tech/ai-coding/ai-implementation-deployment?source=gig_nested_sub_category_link
```

⇒ **Tag-graph crawl strategy:** seed with a known tag → read its grid → open a few gig detail pages → harvest "Related tags" → repeat. The tag graph is reachable only through gig pages.

Note: the i18n bundle also references `"related_links":"Explore More %{subCategoryName} Services"` and `"related_skills":"Hire freelancers related to %{subCategoryName}"` (source: `/search/gigs?query=mcp%20server` i18n). I did **not** see either block rendered on the pages I visited — possibly below the truncation point on `/gigs/mcp` (its tree was cut at 50,000 of 81,368 chars). **UNCERTAIN — worth re-checking.**

### 8.4 Tag-page caveats

- `/gigs/mcp` showed cards up to `pos=32` in the visible tree, and **zero `page=` links** in the portion I captured. Whether tag pages paginate at all is **UNTESTED/UNKNOWN** — the tree was truncated before the page footer.
- Tag hrefs carry `context_referrer=tag_page&source=TagPage` and, for promoted picks, `&fiverr_choice=true`.

---

## 9. Full filter vocabulary (from the embedded i18n bundle)

Recovered verbatim from `document.documentElement.innerHTML` on `https://www.fiverr.com/search/gigs?query=mcp%20server`. **These are i18n label keys.** The `seller_level` key was **confirmed** to work as a `ref=` filter (`ref=seller_level:top_rated_seller` → 10 results). The rest are **UNTESTED as `ref=` keys** — but Fiverr's own hrefs use `ai_engine`, `video_type`, `presentor`, and `website_type` in exactly this form, so the pattern is strongly supported.

```json
"filters":{"global":{
 "package_includes":{"alias":"Service includes"},
 "pro":{"alias":"Pro services"},
 "proRoleFlow":{"alias":"Pro freelancers"},
 "proBusiness":{"alias":"Show Pro services first"},
 "gig_price_range":{"alias":"Budget"},
 "budget":{"alias":"Budget"},
 "price_buckets":{"any":"Any budget","custom":"Custom","high_end":"…","mid_range":"…","value":"…"},
 "is_seller_online":{"alias":"Seller availability","values":{"true":"Online Now"}},
 "is_freelancer_online":{"alias":"Freelancer availability"},
 "subscription":{"alias":"Service offerings","values":{"true":"Subscription services","offers_subscriptions":"Offers subscriptions"}},
 "is_local_seller":{"title":"Local sellers"},
 "top_rated_seller":{"title":"Top Rated Sellers"},
 "is_language_seller":{"title":"${language} speakers"},
 "is_agency":{"alias":"Seller type","values":{"true":"Agency"}},
 "seller_level":{"alias":"Seller level","values":{"na":"New Seller","na_pro":"New Pro freelancer","level_one_seller":"Level 1","level_two_seller":"Level 2","top_rated_seller":"Top Rated Seller"}},
 "service_offerings":{"alias":"Service offerings","values":{"offer_consultation":"Paid video consultations","subscription":"Offers subscriptions"}},
 "proficiencies":{"alias":"Skills and expertise"},
 "profession":{"alias":"Profession"},
 "offered_service":{"alias":"Type of service"},
 "seller_tier":{"alias":"Seller level","values":{"na":"New Seller","pro":"Pro Talent","top_rated_seller":"Top Rated","na_pro":"New Pro freelancer","level_one_seller":"Level 1","level_two_seller":"Level 2"}},
 "freelancer_level":{"alias":"Freelancer level"},
 "delivery_time":{"alias":"Delivery time","values":{"1":"Express 24H","3":"Up to 3 days","7":"Up to 7 days","":"Anytime"}},
 "seller_language":{"alias":"Seller speaks","values":{"any":"*","en":"English","es":"Spanish","fr":"French","zh":"Chinese","de":"German","ar":"Arabic","bn":"Bengali","my":"Burmese","nl":"Dutch","gu":"Gujarati","he":"Hebrew","hi":"Hindi","it":"Italian","jp":"Japanese", …}},
 "has_hourly":{"alias":"Rate type","values":{"true":"Offers hourly rates"}}
}}
```

Domain-specific filter keys seen in real Fiverr hrefs (source: `/categories/ai-services`):
`ai_engine` (`midjourney`, `stable_diffusion`, `dall_e`), `video_type` (`ai_generated`), `presentor` (`ai_avatar`), `website_type` (`e_commerce`). Plus a boolean `expert_listings=true`.

### Facet counts observed (source: filter dropdowns on `/search/gigs?query=mcp%20server`)

Category facet: AI Development (300), AI Integrations (200), Email Automations (100), Automations & Agents (90), AI Technology Consulting (80), Web Traffic (30), AI Websites & Software (20), Email Platform Support (20), AI Implementation & Deployment (20), API & Integrations (10).

Seller details facet: **Seller level** — Top Rated Seller (8), Level 2 (40), Level 1 (30), New Seller (600); **Hourly rate** — (80); **Seller type** — Agency (3); **Seller availability** — Online Now (80).

These facet counts are a cheap, single-request way to profile a market's supply composition.

---

## 10. Bot detection — what actually happened

**No CAPTCHA, no PerimeterX challenge, no block of any kind.** No `ERRCODE PXCR`, no "It needs a human touch", no "Verify you are human".

What I did:

- **12 navigations** total on the pre-warmed `tab-1`, spread over roughly 15 minutes.
- **`wait` of 5–6 seconds before every navigation**, without exception. This pacing worked cleanly end to end.
- Never called `tabs_create`. Stayed on `tab-1` throughout, as instructed.
- Mixed page types freely (tag → search → sorted search → filtered search → category vertical → category listing → gig detail → seller profile → trending) with no adverse reaction.
- Used `javascript_tool` ~12 times for read-only inspection (`location.href`, `body.innerText`, `querySelectorAll` on hrefs, substring reads of `innerHTML`). **These triggered nothing** — they are same-page reads and cost no HTTP request. Strongly recommended over extra navigations.
- UI clicks (opening dropdowns, applying a filter, changing sort) also triggered nothing, though sort/filter changes do cause a client-side navigation — pace those like real navigations.

One benign interruption: a first-run product tooltip — `"Hourly rates filter [New] — See services by freelancers who offer hourly rates."` with a `Got it` button — overlaid the Sort control on the search page and swallowed two clicks. Dismiss it before interacting with the sort/filter bar.

**Recommended pacing for the skill:** ≥5s between navigations; prefer `javascript_tool` reads over re-navigating; batch everything you need from one page load before moving on.

---

## 11. Open questions / things I did NOT test

1. The length of the `filter=new` window (what makes a gig "new arrival").
2. Whether `filter=recommended`, `filter=price_desc`, `filter=price_asc` (or whatever values back those i18n keys) actually work — they were not in the UI dropdown.
3. Whether `/gigs/<tag>` pages paginate at all.
4. `sub_category=` / `nested_sub_category=` / `search_in=` as standalone params (read from Fiverr's hrefs, never navigated).
5. The `/categories/<cat>/buy/<sub>/<facet>` facet-landing pattern.
6. The footer **`Service Catalog`** page — the likely full-taxonomy index.
7. Review pagination beyond `1-5 out of 13`.
8. Whether `ref=` accepts arbitrary multi-key combinations (grammar inferred from Fiverr's own hrefs; I only applied a single-key filter myself).
9. Whether the "Ad"/promoted badge is extractable at all without a screenshot.
10. Whether the `related_links` / `related_skills` blocks render on tag or subcategory pages (they exist in the i18n bundle; the `/gigs/mcp` tree was truncated before the footer).
11. Locale subdomains — whether counts differ per locale.
12. Any private/JSON API endpoint (not investigated).

---

## Appendix — pages visited, in order

1. `https://www.fiverr.com/gigs/mcp` (pre-loaded)
2. `https://www.fiverr.com/search/gigs?query=mcp%20server`
3. `https://www.fiverr.com/search/gigs?query=mcp%20server&source=sorting_by&filter=new`
4. `https://www.fiverr.com/search/gigs?query=mcp%20server&source=sorting_by&filter=rating`
5. `https://www.fiverr.com/search/gigs?query=mcp%20server&seller_level=top_rated_seller&delivery_time=1&page=2` (negative test)
6. `https://www.fiverr.com/search/gigs?query=mcp%20server&…&source=drop_down_filters&ref=seller_level%3Atop_rated_seller`
7. `https://www.fiverr.com/categories/ai-services`
8. `https://www.fiverr.com/categories/programming-tech/ai-coding/ai-integrations`
9. `https://www.fiverr.com/kicsitke/build-a-custom-mcp-server-for-claude-cursor-or-ai-agents`
10. `https://www.fiverr.com/kicsitke`
11. `https://www.fiverr.com/categories/trending`

---

# APPENDIX — Collection capacity (measured 2026-08-16, second pass)

Measured directly on `https://www.fiverr.com/search/gigs?query=mcp%20server` via `javascript_tool`
(no extra HTTP cost) after a human cleared a CAPTCHA.

| Fact | Value | How measured |
|---|---|---|
| Card slots per page | **48** | `document.querySelectorAll('[data-gig-id]').length` |
| **Distinct** gigs per page | **47** (p2), 45 (p1 in an earlier pass) | dedupe `data-gig-id.split('_')[0]` |
| Last page for 735 results | **page 15** | `&page=15` returned 8 cards; max page link offered = 15 |
| Max distinct gigs per query | **≈660** (14×47 + 8, minus cross-page overlap) | derived from the above |
| Pagination works? | **Yes** — `&page=N` is genuine | p2 and p15 both returned distinct sets |

## 🔴 Two traps that will corrupt a scan

1. **`data-gig-id` is NOT a gig id.** Its value is `<gigId>_<positionIndex>` (e.g. `346216171_0`),
   so `new Set(rawValues).size` always equals the slot count and silently reports perfect
   uniqueness. Split on `_` first. Page 1 rendered 3 gigs twice (45 distinct from 48 slots);
   page 2 rendered 1 twice (47 from 48). **A quota of `pages × 48` overstates yield by 2-6%
   before cross-page duplication is even counted.**

2. **The "N results" string is NOT constant across pages.** Page 1 and 2 both read
   `735 results`; **page 15 read `8 results`** — on the last page the string reports the
   remainder, not the total. **Only read the headline count from page 1.** Reading it from an
   arbitrary page will silently destroy a trend series.

## Bot detection — Fiverr is the most fragile of the four

Two CAPTCHAs (`ERRCODE PXCR10002539`, PerimeterX) were triggered in one day, both requiring a
human to clear them:

- **1st:** opening a *second tab* against Fiverr seconds after the first tab loaded.
- **2nd:** the *second navigation* of a fresh agent session, on a `&page=2` request, despite a
  compliant 6s wait — while an earlier session had survived 12 navigations at the same pacing.

The block page names the **IP** (`175.124.153.75`), so scoring is per-egress-IP and is shared by
every agent and tab in the session. After the human cleared it, `&page=2` loaded fine — so the
parameter was never the problem; accumulated IP reputation was.

**Operating rules that follow:**
- Treat Fiverr as a **budget-limited** surface: plan for ~1-3 navigations per term, not 15.
- Read everything possible from one loaded page with `javascript_tool` — same-page reads cost no
  HTTP request and have never triggered anything.
- Never open a second tab against Fiverr.
- Expect to need a human CAPTCHA solve; design the scan so a Fiverr block degrades the report
  rather than killing it.
