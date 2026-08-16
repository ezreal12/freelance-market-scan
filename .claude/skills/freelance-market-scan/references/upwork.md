# Upwork Site Structure — Reconnaissance for Market/Trend Analysis

Recon date: **2026-08-16**. All observations **logged out** (no Upwork account used).
Browser tab: `tab-2`. 10 page loads total, paced 4–6s apart.

Every claim below carries the URL it came from. Anything not directly verified is marked
**UNVERIFIED** or **UNCERTAIN**.

---

## 0. TL;DR for a future scraper

| | Job board | Project Catalog |
|---|---|---|
| Search URL | `/nx/search/jobs/?q=<text>` | `/services/search?q=<text>` |
| Total count | `"119 jobs found"` | `"405 projects available"` |
| Per-page | 10 job cards | 24 product cards |
| Pagination | `&page=N` (verified) | **No URL param** — "Load More Results" button |
| Sort | `&sort=recency` (verified) | **No verified sort param** |
| Recency on cards | **YES** — `"Posted 8 hours ago"` | **NO** — no date on cards |
| Facet counts | **YES** — every facet, e.g. `Hourly (85)` | Not exposed as counts |

The job board is by far the better trend-analysis surface. The catalog gives supply-side
pricing but no time dimension on listing cards.

---

## 1. URL patterns

### 1.1 Job board search — `/nx/search/jobs/`

Base, verified: <https://www.upwork.com/nx/search/jobs/?q=mcp%20server>

Verified query parameters (each tested by changing it and observing the result):

| Param | Value tested | Verified effect | Source URL |
|---|---|---|---|
| `q` | `mcp%20server` | Free-text search; matched terms wrapped in highlight spans | `/nx/search/jobs/?q=mcp%20server` |
| `sort` | `recency` | Sort dropdown flips `Relevance` → `Newest`; top card became `Posted 8 hours ago`; total count unchanged (119) | `/nx/search/jobs/?q=mcp%20server&sort=recency` |
| `page` | `2` | Advanced result set (all cards `Posted 2 weeks ago` under recency sort). Upwork's own pagination `<a>` emits exactly this form | `/nx/search/jobs/?q=mcp%20server&sort=recency&page=2` |
| `t` | `0` | Job type = **Hourly**. Every returned card showed `Hourly`; count 119 → 45 combined with tier filter | `/nx/search/jobs/?q=mcp%20server&sort=recency&page=2&t=0&contractor_tier=3` |
| `contractor_tier` | `3` | Experience level = **Expert**. Every returned card showed `Expert` | same URL as above |

Applied filters render as removable chips, which is how the two above were confirmed:

```
 button [ref_821] type="button"
  generic "Remove" [ref_822]
  generic "Hourly" [ref_823]
 button [ref_825] type="button"
  generic "Remove" [ref_826]
  generic "Expert" [ref_827]
 button "Clear filters" [ref_829] type="button"
```

**UNVERIFIED / do not assume:**
- `t=1`, `t=2` — the value for Fixed-Price was **not** tested. Only `t=0` → Hourly is verified.
  (Upwork also accepts comma lists like `t=0,1` in the wild — **UNVERIFIED here**.)
- `contractor_tier=1` / `=2` — presumed Entry/Intermediate by ordering, **UNVERIFIED**.
- Budget, client-history, client-location, timezone, project-length, hours-per-week and
  job-duration filters all exist as UI controls (see §1.2) but their **URL param names were
  never tested**. Do not guess them; drive them by clicking, or discover the names by
  applying a filter in the UI and reading `location.search`.

Pagination, verified from the live DOM at
`/nx/search/jobs/?q=mcp%20server&sort=recency`:

```
UL  "Current page 1 of 12 | 1 | go to page 2 | ..."
A   href="/nx/search/jobs/?q=mcp%20server&sort=recency"          -> page 1
A   href="/nx/search/jobs/?q=mcp%20server&sort=recency&page=2"   -> page 2
A   href="/nx/search/jobs/?q=mcp%20server&sort=recency&page=3"
A   href="/nx/search/jobs/?q=mcp%20server&sort=recency&page=4"
LI  "Last page"
```

`119 jobs found` / 12 pages / `document.querySelectorAll('article').length === 10` per page.
So **10 cards/page**, and `ceil(119/10) = 12` pages. Consistent.

### 1.2 Job search filter facets (all with live counts)

From <https://www.upwork.com/nx/search/jobs/?q=mcp%20server> — this whole panel is a
market-structure snapshot in one request:

| Facet | Options and counts observed for `q=mcp server` |
|---|---|
| Experience level | Entry Level (2), Intermediate (52), Expert (65) |
| Job type | Hourly (85), Fixed-Price (34) |
| Fixed-price budget | Less than $100 (13), $100 to $500 (9), $500 - $1K (5), $1K - $5K (5), $5K+ (2) |
| Client history | No hires (27), 1 to 9 hires (25), 10+ hires (67) |
| Project length | Less than one month (47), 1 to 3 months (57), 3 to 6 months (47), More than 6 months (70) |
| Hours per week | Less than 30 hrs/week (36), More than 30 hrs/week (71) |
| Job duration | Contract-to-hire roles (45) |
| Category | combobox "Select Categories" (options not enumerated) |
| Client location | combobox "Select client locations" (options not enumerated) |
| Client time zones | combobox "Select client time zones" (options not enumerated) |

Also free-text min/max boxes for hourly rate (`Min`/`Max` + `/hr`) and for fixed price.

Note the facet counts are **not** mutually exclusive with the headline (`Intermediate 52 +
Expert 65 + Entry 2 = 119` ✓; `Hourly 85 + Fixed 34 = 119` ✓). Project length and hours
sum past 119, so those are **multi-valued or include "not sure" overlaps — UNCERTAIN**.

Counts re-compute under active filters. With `t=0&contractor_tier=3` the panel showed
Entry Level (0) / Intermediate (40) / Expert (45) and Hourly (45). Useful: you can read a
2-D cross-tab by applying one filter and reading the other facet's counts.

**There is NO "posted within last X" facet** on the logged-out job search. Recency is
available only as a *sort* plus the per-card relative timestamp. See §4.

### 1.3 Job detail pages

Two equivalent forms observed:

- Slugged: `/jobs/<Slug-With-Highlight-Spans>_~<ciphertext>/?referrer_url_path=/nx/search/jobs/`
  e.g. `/jobs/Architect-Agentic-Healthcare-Platform_~022083992538268439926/`
- Bare id: `/jobs/~<ciphertext>` — inferred from the login redirect emitted by the page
  itself: `href="/ab/account-security/login?redir=%2Fjobs%2F~022083992538268439926"`.
  **UNCERTAIN**: the bare form was not fetched directly, only seen in Upwork's own redirect.

The ciphertext id (`~022083992538268439926`) is the stable key. Search-result slugs contain
`span-class-highlight-...` fragments injected by the query highlighter, so **slugs are
query-dependent and must not be used as identifiers** — always key on the `~` id.

"Similar jobs" links on a detail page use a third form:
`/freelance-jobs/apply/<slug>_~<ciphertext>/`.

### 1.4 `/hire/<slug>/` SEO hub pages

Verified: <https://www.upwork.com/hire/mcp-server-developers/>
(page `<title>`: `Best Freelance MCP Server Developers for Hire (Aug 2026) - Upwork` — the
title embeds the current month, so these pages are regenerated at least monthly.)

Two slug conventions both exist, both linked from Upwork itself:
- `/hire/<topic>-developers/` — e.g. `/hire/mcp-server-developers/`, `/hire/ai-developers/`
- `/hire/<topic>-freelancers/` — e.g. `/hire/ssis-freelancers/`, `/hire/apache-http-server-freelancers/`
- also `-experts/`, `-specialists/`, `-designers/`, `-writers/` variants in the megamenu.

There is no single derivable rule; harvest the real slugs from the megamenu / `/hire/`
index / `/sitemaps/` rather than constructing them.

Index pages: `/hire/` (all skills), `/hire/us/` (USA).

### 1.5 Project Catalog

- Catalog home: `/services/`
- Category: `/services/<category-slug>` e.g. `/services/logo-design`, `/services/seo`
- Sub-category grouping: `/services/<top>/<group>` e.g. `/services/design/brand-identity-design`,
  `/services/marketing/search-marketing`
- **Search: `/services/search?q=<text>`** — verified at
  <https://www.upwork.com/services/search?q=mcp%20server>
- Product detail: `/services/product/<category>-<slug>-<numeric-id>` e.g.
  `/services/product/development-it-mcp-server-development-for-your-existing-rest-api-2051586051273553663`

Catalog product ids are **plain long integers** (`2051586051273553663`), unlike job board
`~ciphertext` ids.

**Verified negative — catalog pagination/sort params do not work.** Requesting
<https://www.upwork.com/services/search?q=mcp%20server&page=2&sort=recency> returned
byte-identical first results to page 1 (same `405 projects available`, same first four
product hrefs, same 24 products). The params are silently ignored. Catalog paging is the
client-side **`button "Load More Results"`** only. A scraper must click that button in a
loop, or find the underlying XHR (**not investigated**).

Catalog filter controls present (comboboxes, URL params **UNVERIFIED**):
`Category`, `Project Attributes`, `Price`, `Delivery Time`, `Talent Details`, plus a
`Filter` button.

---

## 2. Aggregate counts (market-size signals)

| Number | Meaning | Source URL |
|---|---|---|
| `119 jobs found` | open job postings matching `mcp server` | `/nx/search/jobs/?q=mcp%20server` |
| `45 jobs found` | same query, Hourly + Expert only | `/nx/search/jobs/?q=mcp%20server&sort=recency&page=2&t=0&contractor_tier=3` |
| `405 projects available` | catalog products matching `mcp server` | `/services/search?q=mcp%20server` |
| `4.8/5`, `Based on 315 client reviews` | aggregate client rating for the MCP Server Developer skill | `/hire/mcp-server-developers/` |
| all facet counts in §1.2 | per-dimension breakdown of the 119 | `/nx/search/jobs/?q=mcp%20server` |

Boilerplate stats that appear on job detail pages (**site-wide marketing copy, NOT
query-specific — do not treat as market signal**): `4.9/5` average client rating,
`49,000+` signed contracts/week, `$2.3B` freelancer earnings in 2020, "#1 freelance
platform (G2 2021)". Source: `/jobs/Architect-Agentic-Healthcare-Platform_~022083992538268439926/`.

**Recommended market-size probe:** hit `/nx/search/jobs/?q=<term>` and
`/services/search?q=<term>` and read just the two count strings. One request each, no
pagination needed. Diffing those counts over time is the cheapest trend metric available.

---

## 3. Per-listing extractable fields

### 3.1 Job search cards — `/nx/search/jobs/?q=mcp%20server`

Container: `<article>`, 10 per page.

Verbatim accessibility-tree snippet (fixed-price card):

```
article [ref_976]
 generic "Posted 2 weeks ago" [ref_977]
 generic [ref_978]
  heading "Connecting Amazon Seller MCP with Claude" [ref_979]
   link "Connecting Amazon Seller with Claude" [ref_980] href="/jobs/Connecting-Amazon-Seller-span-class-highlight-MCP-span-with-Claude_~022084469034841110206/?referrer_url_path=/nx/search/jobs/"
    generic "MCP" [ref_981]
 list [ref_982]
  listitem [ref_983]
   generic "Fixed price" [ref_984]
  listitem [ref_985]
   generic "Expert" [ref_986]
  listitem [ref_987]
   generic "Est. budget:" [ref_988]
   generic "$45.00" [ref_989]
 generic [ref_990]
  generic "I'd like to have someone help me set up my Amazon Account with Claude using an , whether that is vi." [ref_991]
 button [ref_994] type="button"
  generic "Amazon Seller Central" [ref_995]
 button [ref_996] type="button"
  generic "Amazon" [ref_997]
```

Verbatim snippet (hourly card, showing the `Est. time` variant):

```
article [ref_948]
 generic "Posted 3 weeks ago" [ref_949]
 generic [ref_950]
  heading "MCP Server(s)" [ref_951]
   link "(s)" [ref_952] href="/jobs/span-class-highlight-MCP-span-span-class-highlight-Server-span_~022081383984221918620/?referrer_url_path=/nx/search/jobs/"
 list [ref_955]
  listitem [ref_956]
   generic "Hourly" [ref_957]
  listitem [ref_958]
   generic "Intermediate" [ref_959]
  listitem [ref_960]
   generic "Est. time:" [ref_961]
   generic "Less than 1 month, Less than 30 hrs/week" [ref_962]
 ...
 button [ref_965] type="button"
  generic "Artificial Intelligence" [ref_966]
 generic "+10" [ref_975]
```

Fields available on a job card:

| Field | Shape | Notes |
|---|---|---|
| Posted time | `"Posted 8 hours ago"` / `"Posted 2 days ago"` / `"Posted 3 weeks ago"` | **relative only**, see §4 |
| Title | `heading` text | full title; the sibling `link` text has query terms *stripped out* into child `generic`s — **use the `heading`, not the `link`, for the title** |
| Job URL | `link href` | contains the `~` ciphertext id |
| Job type | `"Hourly"` or `"Fixed price"` | |
| Hourly range | `"Hourly: $19.00 - $40.00"` | present on *some* hourly cards only; others show bare `"Hourly"` |
| Fixed budget | `"Est. budget:"` + `"$45.00"` | fixed-price cards |
| Est. time | `"Est. time:"` + `"1 to 3 months, Less than 30 hrs/week"` | hourly cards |
| Experience level | `"Entry Level"` / `"Intermediate"` / `"Expert"` | |
| Description snippet | one `generic` | **truncated to ~100 chars in the a11y tree**; full text is in the DOM |
| Skill tags | `button` elements | first 5 shown, overflow as `"+10"` |

**NOT present on logged-out job cards** (checked by keyword sweep over the full tree):
proposals count, client total spend, client rating, "Payment verified" badge, client
country. Zero matches for `spent`, `Payment verified`, `rating`, `star`; the only
`roposal` hit was unrelated marketing copy. **These require the detail page (§3.2).**

Text-extraction caveat: on the job search page `document.body.innerText` came back
essentially empty for the results area, while `querySelectorAll('article')` returned all
10 cards with full text. This matches the briefing's warning that `get_page_text` misses
listing data. **Parse via DOM/a11y tree, never `innerText` of `body`.**

### 3.2 Job detail page — `/jobs/Architect-Agentic-Healthcare-Platform_~022083992538268439926/`

Substantially richer than the card, and **all of this is visible logged out**:

```
banner [ref_771]
 heading "AI Architect – Agentic AI & Healthcare Platform" [ref_772]
 generic "Posted" [ref_773]
  generic "2 weeks ago" [ref_774]
 generic [ref_776]
  generic "Only freelancers located in the U.S. may apply." [ref_777]
  generic "U.S. located freelancers only" [ref_778]
region [ref_784]
 list [ref_785]
  listitem [ref_786]
   generic "Not Sure" [ref_788]
   generic "Hourly" [ref_789]
  listitem [ref_790]
   generic "1-3 months" [ref_792]
   generic "Duration" [ref_793]
  listitem [ref_794]
   generic "Expert" [ref_796]
   generic "Experience Level" [ref_797]
  listitem [ref_798]
   generic "Remote Job" [ref_800]
  listitem [ref_801]
   generic "Ongoing project" [ref_803]
   generic "Project Type" [ref_804]
region [ref_805]
 heading "Skills and Expertise" [ref_806]
 generic "Mandatory skills" [ref_807]
 generic "AI Development" [ref_808]
 generic "Artificial Intelligence" [ref_809]
region [ref_810]
 heading "Activity on this job" [ref_811]
 list [ref_812]
  listitem [ref_813]
   generic "Proposals:" [ref_814]
   generic "50+" [ref_821]
  listitem [ref_822]
   generic "Last viewed by client:" [ref_823]
   generic "5 days ago" [ref_830]
  listitem [ref_831]
   generic "Interviewing:" [ref_832]
  listitem [ref_833]
   generic "Invites sent:" [ref_834]
  listitem [ref_835]
   generic "Unanswered invites:" [ref_836]
heading "About the client" [ref_837]
generic "Member since Aug 2, 2026" [ref_838]
list [ref_839]
 listitem [ref_840]
  generic "United States" [ref_841]
  generic "4:11 AM" [ref_842]
```

Detail-page fields:

- **`Proposals: 50+`** — competition/saturation signal. Bucketed, not exact. Tooltip text:
  "This range includes relevant proposals, but does not include proposals that are
  withdrawn, declined,…"
- **`Last viewed by client: 5 days ago`** — client-engagement recency. Tooltip: "This is
  when the client last reviewed or interacted with the applicants for this job."
- `Interviewing:`, `Invites sent:`, `Unanswered invites:` — labels rendered but **values
  empty on this sample**. **UNCERTAIN** whether they are login-gated, zero, or simply
  absent for this job. Check more samples.
- `Member since Aug 2, 2026` — client account age (absolute date).
- Client country + client local time (`United States` / `4:11 AM`).
- Geographic restriction banner (`Only freelancers located in the U.S. may apply.`).
- Budget/duration/experience/remote/project-type block.
- `Skills and Expertise` with a `Mandatory skills` sub-label.
- Description: full text present in DOM, but the a11y tree truncated it at exactly
  100 chars (`"We are looking for an experienced AI Architect / Senior LLM Engineer to design and build an enterpri"`).
  **The 100-char cut is a `read_page` artifact, not a site limitation.**

**Client total spend and client rating/JSS were NOT present** on this detail page logged
out. **UNCERTAIN** whether they are login-gated or just absent for this new client
(member since Aug 2026, so plausibly no history yet). Worth re-checking on an
established client's job.

### 3.3 Catalog product cards — `/services/search?q=mcp%20server`

24 per load. Verbatim:

```
heading "405 projects available" [ref_1204]
image "MCP Server Integration with Claude, ChatGPT and others." [ref_1205]
link "MCP Server Integration with Claude, ChatGPT and others." [ref_1206] href="/services/product/development-it-mcp-server-integration-with-claude-chatgpt-and-others-2066545529762069037"
generic "2 day delivery" [ref_1209]
generic [ref_1211]
 generic "From" [ref_1212]
 generic "$100" [ref_1213]
image "Sajjad S." [ref_1214]
generic "Sajjad S." [ref_1215]
generic "Rating" [ref_1216]
 generic "5.0" [ref_1218]
  generic "Star rating" [ref_1219]
 generic "(146)" [ref_1220]
  generic "Reviews count" [ref_1221]
generic "Top Rated" [ref_1222]
```

Fields: thumbnail, title, product URL (+ numeric id), **delivery time** (`"2 day delivery"`),
**starting price** (`From` + `$100`), seller display name, star rating (`5.0`), review count
(`(146)`), seller badge (`Top Rated` / `Top Rated Plus` — both observed).

**No posted/created date on catalog cards.** Confirmed absent.

### 3.4 Catalog product detail — `/services/product/development-it-mcp-server-development-for-your-existing-rest-api-2051586051273553663`

Full tier matrix visible logged out:

```
You will get MCP Server Development for Your Existing REST API
Status: Away | Vu D. | 4.8 ( 17 )
Select service tier / Compare tiers
Starter $149 | Standard $299 | Advanced $499
...
Service Tiers   Starter $149    Standard $299   Advanced $499
Delivery Time   5 days          8 days          14 days
Number of Revisions  1               2               3
Design Customization  -   -   -
Content Upload        -   -   -
Responsive Design     -   -   -
Source Code           -   -   -
```

Extractable:

- **3 price tiers** with name + price + delivery days + revision count.
- Feature-matrix rows (`Design Customization`, `Content Upload`, `Responsive Design`,
  `Source Code`); `-` means not included.
- Concrete delivery date (`5 days delivery — Aug 21, 2026`).
- Full project description (**not** truncated).
- Structured attributes: `Programming Languages: JavaScript, Java, TypeScript`,
  `Coding Expertise: Performance Optimization, Security`.
- Rating `4.8`, `17 reviews`, and a **star histogram**: `5 stars (15) / 4 stars (1) /
  3 stars (1) / 2 stars (0) / 1 star (0)`.
- Review split: `This project (0)` vs `All projects (17)`.
- Seller block: display name, headline, `100% Job Success`, location `Ha Noi, Vietnam`,
  local time, online status (`Away` / `Offline`).
- `Upwork Payment Protection` boilerplate.

---

## 4. Recency & trend signals — the important part

### Job board (strong)

1. **Per-card relative timestamp**, always present:
   `"Posted 8 hours ago"`, `"Posted 2 days ago"`, `"Posted 4 days ago"`,
   `"Posted 2 weeks ago"`, `"Posted 3 weeks ago"`, `"Posted 4 weeks ago"`.
   Granularity is coarse and **relative only** — no ISO timestamp was found in the a11y
   tree. Buckets seen: hours → days → weeks. **UNVERIFIED** whether a `datetime`
   attribute or JSON-LD with an absolute date exists in the raw HTML; worth checking, it
   would materially improve trend resolution.

2. **`sort=recency` works** and is the primary trend lever. Verified: the Sort control
   changed from `Relevance` to `Newest`, and results reordered to newest-first
   (`8 hours ago` at the top, descending).
   Source: <https://www.upwork.com/nx/search/jobs/?q=mcp%20server&sort=recency>

3. **There is NO "posted within last X" filter** in the logged-out facet panel. The
   facets are: Category, Experience level, Job type, Fixed-price budget, Client history,
   Client location, Client time zones, Project length, Hours per week, Job duration.
   Recency is **sort-only**.

   → **Practical recipe for a trend skill:** request
   `/nx/search/jobs/?q=<term>&sort=recency`, then walk `&page=N` and stop as soon as a
   card's posted-time crosses your window (e.g. first `"weeks ago"`). Because results are
   strictly newest-first, this gives "N jobs posted in the last X days" without any
   date filter. 10 cards/page.

4. **`Last viewed by client: 5 days ago`** on detail pages — a second, independent
   recency axis measuring whether a posting is still live/being worked.

5. **`Member since Aug 2, 2026`** on detail pages — absolute date, indicates new-client
   inflow into a category.

6. The headline count (`119 jobs found`) plus all facet counts are a complete snapshot;
   **sampling the same query daily and diffing the counts is the highest-value, lowest-cost
   trend metric** on the whole site. One request per term.

### `/hire/` hub pages (weak but free)

Page `<title>` embeds the month: `Best Freelance MCP Server Developers for Hire (Aug 2026)`.
The `Based on 315 client reviews` aggregate presumably grows over time, so diffing it
across months is a slow-moving demand proxy. **UNVERIFIED** that it updates monthly.

### Project Catalog (poor)

- **No date on product cards at all.** Cards carry delivery time, price, rating, review
  count — no created/updated timestamp.
- **No verified recency sort** (`sort=recency` was ignored, §1.5).
- The only time signal is **individual review dates on the product detail page**:
  `Jun 15, 2025`, `May 15, 2025`, `Apr 30, 2025`, `Apr 14, 2025`, `Apr 13, 2025` —
  absolute dates, newest-first. These can date *seller activity*, not listing creation.
  Expensive: one request per product, and only ~5 reviews visible before the login wall.
- Net: use the catalog for **supply-side pricing distribution** (`From $X`, tier prices,
  delivery days, review counts as a proxy for cumulative sales volume), not for
  time-series trend.

---

## 5. Login walls — logged-out vs. sign-in required

**Fully visible logged out** (verified this session):

- Job search results, all facets with counts, all pagination — no wall, no teaser.
- Job **detail** pages in full, including the "Activity on this job" block
  (`Proposals: 50+`, `Last viewed by client: 5 days ago`) and "About the client"
  (`Member since`, country, local time). This is better than expected.
- `/hire/` hub pages: aggregate rating, and **4** freelancer cards with rate, rating,
  review count, jobs count, total earnings, location, skills.
- Catalog search results, count, and all product-card fields.
- Catalog **product detail**: full tier/price matrix, full description, attributes,
  rating histogram, seller stats.

**Walled / partial:**

| Wall | Where | Source URL |
|---|---|---|
| `"Sign up to view all reviews"` — only ~5 of 17 reviews rendered | catalog product detail | `/services/product/development-it-mcp-server-development-for-your-existing-rest-api-2051586051273553663` |
| `button "View more freelancers"` — only 4 shown initially | `/hire/` hub | `/hire/mcp-server-developers/` |
| `button "Load More Results"` — only 24 products initially, no URL param | catalog search | `/services/search?q=mcp%20server` |
| `Interviewing:` / `Invites sent:` / `Unanswered invites:` values blank | job detail | `/jobs/Architect-Agentic-Healthcare-Platform_~022083992538268439926/` — **UNCERTAIN**: gated vs. genuinely zero |
| Client total spend / client rating absent | job detail | same — **UNCERTAIN**: gated vs. new client with no history |

Login/signup entry points observed: `/ab/account-security/login`,
`/ab/account-security/login?redir=<path>`, `/nx/signup/`,
`/nx/signup/?signupType=work&ciphertext=~<jobid>`, `/nx/signup/?flow=hire-seo`.

Applying a filter, sorting, and paginating all worked **without** any login prompt.

---

## 6. Bot-detection behaviour actually observed

**No CAPTCHA. No Cloudflare challenge. No "Just a moment…" interstitial was ever seen**
across all 10 page loads this session.

Pacing that worked, every time:

```
navigate  ->  computer{action:"wait", duration:4or5}  ->  read_page
```

with 4–6 s between navigations. First load used `duration: 4`, all subsequent used
`duration: 5`. Every page rendered fully on the **first** `read_page` — no second wait was
ever needed.

Other observed behaviour:

- A cookie/privacy dialog (`region "Cookie banner"` → `dialog "Privacy"`) renders on some
  pages. **It was left untouched** — not accepted, not dismissed — and did not block
  reading any content.
- `read_page` output is 50–88 KB per page. The megamenu + (on `/services/*`) the full
  catalog taxonomy consume the first ~1150–1800 lines before real content. On
  `/services/*` pages the tree exceeds the 50 KB default *and* the tool's hard token
  cap — `max_chars: 95000` **failed outright** with "exceeds maximum allowed tokens".
  Workarounds that worked: let the tool spill to its persisted-output file and post-process
  with a script, or query the DOM directly for a targeted subtree.
- `document.body.innerText` is unreliable on the job search page (returned near-empty for
  the results region while 10 `<article>` elements were present). Confirms the briefing's
  "don't use `get_page_text`" guidance.

**Recommendation for the future skill:** keep the ≥4 s post-navigate wait and ≥5 s between
navigations. Prefer targeted DOM queries over full-tree `read_page` on `/services/*`
pages. Treat a "Just a moment…" interstitial or any Turnstile widget as a hard stop and
back off — none was triggered at this pacing over 10 loads.

---

## 7. Open questions for a follow-up pass

1. URL param names for the untested job filters (budget, client history, client location,
   timezone, project length, hours/week, contract-to-hire). Discover by clicking a filter
   and reading `location.search`.
2. `t=` and `contractor_tier=` full value maps (only `t=0`=Hourly and
   `contractor_tier=3`=Expert are verified).
3. Whether raw job HTML / JSON-LD carries an **absolute** posted timestamp rather than the
   relative "Posted X ago" string. Would sharpen every trend metric.
4. The XHR endpoint behind catalog "Load More Results" — the only path to full catalog
   enumeration.
5. Whether client spend/rating and the Interviewing/Invites values on job detail pages are
   login-gated or were simply empty for the one sample checked.
6. Whether `/hire/` review-count aggregates actually refresh monthly.
