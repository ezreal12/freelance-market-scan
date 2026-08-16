# Freelancer.com — Site Structure Recon

**Purpose:** reconnaissance for a future automated market-opportunity / trend-analysis skill.
**Recon date:** 2026-08-16 (epoch reference `now ≈ 1786871872`).
**Status:** No CAPTCHA encountered on any surface. No bot-detection challenge triggered.

---

## 0. TL;DR — the three things that matter

1. **There is an undocumented-but-open public REST API that needs no auth.**
   `https://www.freelancer.com/api/projects/0.1/projects/active/` returns full project JSON with
   `total_count`, and supports `jobs[]=<skill_id>`, `from_time=<epoch>`, `limit`, `offset`,
   `query=`, `project_types[]=`. Its `total_count` **exactly matches** the web board's "N jobs found".
   This is the correct backbone for the trend tool — not HTML scraping.
2. **There is a live RSS feed of newest projects with absolute timestamps:**
   `https://www.freelancer.com/rss.xml` ("Freelancer - New Projects", 20 items, RFC-822 `pubDate`).
3. **The whole website front-end is an Angular SPA.** Path segments are server-rendered;
   **query strings on the web pages are client-side only and are silently ignored** by anything
   that does not run JS. Do not build the tool on web query params — see §4.

---

## 1. Access-method matrix (WebFetch vs. raw HTTP vs. browser)

This was the single most consequential thing to pin down, because the three methods see *different* content.

| Surface | WebFetch | raw HTTP (`curl`) | Browser needed? |
|---|---|---|---|
| `/jobs/<skill>/` | **Full** — job cards + "N jobs found" + "Showing X to Y of Z" | Job cards only (50 × "days left" present); **aggregate count absent** | No |
| `/job-search/<term>/` | **Full** | partial (same as above) | No |
| `/hire/<skill>` | **Full** — freelancer cards, ratings, rates, locations | not separately tested | No |
| Project detail `/projects/...` | **Full** — budget, bid count, bid list, "Posted N ago", Project ID | **SPA shell only** — no title/budget/bids in HTML | No |
| Freelancer profile `/u/<user>` | Returns a **signup modal**, not the profile | HTTP 200, 954 KB, but SPA shell (only badge strings present) | See §9 — use `/hire/` instead |
| Homepage live counters | Absent from HTML | Absent | **No** — use `/ajax/_general_vars.php` (§5) |
| REST API `/api/...` | **Full JSON** | **Full JSON** | No |
| `rss.xml` | **Full feed** | Full feed | No |
| Sitemaps `*.xml.gz` | binary, unreadable (auto-saved to disk) | **Works** — `curl` + `gunzip` | No |

**Verdict: the browser was NOT required for anything.** The one verified gap in the original brief —
homepage live JS counters — turned out to be solvable with a plain WebFetch of an
AJAX endpoint that `robots.txt` explicitly *allows* (§5). I opened the homepage in tab `seed`
only to confirm the counters were JS-rendered; the AJAX endpoint superseded it.

**Key nuance:** WebFetch appears to execute JavaScript (it returned the full project-detail page
that raw `curl` could not). Raw `curl` is still preferable for sitemaps/gzip and for bulk API pulls.
`curl` has working network access from Bash in this environment.

---

## 2. URL patterns — verified

All verified by fetching. Trailing slash is optional and both forms work.

### 2.1 Job board (client-posted, bid-based)

| Pattern | Meaning | Evidence |
|---|---|---|
| `https://www.freelancer.com/jobs/` | all jobs, default board | "5,000 jobs found" |
| `https://www.freelancer.com/jobs/<skill-slug>/` | **strict skill-tag** listing | `/jobs/python/` → "212 jobs found" |
| `https://www.freelancer.com/jobs/<skill-slug>/<page>` | pagination (path segment) | `/jobs/php/2`, last = `/jobs/php/15` |
| `https://www.freelancer.com/jobs/<page>` | pagination of the all-jobs board | `/jobs/2` → "Showing 51 to 100 of 5,000 entries" |
| `https://www.freelancer.com/job-search/<free-text>/` | **free-text search** (path, not a query param) | `/job-search/python/` → "5,000 python jobs found" |
| `https://www.freelancer.com/job-search/<free-text>/<page>/` | search pagination | `/job-search/python/2/` → "Showing 51 to 100 of 5,000 entries" |

**Critical distinction (do not conflate these two):**

- `/jobs/python/` → **212** jobs. This is a *strict skill-tag* match — the project carries the
  Python skill tag. This is the number that matches the API's `jobs[]=13` `total_count` (212). ✅
- `/job-search/python/` → **5,000** jobs. This is *free-text* across title/description and is
  **capped at 5,000** (100 pages × 50). It is not a market-size number.

**For market sizing, always use `/jobs/<skill>/` or the API — never `/job-search/`.**

There is **no `?q=` / `?keyword=` parameter.** Tested `https://www.freelancer.com/jobs/?keyword=mcp`
→ ignored; returned the default unfiltered board ("5,000 jobs found", default "Top Jobs" ordering).

### 2.2 Freelancer directory

| Pattern | Meaning | Evidence |
|---|---|---|
| `https://www.freelancer.com/hire/` | category index — "Browse 3400+ Freelancer Categories" | page H1 |
| `https://www.freelancer.com/hire/<skill-slug>` | freelancer directory for a skill | `/hire/model-context-protocol` |
| `https://www.freelancer.com/freelancers` | directory browsed by location | homepage nav |
| `https://www.freelancer.com/freelancers/<country>` | e.g. `/freelancers/united-states`, `/freelancers/india` | homepage nav hrefs |
| `https://www.freelancer.com/u/<username>` | individual profile (see §9) | `/u/MAKSOF` |

**`/jobs/<slug>` and `/hire/<slug>` use the identical slug set** — both sitemaps contain exactly
**3,417** slugs and `diff` of the two slug lists is **empty**. So any skill can be pivoted between
the demand surface and the supply surface by swapping one path segment.

### 2.3 Contests

| Pattern | Status |
|---|---|
| `https://www.freelancer.com/contest/` | ✅ works — contest cards render |
| `https://www.freelancer.com/contest/browse/` | ❌ **HTTP 404** via WebFetch, despite being linked on `/contest/` as "View All Contests". Also 404 without the trailing slash. Likely an SPA-only route. |
| `https://www.freelancer.com/contest/create.php?from=ContestRepost&contestId=<id>` | real href seen on `/contest/` (posting flow, not browsing) |
| `contest/<Title-Slug>-<contestId>.html` | contest detail, from API `seo_url` |
| **`https://www.freelancer.com/api/contests/0.1/contests/active/`** | ✅ **the reliable contest surface** — see §6.2 |

`/contest/` shows **no total contest count** on-page. The API reports `total_count: 190` active contests.

### 2.4 Project (job) detail

- `https://www.freelancer.com/projects/<skill-slug>/<seo-title>` — e.g.
  `https://www.freelancer.com/projects/dot-net-core/backend-net-integration`
- `.html` suffix variant also valid (RSS emits it):
  `https://www.freelancer.com/projects/affiliate-marketing/Global-MEXC-Affiliate-Marketing.html`
- Board "Bid now" buttons link to the relative form `/projects/<skill-slug>/<seo-title>`.
- API gives `seo_url` as `"affiliate-marketing/Global-MEXC-Affiliate-Marketing"` → prefix with
  `https://www.freelancer.com/projects/`.

---

## 3. `robots.txt` — crawl rules and the endpoints it *allows*

Source: `https://www.freelancer.com/robots.txt`

Relevant `Disallow` for us: **`Disallow: /jobs/?*`** — query strings on `/jobs/` are explicitly
disallowed to crawlers. (Which dovetails with §4: they don't work server-side anyway.)
Path-based `/jobs/<skill>/<page>` is **not** disallowed. `/job-search/`, `/hire/`, `/projects/` are not disallowed.

Explicitly **allowed** AJAX endpoints — all four are useful:

```
Allow: /ajax/project/getBids.php
Allow: /ajax/pinky/footer.php
Allow: /ajax/count-24h.php      <- 24h volume, see §7.3
Allow: /ajax/_general_vars.php  <- global live counters, see §5
Allow: /ajax/skill-bundle.php   <- top-level categories only
```

Two bots are fully banned (`JoobleBot`, `PetalBot`); `User-agent: *` is otherwise permitted.

Declared sitemaps (all listed under `User-agent: *`):

```
https://www.freelancer.com/sitemap_index_default_s3.xml
https://www.freelancer.com/sitemap_index_default_job-search_s3.xml
https://www.freelancer.com/sitemap_index_default_projects_s3.xml
https://www.freelancer.com/sitemap_index_default_contests_s3.xml
https://www.freelancer.com/sitemap_index_default_profiles_s3.xml
https://www.freelancer.com/sitemap_index_default_jobs_s3.xml
https://www.freelancer.com/sitemap_index_default_hire_s3.xml
https://www.freelancer.com/sitemap_index_default_freelancer-directory_s3.xml
https://www.freelancer.com/sitemap_index_default_portfolios_s3.xml
https://www.freelancer.com/sitemap_index_default_content-hub_s3.xml
https://www.freelancer.com/sitemap_index_default_master-articles_s3.xml
https://www.freelancer.com/sitemap_index_default_hire-job-synonym_s3.xml
https://www.freelancer.com/sitemap_index_default_discover-category_s3.xml
```

---

## 4. Query parameters — TESTED, mostly negative for the website

I tested params rather than assuming. **Almost every web-page query param is client-side only.**

| Param tested | URL | Result |
|---|---|---|
| `?results_per_page=100` | `/jobs/php/?results_per_page=100` | ❌ **No effect server-side.** Still "Showing 1 to 50 of 712 entries", still 50 cards. The param *is* genuine — it appears in the real hrefs of the 20/50/75/100 controls (`/jobs/php?results_per_page=20` etc.) — but it is applied by JS only. |
| `?keyword=mcp` | `/jobs/?keyword=mcp` | ❌ ignored — default board returned |
| `?budget_min=500&budget_max=1500` | `/jobs/php/?budget_min=…` | ❌ ignored — still "712 jobs found"; invented names, **not** real params |
| `?languages=es` | `/jobs/?languages=es` | ❌ ignored server-side — still "5,000 jobs found", all-English titles. **The param name is real** (homepage nav hrefs: `/jobs?languages=en|es|pt|fr|de|hi|zh|ja`) but it only works with JS. |
| `?featured=true` | homepage nav href `/jobs%3Ffeatured%3Dtrue` (URL-encoded `/jobs?featured=true`) | ⚠️ **Not effect-tested.** Param name observed in a real href only. |

**Sort controls have no hrefs at all** — they are JS buttons. Labels observed on `/jobs/php/` and
`/jobs/python/`: `Newest first`, `Lowest budget first`, `Highest budget first`,
`Lowest bids/entries`, `Highest bids/entries`. **There is no URL that expresses a sort.**
Use the API's `sort_field` instead.

Filter panel sections observed on `/jobs/python/` (all JS-driven, no URL representation):
- **Budget** — Fixed Price Projects / Hourly Projects, with min/max range inputs
- **Duration** — `All Durations`, `Less than 1 week`, `1 week to 4 weeks`, `1 month to 3 months`, `3 months to 6 months`, `Over 6 months / Ongoing`, `Unspecified`
- **Type** — `Local Jobs`, `Featured Jobs`, `Recruiter Jobs`, `Full Time Jobs`
- **Skills** — free entry; **Languages** — free entry
- **Job State** — `All open jobs`, `All open and closed jobs`
- **Results per page** — `20` `50` `75` `100`

> **Design implication:** do not build the trend skill on web query params. Use path segments for
> HTML, and the REST API for everything filtered.

---

## 5. Aggregate counts & platform-level stats

### 5.1 Homepage live counters — SOLVED WITHOUT THE BROWSER

`https://www.freelancer.com/ajax/_general_vars.php` (robots-allowed) returns verbatim:

```json
{"currency_sign":"$","currency_code":"USD","user_count":"89531221","project_count":"25782263","onlineusercount":"40680"}
```

- **Registered users: 89,531,221** (~89.5 M — matches the brief's expectation)
- **Total projects posted: 25,782,263** (~25.8 M; brief expected ~25.7 M — it has ticked up)
- **Users online right now: 40,680**

The homepage HTML itself does **not** contain these numbers — it only carries static marketing prose
("talent pool of over 89.5 million professionals", "over 4000 different categories") at
`https://www.freelancer.com/`. The counters are JS-injected. **But the browser is unnecessary
because this endpoint serves the same data as plain JSON.** This supersedes the brief's assumption.

### 5.2 On-page result counts (job board)

Every skill board reports a count. Verified verbatim:

| URL | Count | "Showing" line |
|---|---|---|
| `/jobs/` | `5,000 jobs found` | `Showing 1 to 50 of 5,000 entries` |
| `/jobs/php/` | `712 jobs found` | `Showing 1 to 50 of 712 entries` |
| `/jobs/python/` | `212 jobs found` | `Showing 1 to 50 of 212 entries` |
| `/jobs/claude-code/` | `5 jobs found` | — |
| `/jobs/model-context-protocol/` | `1 jobs found` | `Showing 1 to 1 of 1 entries` |
| `/job-search/python/` | `5,000 python jobs found` | `Showing 1 to 50 of 5,000 entries` |

✅ **The brief's WebSearch hint that the MCP jobs page says "1 active job" is CONFIRMED on-page**
as the exact string `1 jobs found`, H1 `Model Context Protocol (MCP) Jobs`.

**The 5,000 figure is a hard cap, not a real total** — the all-jobs board's last page is `/jobs/100`
(100 × 50 = 5,000). Anything reporting exactly 5,000 is truncated. The API says the true number of
active projects is **6,069**.

### 5.3 Directory-page stats (`/hire/<skill>`)

`https://www.freelancer.com/hire/model-context-protocol` carries platform service-level stats verbatim:
`~470 sec to first bid`, `52+ bids per project`, `9k+ freelancers online`.
These appear to be **global platform stats, not skill-specific** — treat as boilerplate, low signal.

---

## 6. The public REST API (highest-value discovery)

Base: `https://www.freelancer.com/api/projects/0.1/`. **No authentication required** for these reads.
Official developer portal linked from the homepage nav: `https://developers.freelancer.com/`.

### 6.1 Active projects

```
https://www.freelancer.com/api/projects/0.1/projects/active/?limit=1
```
Envelope: `{"status":"success","result":{...,"total_count":N},"request_id":"..."}`

**Verified parameters** (each isolated against a control):

| Param | Verified behaviour |
|---|---|
| `limit`, `offset` | ✅ standard paging |
| `total_count` | ✅ always present. Baseline all-active = **6,069** |
| `jobs[]=<skill_id>` | ✅ **filters by skill id.** `jobs[]=3` (PHP) → `total_count` 709, and every returned project's `jobs` array contained `PHP`. Repeatable for multi-skill. |
| `from_time=<epoch>` | ✅ **date-bounds the set.** Baseline 6,067 → `from_time=1786780800` gives **871**. This is the trend lever. |
| `query=<text>` | ✅ free-text. `query=wordpress` → `total_count` 227, WordPress-related titles |
| `project_types[]=fixed` | ✅ accepted; all returned projects were `type: "fixed"` |
| `job_details=true` | ✅ populates `jobs[]` with `{id, name, category{id,name}, seo_url, local}` |
| `full_description=true` | ✅ populates `description` (otherwise `null`; only `preview_description` given) |
| `sort_field=time_updated` | ⚠️ accepted without error; **ordering effect not independently proven** — mark uncertain |

**Cross-validation — the API and the website agree exactly:**

| skill | `/jobs/<slug>/` says | API `total_count` |
|---|---|---|
| python | 212 | **212** ✅ |
| model-context-protocol | 1 | **1** ✅ |
| claude-code | 5 | **5** ✅ |
| php | 712 | 709 (drifted by 3 during recon) |

This means **the API is a drop-in, higher-fidelity replacement for scraping the board.**

**Project object fields** (complete list, from a live response):
`id, owner_id, title, status, sub_status, seo_url, currency, description, jobs, submitdate,
preview_description, deleted, nonpublic, hidebids, type, bidperiod, budget, hourly_project_info,
featured, urgent, assisted, active_prepaid_milestone, bid_stats, time_submitted, time_updated,
upgrades, qualifications, language, attachments, hireme, hireme_initial_bid, invited_freelancers,
recommended_freelancers, frontend_project_status, nda_signatures, location, true_location, local,
negotiated, negotiated_bid, time_free_bids_expire, can_post_review, files, user_distance,
from_user_location, project_collaborations, support_sessions, track_ids, drive_files, nda_details,
pool_ids, enterprise_ids, timeframe, deloitte_details, is_escrow_project, is_seller_kyc_required,
is_buyer_kyc_required, local_details, equipment, nda_signatures_new, billing_code, enterprises,
enterprise_metadata_values, project_reject_reason, repost_id, client_engagement,
contract_signatures, quotation_id, quotation_version_id, enterprise_linked_projects_details,
equipment_groups, project_source, project_source_reference, quality_details,
previous_recruiter_project_details, project_note, is_quotation_project, quotation_initial_bid,
requires_upfront_funding, group_ids, service_offering_id, owner_info, owner_id_new, blasted`

Verbatim sample (trimmed to the load-bearing fields):

```json
{"id":40650530,"title":"Global MEXC Affiliate Marketing","status":"active",
 "seo_url":"affiliate-marketing/Global-MEXC-Affiliate-Marketing",
 "currency":{"id":11,"code":"INR","sign":"₹","exchange_rate":0.010459,"country":"IN"},
 "submitdate":1786871490,"time_submitted":1786871490,"time_updated":1786871490,
 "preview_description":"I need a results-driven affiliate specialist to grow my referral base for the MEXC exchange. Your jo",
 "type":"fixed","bidperiod":7,
 "budget":{"minimum":12500.0,"maximum":37500.0},
 "bid_stats":{"bid_count":0,"bid_avg":null,"min_amount":null,"max_amount":null},
 "upgrades":{"featured":false,"sealed":false,"nonpublic":false,"fulltime":false,"urgent":false,
             "qualified":false,"NDA":false,"ip_contract":false,"non_compete":false,
             "project_management":false,"pf_only":false,"premium":false,"enterprise":false},
 "language":"en","frontend_project_status":"open","local":false,"pool_ids":["freelancer"]}
```

Note `currency` is **per-project and not normalised** (INR here) — a budget comparison must convert
using the supplied `exchange_rate`.

### 6.2 Active contests

```
https://www.freelancer.com/api/contests/0.1/contests/active/?limit=3
```
(`/api/contests/0.1/contests/?limit=3` without `active/` returns **HTTP 400**.)

`status: success`, `total_count: 190`.

Fields: `id, owner_id, title, seo_url, currency, time_submitted, prize, jobs, description, status,
locked, duration, type, time_posted, time_ended, time_modified, deleted, time_locked, language,
upgrades, files, extended, entry_count, time_signed, interested_freelancer_count,
accepted_file_formats, is_prize_autodistributed, seo_url_new, pool_ids, enterprise_id,
judging_period_days, description_rich_text, enterprise_metadata_values, participating_freelancer_count`

Verbatim sample:

```json
{"id":2777004,"owner_id":94319544,"title":"Tactical Labrador Logo Design",
 "seo_url":"contest/Tactical-Labrador-Logo-Design-2777004.html",
 "seo_url_new":"contest/Tactical-Labrador-Logo-Design-2777004",
 "currency":{"id":1,"code":"USD","sign":"$"},
 "time_submitted":1786807870,"prize":80.0,"status":"active","type":"guaranteed",
 "time_posted":1786807916,"time_ended":1786894316,"time_modified":1786807916,
 "language":"en","judging_period_days":30,"entry_count":null}
```

⚠️ `entry_count`, `participating_freelancer_count` and `jobs` came back `null` in the list view even
though the HTML cards show entry counts (e.g. "472"). A per-contest detail call or the HTML card may
be needed for entry counts — **uncertain, not resolved.**

---

## 7. Recency & trend signals — THE KEY SECTION

Ranked by usefulness.

### 7.1 ⭐ API date-bounded queries — exact, per-skill velocity

`from_time=<epoch>` combined with `jobs[]=<skill_id>` yields **precise counts of projects posted in
an arbitrary window**. This is a true time-series primitive, not an approximation.
I ran this live as an end-to-end validation:

```
GET /api/projects/0.1/projects/active/?limit=1&jobs[]=<id>&from_time=<now-N>
```

| skill (id) | active total | last 7 days | last 24 h |
|---|---|---|---|
| `model_context_protocol` (3104) | 1 | 1 | 0 |
| `claude_code` (3159) | 5 | 5 | 3 |
| `vibe_coding` (3149) | 2 | 2 | 1 |
| `python` (13) | 212 | 206 | 29 |
| `php` (3) | 709 | 683 | 89 |
| `wordpress` (17) | 528 | 506 | 67 |
| **all skills** | **6,069** | — | **818** |

Note how informative this already is: MCP has 1 active project ever-open and 0 in 24 h, while
`claude_code` has 5 active with 3 posted in the last day — the *ratio of 24h to total* is a far
better emergence signal than the raw total. Also note that "active total" ≈ "last 7 days" for every
skill, because projects expire — see §7.5.

### 7.2 ⭐ RSS feed of newest projects — absolute timestamps

`https://www.freelancer.com/rss.xml` — title **"Freelancer - New Projects"**, **20 items**.

Verbatim first item:
- **Title:** `Global MEXC Affiliate Marketing`
- **Link:** `https://www.freelancer.com/projects/affiliate-marketing/Global-MEXC-Affiliate-Marketing.html`
- **pubDate:** `Sun, 16 Aug 2026 05:11:30 -0400`
- **Description:** `"I need a results-driven affiliate specialist to grow my referral base for the MEXC exchange. Your job is to plan and run a campaign that drives qualified sign-ups under my unique affiliate link, then keep optimising until the numbers make sense... (Budget: ₹12500 - ₹37500 INR, Jobs: Advertising, Affiliate Marketing, Digital Marketing, Email Marketing, Internet Marketing, Marketing, PHP, Social Media Marketing)"`

The description helpfully packs **budget + full skill-tag list** into the text in a parseable
`(Budget: … , Jobs: …)` suffix.

⚠️ **The feed is global and cannot be filtered.** Tested `https://www.freelancer.com/rss.xml?skill=php`
→ byte-identical feed, same first item, same 20 titles. No per-skill feed was found.
Good for a heartbeat/latest-20 poll; **not** a per-niche instrument. Use §7.1 for that.

### 7.3 ⭐ Platform-wide 24-hour volume

`https://www.freelancer.com/ajax/count-24h.php` (robots-allowed) returns verbatim:

```json
{"user_count_24h":"12252","project_count_24h":"1673","currency_code":"USD"}
```

**1,673 projects posted in the last 24 h; 12,252 new users in the last 24 h.**
A single cheap call giving the market-wide denominator — ideal for normalising a niche's 24h count
into share-of-market. (Cross-check: the API's own `from_time=now-86400` gave 818 *currently-active*
projects in 24 h; the 1,673 counts all posted regardless of current state. Both are useful, they
measure different things.)

### 7.4 Default board ordering IS newest-first

The board is implicitly recency-sorted, which makes even plain HTML scraping usable for trends.
Evidence: on `/job-search/python/` page 1 every card read `6 days left`, while page 2
(`/job-search/python/2/`) read `5 days left` — monotonically older as you paginate.
A `Newest first` sort control also exists but has **no URL representation** (§4).

### 7.5 "Posted X ago" — where it does and doesn't appear

- **Job cards on the board do NOT show a posted-time.** They show **time-remaining only**, verbatim
  format `"6 days left"` / `"4 days left"` / `"2 days left"`.
- **The project detail page DOES:** `https://www.freelancer.com/projects/dot-net-core/backend-net-integration`
  shows verbatim **`"Posted 1 day ago • Ends in 5 days"`**. Still relative — **no absolute date** anywhere in the HTML.
- **Derivation:** the API gives `bidperiod` (7 for the sampled project) alongside `submitdate`.
  So from a board card: `posted_days_ago ≈ bidperiod − days_left`. Usable, but lossy (day granularity,
  and `bidperiod` varies).
- **Just use the API** — `submitdate` / `time_submitted` / `time_updated` are exact unix epochs.
  This is the only place absolute posting times are exposed.

This also explains §7.1's "active ≈ 7 days" pattern: projects fall off the active board after their
bid period, so **"active project count" is effectively a rolling ~7-day window, not a cumulative total.**
That is convenient — the board count *is* a velocity measure — but must not be described as
"total jobs ever in this niche".

### 7.6 Other date-bounded surfaces
- Sitemap indexes carry `lastmod` (e.g. `2026-08-16T06:20:12+00:00` for the jobs sitemap) — useful only
  for detecting taxonomy refreshes, not job recency.
- No date-range UI exists on the website. The "Duration" filter is about *project length*, not posting date.

---

## 8. Skill taxonomy — how to enumerate every slug

Two independent, complete routes. Both were executed successfully.

### 8.1 Sitemaps (authoritative for *web URLs*)

```bash
curl -s https://www.freelancer.com/sitemap/default/jobs-1.xml.gz | gunzip | grep -o '<loc>[^<]*</loc>'
curl -s https://www.freelancer.com/sitemap/default/hire-1.xml.gz | gunzip | grep -o '<loc>[^<]*</loc>'
```
(Discovered via the sitemap indexes `sitemap_index_default_jobs_s3.xml` / `..._hire_s3.xml`, each of
which contains exactly one child sitemap.)

- **3,417 `<loc>` entries each**, one file each, no pagination.
- Slug sets are **identical** between `/jobs/` and `/hire/` (`diff` empty).
- Emerging skills **are** present — confirmed exact hits for `model-context-protocol`, `claude-code`,
  `vibe-coding`, `openai-codex`, `ai-development`. The taxonomy is current, not stale.
- ⚠️ WebFetch cannot read these (gzip binary) — use `curl` + `gunzip`.

### 8.2 REST API (authoritative for *skill IDs*, which the API needs)

```
https://www.freelancer.com/api/projects/0.1/jobs/
```
Returns **3,421** skill objects (`limit` is ignored — it always returns the full set, ~656 KB).

```json
{"id":3,"name":"PHP","category":{"id":1,"name":"Websites, IT & Software"},
 "active_project_count":null,"seo_url":"php","seo_info":null,"local":false,"questions":null}
```

- `active_project_count` is **always `null`** — it never carries counts. Get counts via
  `projects/active/?jobs[]=<id>&limit=1` → `total_count` (§7.1).
- **17 categories:** `Artificial Intelligence`, `Business, Accounting, Human Resources & Legal`,
  `Data Entry & Admin`, `Design, Media & Architecture`, `Education`, `Engineering & Science`,
  `Freight, Shipping & Transportation`, `Health & Medicine`, `Jobs for Anyone`,
  `Mobile Phones & Computing`, `Product Sourcing & Manufacturing`, `Sales & Marketing`,
  `Telecommunications`, `Trades & Services`, `Translation & Languages`, `Websites, IT & Software`,
  `Writing & Content`.
- **There is a dedicated `Artificial Intelligence` category containing 308 skills** — the natural
  seed set for an AI-niche trend sweep. Sample:
  `(266,'gpgpu') (292,'machine_learning') (1402,'ai_hw_sw') (1596,'ai_rpa_development')
  (2533,'gcp_ai') (2718,'gpt_3') (2753,'midjourney') (2755,'prompt_engineering') (2791,'chatgpt')
  (2801,'autonomous_ai') (3104,'model_context_protocol') (3149,'vibe_coding') (3159,'claude_code')`

### 8.3 🔴 Slug format gotcha — API vs. web URLs differ

The API's `seo_url` uses **underscores**; the web URL uses **hyphens**.

| API `seo_url` | Web URL |
|---|---|
| `model_context_protocol` | `/jobs/model-context-protocol` |
| `c_programming` | `/jobs/c-programming` |
| `claude_code` | `/jobs/claude-code` |
| `php` | `/jobs/php` |

**Convert with `seo_url.replace('_','-')`** when going API → web. (Not every slug differs, but many do.)

### 8.4 Lower-value enumeration routes
- `https://www.freelancer.com/ajax/skill-bundle.php` — returns only **9 top-level buckets**, a
  legacy/coarser grouping than the 17 API categories:
  `[{"id":"1","name":"Websites IT & Software"},{"id":"2","name":"Mobile"},{"id":"3","name":"Writing"},
  {"id":"4","name":"Design"},{"id":"5","name":"Data Entry"},{"id":"6","name":"Product Sourcing & Manufacturing"},
  {"id":"7","name":"Sales & Marketing"},{"id":"8","name":"Business, Accounting & Legal"},{"id":"9","name":"Trades & Services"}]`
- `https://www.freelancer.com/hire/` — human-browsable index, "Browse 3400+ Freelancer Categories",
  grouped under `Websites, IT & Software` / `Writing & Content` / `Design, Media & Architecture` /
  `Data Entry & Admin`, with "View more" → `/hire`. Fine for humans, worse than the sitemap for machines.
- **Related-skill links on a board page** give cheap adjacency for niche expansion. From
  `/jobs/model-context-protocol/`: `/jobs/dot-net/`, `/jobs/dot-net-core/`, `/jobs/ai-integration/`,
  `/jobs/api-developmet/` *(sic — typo is theirs, in the live href)*, `/jobs/asp-net/`,
  `/jobs/backend-development/`, `/jobs/c-sharp-programming/`, `/jobs/microsoft-sql-server/`.

---

## 9. Login walls — what is visible logged out

**Nothing important is gated.** No login was used anywhere in this recon.

### 9.1 Job detail page — fully open ✅
`https://www.freelancer.com/projects/dot-net-core/backend-net-integration`

- Full project description visible, **no signup gate**.
- `$30-250 USD` · `120 proposals` · `"120 freelancers are bidding on average $164 USD for this job"`
- `"Posted 1 day ago • Ends in 5 days"` · `Paid on delivery` · `Project ID: 40646071`
- Full skill-tag list.
- **~12 individual bids are listed logged-out**, each with freelancer username + link, country flag,
  star rating, review count, bid amount USD, delivery timeline, and a proposal-text excerpt.
  (`robots.txt` even allows `/ajax/project/getBids.php`.)
- ❌ **Client-side info is absent** logged-out: no client country, member-since, payment-verified,
  client rating, projects-posted, or hire-rate. This is a real gap for demand-quality scoring.

### 9.2 Freelancer directory `/hire/<skill>` — fully open ✅
Cards render completely with names, ratings, review counts, rates, locations, badges (§10.2).

### 9.3 Individual profile `/u/<username>` — ⚠️ mixed, use `/hire/` instead
`https://www.freelancer.com/u/MAKSOF` returns **HTTP 200** (954 KB, `<title>maksof Profile | Freelancer</title>`),
so it is not hard-gated. But:
- **WebFetch surfaced a signup modal** ("Sign up", continue via Google/Facebook, "Already have an
  account? Log in") instead of profile content.
- **Raw `curl` gets only the Angular shell** — badge strings (`Preferred Freelancer`, `Verified`) and
  the words "reviews"/"portfolio" are present, but rating values, hourly rate and review text are not
  in the served HTML.
- ⚠️ **Uncertain** whether the full profile renders behind the modal for a real JS browser. Not resolved.
- **Recommendation:** take freelancer data from `/hire/<skill>` cards, which are reliably readable and
  already carry every field a supply-side analysis needs.

---

## 10. Per-listing extractable fields (verbatim shapes)

### 10.1 Job card — `/jobs/<skill>/` and `/job-search/<term>/`

| Field | Present? | Verbatim example |
|---|---|---|
| Title | ✅ | `Backend .NET AI Integration` |
| Description snippet | ✅ (truncated, ends `...`) | `I am starting a new project that revolves around ASP .NET Core 8 (C# 12). The priority is pure backend work: designing and coding a robust API layer that will let intelligent agents plug into our existing business systems in real time...` |
| Time | ✅ **time-remaining only** | `4 days left` |
| Average bid | ✅ | `$165 Average bid` |
| Hourly variant | ✅ | `$20 / hr Average bid` |
| Bid count | ✅ | `125 bids` |
| Skill tags | ✅ full list | `.NET, .NET Core, AI Integration, API Development, ASP.NET, Backend Development, C# Programming, Microsoft SQL Server, Model Context Protocol (MCP), Software Architecture` |
| Badges | ✅ | `Verified` (seen on a Python listing) |
| Link | ✅ relative | `[Bid now](/projects/dot-net-core/backend-net-integration)` |
| Posted-time | ❌ not on card | — see §7.5 |
| Budget *range* | ❌ not on card | only on detail page (`$30-250 USD`) |

Full second example: `Python WhatsApp Rent Reminder Bot` · `6 days left` · `Verified` ·
`$246 Average bid` · `70 bids` · skills `FastAPI, Flask, Google Sheets, Linux, PHP, Python, Software Architecture, Twilio`.

**Sealed / NDA / Featured / Urgent flags are NOT visible on cards** in what I retrieved — but they
exist as booleans in the API's `upgrades` object (`featured, sealed, nonpublic, fulltime, urgent,
qualified, NDA, ip_contract, non_compete, project_management, pf_only, premium, enterprise`).
**Prefer the API for flags.**

### 10.2 Freelancer card — `/hire/<skill>`

Source: `https://www.freelancer.com/hire/model-context-protocol`

| Field | Example 1 | Example 2 | Example 3 |
|---|---|---|---|
| Name | `Dev. Team Online` | `Muhammad` | `MAKSOF` |
| Rating | `4.9` | `4.9` | `5.0` |
| Review count | `784` | `608` | `326` |
| "Jobs" figure | `8.3` | `8.5` | `8.6` |
| Hourly rate | `$25 USD per hour` | `$30 USD per hour` | `$50 USD per hour` |
| Location | `Karachi, Pakistan` | `Peshawar, Pakistan` | `Karachi, Pakistan` |
| Badges | `Corporate` | `Preferred Freelancer`, `Verified` | `Preferred Freelancer`, `Verified` |
| Skills | `Model Context Protocol (MCP) PHP ASP Java JSP` | `Model Context Protocol (MCP) PHP Java Python Website Design` | `Model Context Protocol (MCP) JavaScript Node.js PostgreSQL React.js` |
| Tagline | `We build AI-powered software systems, intelligent automation workflows, AI agents, MCP servers...` | `PhD in Artificial Intelligence with 12+ years of experience` | — |

🔴 **The "Jobs" figure is NOT a job count.** Values of `8.3`, `8.5`, `8.6` alongside 784/608/326
reviews cannot be completed-project counts. It is almost certainly a **0–10 quality/experience
score**. **Do not parse this as "jobs completed"** — that would badly corrupt any supply-side
analysis. Marked **uncertain**; needs one confirming look at a rendered card before use.

No pagination or sort controls were observed on `/hire/<skill>` pages — **uncertain** whether the
directory paginates at all.

### 10.3 Contest card — `/contest/`

| Field | Example |
|---|---|
| Title | `Cartoon Humor T-Shirt Illustration` |
| Prize | `$75 USD` |
| Entries | `472` |
| Time remaining | `1 week, 1 day` |

Others: `Motion Graphics Ads for Digital Signage` / `$350 USD` / `260` / `3 days, 9 hours`;
`Dynamic Extreme Sports Promo` / `$500 USD` / `47` / `5 days, 20 hours`.

---

## 11. Recommended recipe for the future trend skill

1. **Taxonomy (cache, refresh weekly):** `GET /api/projects/0.1/jobs/` → 3,421 skills with ids +
   categories. Filter to the `Artificial Intelligence` category (308 skills) or any category of interest.
2. **Market size per niche:** `GET /api/projects/0.1/projects/active/?limit=1&jobs[]=<id>` → `total_count`.
   Remember this is a rolling ~7-day active window (§7.5), not a lifetime total.
3. **Velocity per niche:** same call + `&from_time=<now-86400>` and `<now-604800>`. The
   **24h/total ratio** is the emergence signal.
4. **Market denominator:** `GET /ajax/count-24h.php` → `project_count_24h` to normalise.
5. **Supply side:** `https://www.freelancer.com/hire/<seo_url.replace('_','-')>` for freelancer cards
   (rates, ratings, locations) → demand/supply ratio per niche.
6. **Qualitative detail:** `&job_details=true&full_description=true&limit=50` for descriptions and
   co-occurring skill tags (co-occurrence reveals adjacent niches).
7. **Heartbeat:** poll `https://www.freelancer.com/rss.xml` for the newest 20 platform-wide.
8. **Politeness:** honour `Disallow: /jobs/?*`; ~1 s between calls (used throughout this recon, zero
   blocks, zero CAPTCHAs). Prefer the API over HTML — it is cheaper for them and for us.

---

## 12. Open questions / explicitly uncertain

1. `sort_field=time_updated` — accepted by the API without error, **ordering effect unproven**.
2. `sort_dir`, and the exact allowed values of `sort_field` — **untested**.
3. `?featured=true` on `/jobs` — real param name observed in a homepage href, **effect untested**.
4. Contest API `entry_count` / `jobs` return `null` in the list view although the HTML shows entry
   counts — a detail endpoint probably exists but was **not found**.
5. `/contest/browse/` is linked from `/contest/` but **404s**; whether contests paginate over HTTP
   is **unresolved** (use the API).
6. Whether `/hire/<skill>` paginates — **no controls observed**, unconfirmed.
7. Whether `/u/<username>` fully renders behind the signup modal in a real browser — **unresolved**.
8. The `/hire` card "Jobs" figure (`8.3`, `8.5`, `8.6`) — believed to be a 0–10 score, **not** a job
   count. **Confirm before parsing.**
9. Whether the API rate-limits unauthenticated reads — **not probed** (I stayed well under any
   plausible threshold).
10. The remaining sitemap indexes (`projects`, `profiles`, `freelancer-directory`, `contests`) were
    **not downloaded**; `projects` in particular could enable a bulk historical corpus.

---

## Appendix — every URL touched

**Worked:** `/robots.txt` · `/` · `/jobs/` · `/jobs/2/` · `/jobs/php/` · `/jobs/python/` ·
`/jobs/claude-code/` · `/jobs/model-context-protocol/` · `/job-search/` · `/job-search/python/` ·
`/job-search/python/2/` · `/hire/` · `/hire/model-context-protocol` · `/contest/` ·
`/projects/dot-net-core/backend-net-integration` · `/u/MAKSOF` (200, shell) · `/rss.xml` ·
`/ajax/_general_vars.php` · `/ajax/count-24h.php` · `/ajax/skill-bundle.php` ·
`/api/projects/0.1/projects/active/` · `/api/projects/0.1/jobs/` · `/api/contests/0.1/contests/active/` ·
`/sitemap_index_default_jobs_s3.xml` · `/sitemap_index_default_hire_s3.xml` ·
`/sitemap/default/jobs-1.xml.gz` · `/sitemap/default/hire-1.xml.gz`

**Failed:** `/contest/browse/` (404) · `/contest/browse` (404) · `/api/contests/0.1/contests/?limit=3` (400)

**Params that did nothing:** `/jobs/?keyword=mcp` · `/jobs/?languages=es` ·
`/jobs/php/?results_per_page=100` · `/jobs/php/?budget_min=500&budget_max=1500` · `/rss.xml?skill=php`
