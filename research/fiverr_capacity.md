# Fiverr Data-Collection Capacity Measurement

**Status: INCOMPLETE — terminated by PerimeterX CAPTCHA.**

```
CAPTCHA_BLOCKED: tabId=tab-1 url=https://www.fiverr.com/search/gigs?query=mcp%20server&page=2 code=PXCR10002539
```

- Date of measurement: 2026-08-16
- Browser tab: `tab-1` only (no `tabs_create` called)
- Navigations performed before block: **2** (search page 1, search page 2)
- Pacing used: `computer{action:"wait", duration:6}` before every navigation

The block occurred on the **second** navigation of the session, on the very first
pagination attempt. The "verified safe across 12 navigations" pacing assumption in the
task brief did **not** hold. See "Blocking event" below.

---

## Blocking event

Navigated to `https://www.fiverr.com/search/gigs?query=mcp%20server&page=2` after a 6s
wait. The tab title returned as `It needs a human touch`.

Confirmed with a single JS read (no re-navigation, no retry):

```js
(() => {
  const t = document.body.innerText;
  const code = t.match(/ERRCODE\s*[:\-]?\s*([A-Z0-9\-_]+)/i) || t.match(/(PXCR[A-Za-z0-9\-_]*)/);
  const ref = t.match(/Reference ID[:\s]*([A-Za-z0-9\-]+)/i);
  return { url: location.href, title: document.title, code: code?code[1]:null,
           ref: ref?ref[1]:null, text: t.slice(0,700) };
})()
```

Result:

- `url`: `https://www.fiverr.com/search/gigs?query=mcp%20server&page=2`
- `title`: `It needs a human touch`
- `code`: `PXCR10002539`
- `ip` reported by the block page: `175.124.153.75`
- `traceId` reported by the block page: `4724f0b4cfb94c8c8dd201ce15372050`

Per the hard-stop rule, no retry and no further navigation was attempted. Everything
below marked UNKNOWN was never measured, not estimated.

---

## A. Search pagination depth — PARTIAL

URL family: `https://www.fiverr.com/search/gigs?query=mcp%20server`

### Page 1 — MEASURED

Card selector was chosen empirically. Selector probe run on page 1:

```js
(() => {
  const probes = {
    'div[data-gig-id]': document.querySelectorAll('div[data-gig-id]').length,
    '[data-gig-id]': document.querySelectorAll('[data-gig-id]').length,
    '[data-impression-collected]': document.querySelectorAll('[data-impression-collected]').length,
    '.gig-card-layout': document.querySelectorAll('.gig-card-layout').length,
    '[class*="gig-card"]': document.querySelectorAll('[class*="gig-card"]').length,
    'a[href*="context_referrer=search_gigs"]': document.querySelectorAll('a[href*="context_referrer=search_gigs"]').length,
    'a[href*="?context"]': document.querySelectorAll('a[href*="?context"]').length,
    '[role="listitem"]': document.querySelectorAll('[role="listitem"]').length
  };
  const ctxAnchors = [...document.querySelectorAll('a[href*="context"]')].map(a=>a.getAttribute('href'));
  return { probes, ctxSample: ctxAnchors.slice(0,6), ctxTotal: ctxAnchors.length };
})()
```

Probe results on `https://www.fiverr.com/search/gigs?query=mcp%20server`:

| Selector | Count |
|---|---|
| `[data-gig-id]` | 48 |
| `div[data-gig-id]` | 48 |
| `.gig-card-layout` | 48 |
| `[class*="gig-card"]` | 144 |
| `a[href*="context_referrer=search_gigs"]` | 144 |
| `a[href*="?context"]` | 144 |
| `[data-impression-collected]` | 6 |
| `[role="listitem"]` | 0 |

**Canonical card selector: `[data-gig-id]` (= `.gig-card-layout`). 144/48 = exactly 3
anchors per card, so anchor counts must be divided by 3 and must not be used raw.**

Main measurement snippet, run on page 1:

```js
(() => {
  const t = document.body.innerText;
  const captcha = /needs a human touch|PXCR|Press & Hold/i.test(t);
  const cards = [...document.querySelectorAll('[data-gig-id]')];
  const ids = cards.map(c=>c.getAttribute('data-gig-id'));
  const slugs = [...new Set([...document.querySelectorAll('a[href*="context_referrer"]')].map(a=>a.getAttribute('href').split('?')[0]))];
  const m = t.match(/([\d,]+)\+?\s+results/i);
  const empty = /no results|couldn't find|didn't find/i.test(t);
  return {url:location.href, captcha, empty, results:m?m[0]:null,
    cardCount:cards.length, uniqueIds:new Set(ids).size, uniqueSlugs:slugs.length,
    ids:ids.join(','), firstSlug:slugs[0], lastSlug:slugs[slugs.length-1]};
})()
```

Results for `https://www.fiverr.com/search/gigs?query=mcp%20server`:

- `results`: **`"735 results"`**
- `cardCount`: **48**
- `uniqueIds`: 48 — but see note below, this is misleading
- `uniqueSlugs`: **45**
- `captcha`: false, `empty`: false
- `firstSlug`: `/huzaifasaad697/be-your-mern-stack-react-js-node-js-developer`
- `lastSlug`: `/zain_abbas25/build-a-custom-mcp-server-to-connect-your-ai-to-any-api-data-or-tool`

### Finding: `data-gig-id` is NOT a bare gig id — and page 1 contains in-page duplicates

The attribute value has the form `<gigId>_<positionIndex>`, e.g. `346216171_0`,
`373527862_1`. Because the position index is appended, `new Set(rawValues).size` is
always equal to `cardCount` and is **useless as a distinctness key**. The base id must be
split off:

```js
[...document.querySelectorAll('[data-gig-id]')].map(c=>c.getAttribute('data-gig-id').split('_')[0])
```

Raw values captured on page 1 (48 nodes, in DOM order):

```
346216171_0,373527862_1,320718740_2,494280643_3,444507199_4,478023145_5,458477316_6,
494804760_7,350161861_8,484189837_9,499689070_10,488804790_11,462167933_12,494804760_13,
465906060_14,474914993_15,424245520_16,460146435_17,455287670_18,475801702_19,486892980_20,
474914993_21,421455353_22,433563577_23,426413204_24,497996764_25,477230049_26,497780086_27,
428337490_28,452868346_29,501153227_30,460838047_31,477081673_32,426413204_33,494988734_34,
497641088_35,499564454_36,494736723_37,500381880_38,451966401_39,501323157_40,460625600_41,
486301465_42,420324879_43,496963738_44,491657192_45,495510290_46,493551657_47
```

Stripping the position suffix gives **45 distinct gig ids across 48 card slots**. Three
gigs are rendered twice on the same page:

| Gig id | Rendered at positions |
|---|---|
| `494804760` | 7 and 13 |
| `474914993` | 15 and 21 |
| `426413204` | 24 and 33 |

This is independently corroborated by `uniqueSlugs` = 45 from the deduplicated href set,
which matches the deduplicated base-id count exactly.

**Consequence for quota planning: the per-page yield of distinct gigs on search is 45, not
48 — roughly a 6% duplicate rate within a single page. Any quota written as
`pages x 48` overstates real yield. Whether the ~6% in-page duplicate rate is stable
across pages and queries is UNKNOWN (only one page was sampled).**

### Pages 2, 10, 16, 25 — UNKNOWN

- `&page=2` — **never rendered.** Navigation returned the PerimeterX interstitial.
- `&page=10` — UNKNOWN, not attempted.
- `&page=16` — UNKNOWN, not attempted.
- `&page=25` — UNKNOWN, not attempted.

### Maximum reachable page — UNKNOWN

Not determined. No page beyond page 1 was ever successfully loaded, so the clamping
behaviour (silent clamp vs. empty result set vs. error) was never observed.

### Maximum distinct gigs collectable for one query — UNKNOWN

Not determined. The only defensible measured figure is the **floor**: 45 distinct gigs
from page 1 alone. The commonly assumed `734/48 ≈ 15 pages` figure was **not verified**
and must not be treated as measured.

### Cross-page distinctness — UNKNOWN

Not tested. Note that the confirmed presence of *within*-page duplicates makes
*between*-page duplication plausible and worth testing explicitly before any quota is
set — but this is an inference, not a measurement.

---

## B. Tag page pagination — UNKNOWN

`https://www.fiverr.com/gigs/mcp` was **never visited**; the CAPTCHA fired before this
surface was reached.

- Does it paginate at all? UNKNOWN
- Do `?page=2` slugs differ from page 1? UNKNOWN
- Cards rendered per load? UNKNOWN
- Is the claimed "1502 services available" reachable, or capped at one screen? UNKNOWN

---

## C. Count stability — 1 of 3 reads obtained

Only the first of the three planned reads was taken. The session ended before the
mid-session and end-of-session reloads.

| Read | When | URL | Verbatim string |
|---|---|---|---|
| 1 | session start | `https://www.fiverr.com/search/gigs?query=mcp%20server` | `735 results` |
| 2 | mid-session | — | UNKNOWN (not taken) |
| 3 | session end | — | UNKNOWN (not taken) |

Extraction method: `document.body.innerText.match(/([\d,]+)\+?\s+results/i)[0]`

**Observed drift within this session: none measurable — a single sample cannot establish
a noise floor.** The prior recon values (734, then 735) are second-hand and were not
reproduced here; combining them with this session's 735 to claim a "1-unit drift" would
mix measurement sessions and is not supported. **Noise floor: UNKNOWN.**

---

## D. Per-page card yield on other surfaces — UNKNOWN

`https://www.fiverr.com/categories/programming-tech/ai-coding/ai-integrations` was
**never visited**.

- Cards per page? UNKNOWN
- Does `&page=2` yield distinct slugs? UNKNOWN

---

## Operational finding for the market-research skill

This is the most quota-relevant result of the session, even though it is negative.

- The CAPTCHA triggered on the **2nd navigation**, roughly 15 seconds into the session,
  with a compliant 6-second pre-navigation wait.
- The trigger was the **first `&page=` request**. Page 1 of search loaded cleanly; the
  paginated request did not. This is consistent with pagination parameters being scored
  more aggressively than bare search URLs, but with n=1 that is a **hypothesis, not a
  finding** — it could equally be cumulative per-IP scoring from the earlier recon runs
  and the other marketplace tabs active in this session.
- Blocking is **per-IP** (`175.124.153.75` was named in the interstitial), so it will
  affect every Fiverr agent sharing this egress address, not just `tab-1`.

**Implication: any collection quota that assumes deep pagination on Fiverr is currently
unvalidated. The only empirically supported per-query yield is 45 distinct gigs from a
single unpaginated search load.** Deep-pagination quotas need re-measurement from a
cooled-down or different egress before they can be relied on.

### Re-measurement plan (nothing below has been executed)

1. Wait for the PerimeterX block to age out before any further Fiverr requests.
2. Re-test `&page=2` **first**, in isolation, as the session's opening navigation, to
   separate "pagination is penalised" from "session was already scored".
3. Only after page 2 loads cleanly, proceed to deep pages, then tag pages, then category.
4. Use base-id dedup (`split('_')[0]`) for every distinctness check.
