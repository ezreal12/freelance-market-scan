# Malt (www.malt.fr) — logged-out data-collection capacity

Measured 2026-08-16. Host: `www.malt.fr` only (`en.malt.fr` and `www.malt.com` never touched).
Browser tab `tab-4`. Logged out, cookie consent banner NOT accepted (left dismissed/ignored).
No CAPTCHA, no Cloudflare challenge, no rate-limit block encountered at ~5-6s pacing across 9 navigations.

Probe term throughout: `mcp` (small AI niche).
Tag URL: `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849`
Search URL: `https://www.malt.fr/s?q=mcp`

---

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

## A. Exact card count on a tag page

### A1. Single page load (no `?p=` param)

URL: `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849`

```js
new Set([...document.querySelectorAll('a[href^="/profile/"]')]
  .map(a => a.getAttribute('href').split('?')[0])).size
```

Result: **100 distinct** `/profile/<handle>` links.
Raw anchor count was also 100 — on this layout each card emits exactly one profile anchor, so
raw == distinct on a single page. (Dedupe still required ACROSS pages — see A4.)

### A2. Pagination controls / load-more / infinite scroll

- **No visible pagination control.** Query for buttons/links matching `plus|more|suivant|next|page|charger|voir`
  returned `[]`:
  ```js
  [...document.querySelectorAll('button,a[role="button"],[class*="pagination" i],[class*="load" i]')]
    .map(e => ({tag:e.tagName, txt:(e.innerText||'').trim().slice(0,60)}))
    .filter(o => o.txt && /plus|more|suivant|next|page|charger|voir/i.test(o.txt))
  // => []
  ```
- **No infinite scroll.** Scrolled to true bottom (12 iterations, 600ms apart, then 2s settle):
  ```js
  for (let i=0;i<12;i++){ window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise(r=>setTimeout(r,600)); }
  ```
  Result: `{before: 100, after: 100, scrollHeightBefore: 2094, scrollHeightAfter: 2094, scrollY: 1611}`
  scrollY 1611 + viewport 483 = 2094 = scrollHeight, i.e. genuinely at the bottom.
  Screenshot at bottom confirmed the footer ("MALT. ALL RIGHTS RESERVED") with no load-more control.
- **HIDDEN `rel="next"` link IS present** even though no visible control is:
  ```js
  [...document.querySelectorAll('a[href*="p=2"],a[rel="next"],link[rel="next"]')]
    .map(a => a.getAttribute('href'))
  // => ["/s/tags/mcp-69089940951c5055bb0dc849?p=2"]
  ```
  This is the SEO pagination hint. It is the entry point to the paginated series.

### A3. `?p=N` pagination — WORKS, NOT WALLED

Each page counted with the same dedupe snippet as A1.

| URL | Distinct profiles | `rel=next` present | Notes |
|---|---|---|---|
| `…mcp-69089940951c5055bb0dc849` (bare) | 100 | yes → `?p=2` | |
| `…?p=1` | 100 | — | redirects to bare URL |
| `…?p=2` | 100 | yes → `?p=3` | `isWall: false`, HTTP 200, real cards |
| `…?p=3` | 100 | **no** (absent) | still 100 real cards despite no rel=next |
| `…?p=4` | **58** | no | LAST page with content |
| `…?p=10` | **0** | no | empty result page, `bodyLen: 1353`, NOT a signup wall (`isWall: false`) |

Over-running the end is **safe and cheap**: `p=10` returned an ordinary empty page (HTTP 200,
no redirect, no wall, no challenge). A collector can walk `p=1,2,3,…` until a page yields 0.

**`rel="next"` is unreliable as a stop condition** — `p=3` had NO `rel=next` yet `p=4` still
returned 58 profiles. Stop on **zero profiles**, never on missing `rel=next`.

### A4. Pages OVERLAP — cross-page dedupe is mandatory

Handles were accumulated in `localStorage` across navigations (same origin persists):

```js
const cur = [...new Set([...document.querySelectorAll('a[href^="/profile/"]')]
  .map(a => a.getAttribute('href').split('?')[0]))];
const store = JSON.parse(localStorage.getItem('__cap') || '{}');
store['pN'] = cur; localStorage.setItem('__cap', JSON.stringify(store));
```

Measured overlaps:

| Pair | Shared handles |
|---|---|
| p1 ∩ p2 | 0 |
| p1 ∩ p3 | 0 |
| p2 ∩ p3 | **33** |
| p3 ∩ p4 | 1 |

Final union across p1–p4:

```js
const all = ['p1','p2','p3','p4'].flatMap(k => store[k] || []);
({ sumWithDupes: all.length, UNION_DISTINCT: new Set(all).size,
   duplicatesRemoved: all.length - new Set(all).size })
// => { sumWithDupes: 358, UNION_DISTINCT: 324, duplicatesRemoved: 34 }
```

- Per-page: `{p1: 100, p2: 100, p3: 100, p4: 58}`
- Naive sum: **358**
- **True distinct: 324**
- Duplicates: **34 (9.5% waste)**

Result ordering is **not stable between requests** — the p2/p3 overlap of 33 means the ranking
shifts between HTTP requests. Quotas must be set on *deduped* counts and collectors must dedupe
by `/profile/<handle>` globally, not per page.

### A5. STATED MAXIMUM

- **One tag page URL, single load: exactly 100 distinct profiles.** This is a hard per-page cap
  (three separate pages each returned precisely 100).
- **One tag page series, fully paginated and deduped: 324 distinct profiles** for `mcp`.
  Cost: 4 successful navigations (+1 to confirm exhaustion) ≈ 5 page loads.
- Generalisation to other tags is **UNKNOWN** — only `mcp` was paginated to exhaustion. The 100/page
  cap is likely global; the total (324) is term-specific and bounded by that term's population.

---

## B. Facet / filter panel

### B1. Tag page — NO FACETS

URL: `https://www.malt.fr/s/tags/mcp-69089940951c5055bb0dc849`

```js
({ hasFiltresWord: /Filtres/i.test(document.body.innerText),
   facetCounts: (document.body.innerText.match(/[A-Za-zÀ-ÿ0-9 .+#/-]+\(\s*\d[\d\s]*\)/g) || []).length })
// => { hasFiltresWord: false, facetCounts: 0 }
```

**Confirmed: `/s/tags/…` pages carry NO `Filtres` heading and NO facet counts.** The exact-integer
surface does not exist on tag pages.

### B2. Search page — FACETS PRESENT with exact integers

URL: `https://www.malt.fr/s?q=mcp`

7 facet groups found (`Filtres`, `Tarif / jour`, `Niveau d'expérience`, `Spécialité`, `Catégorie`,
`Langues`, `Secteur d'activité`), 47 checkbox inputs.

Note: `/Filtres/i.test(document.body.innerText)` returned **false** while the `<h2>Filtres</h2>`
existed — the panel is collapsed/aria-hidden so `innerText` skips it. **Query the DOM, not
`innerText`, to read facets:**

```js
[...document.querySelectorAll('label,span,li,button,div')]
  .map(e => e.childElementCount === 0 ? e.innerText.trim() : '')
  .filter(t => /\(\s*\d[\d\s ]*\)\s*$/.test(t))
```

Exact facet integers recorded verbatim for `q=mcp`:

**Niveau d'expérience**
- `0-2 ans (49)`
- `3-7 ans (272)`
- `8-15 ans (295)`
- `16 ans et + (111)`

**Spécialité**
- `Python (291)`
- `React.js (211)`
- `Node.js (193)`
- `PostgreSQL (183)`
- `SQL (149)`

**Catégorie**
- `Développeur Web Back-end (280)`
- `Ingénieur logiciel (247)`
- `Ingénieur IA (204)`
- `Développeur Web Front-end (200)`
- `Développeur full stack (151)`
- `Data Scientist (83)`
- `Développeur Mobile (72)`

**Langues**
- `Français (715)`
- `Anglais (630)`
- `Espagnol (44)`
- `Arabe (43)`
- `Italien (14)`
- `Portugais (8)`
- `Allemand (5)`
- `Russe (5)`
- `Hébreu (3)`
- `Hindi (2)`
- `Voir plus (7)`

**Secteur d'activité**
- `Services numériques et IT (340)`
- `Édition de logiciels (296)`
- `Entreprises du numérique (231)`
- `Conseil et audit (216)`
- `E-commerce (202)`
- `Banques et services financiers (148)`
- `Formation et e-learning (91)`
- `Immobilier (50)`
- `Santé et bien-être (50)`
- `Assurance (41)`
- `Média et presse (35)`
- `Secteur public (35)`

`Tarif / jour` exposed no labelled counts (slider control) — count values UNKNOWN.

**Capacity implication:** facet integers substantially exceed both the 300+ headline and the 324
collectable profiles — `Français (715)` implies the matched population for `mcp` is ~715+, roughly
2.2x what is actually scrapeable. Facets are the only way to size a market beyond what can be
collected. They are free (1 navigation) and exact. Caveat: language facets are multi-valued per
freelancer, so groups do not sum to the population.

---

## C. Search page yield and the pagination wall

URL: `https://www.malt.fr/s?q=mcp`

```js
new Set([...document.querySelectorAll('a[href^="/profile/"]')]
  .map(a => a.getAttribute('href').split('?')[0])).size
// => 24
```

**24 distinct profiles** — exactly matching the recon figure of 24 for another term. This looks
like a fixed page-1 cap on `/s?q=`, independent of term.
No `rel="next"` and no `p=2` link exposed in the DOM (`nextLinks: []`).

### Signup wall — confirmed, tested ONCE, not retried

Navigated `https://www.malt.fr/s?q=mcp&p=2`:

```js
({ url: location.href, pathname: location.pathname, isSignupWall: /who-are-you/.test(location.pathname) })
// => { url: "https://www.malt.fr/who-are-you?redirect=/s?q=mcp%26p=2",
//      pathname: "/who-are-you", isSignupWall: true }
```

- Redirected to `/who-are-you?redirect=/s?q=mcp%26p=2`
- Title: `Créer un compte | Malt`
- H1: `Inscrivez-vous pour profiter de toute l'expérience Malt / Quel type de compte souhaitez-vous créer ?`
- Profile links on wall page: 1 (incidental, not a result card)

**`/s?q=` is hard-capped at 24 distinct profiles per query, logged out.** Not a rate-limit or a
CAPTCHA — a deliberate product signup wall. This wall does **not** apply to `/s/tags/…?p=N`.

---

## D. Headline count behaviour — UNUSABLE

Verbatim string, identical on every surface tested:

```
Plus de 300 freelances “mcp" disponibles
```

- Tag page: appears as `<h2>`; the `<h1>` is `mcp freelances`
- Search page `/s?q=mcp`: appears as the `<h1>`
- Identical on tag `p=1`, `p=2`, `p=3` — and **also on `p=10`, which contained zero cards**

**The headline saturates and is unusable as a count.** It reads "Plus de 300" for `mcp`, a small
niche whose true collectable population is 324 and whose facet-implied population is ~715. It does
not degrade to a real number for small niches, and it does not decrement across pages. Note also
that the curly quote is a right-double-quote on both sides (`“mcp"`), which matters if parsing.

**Use facet integers (section B2) instead of the headline for any sizing quota.** For terms too
small to trip the 300 threshold the headline may show a real integer, but that is **UNKNOWN** —
not tested, since `mcp` already saturated.

---

## Practical quota guidance for the market-research skill

| Surface | Navigations | Distinct profiles | Exact integers |
|---|---|---|---|
| `/s?q=<term>` page 1 | 1 | 24 | Yes — full facet panel |
| `/s?q=<term>&p=2+` | — | 0 (signup wall) | — |
| `/s/tags/<slug>` single load | 1 | 100 | No |
| `/s/tags/<slug>?p=1..N` full walk | N+1 | 324 (term-dependent) | No |

Recommended per-term recipe (~6 navigations, verified safe at 5-6s pacing):
1. One hit on `/s?q=<term>` → 24 profiles **plus the full exact-integer facet panel** (market size).
2. Walk `/s/tags/<slug>?p=1,2,3,…` until a page returns 0 profiles → up to ~324 profiles.
3. Dedupe by `/profile/<handle>` globally; budget ~10% duplicate waste.

Quota realism: **do not write a quota above 100 profiles per single page load, nor above ~325 per
tag term, nor above 24 per search query.** A quota assuming "all 715 Français-tagged mcp
freelancers" is unachievable logged-out.

## UNKNOWN / not measured

- Whether the 100/page cap and `?p=` behaviour hold for tags other than `mcp` (only `mcp` exhausted).
- Whether a maximum page index exists independent of result count (e.g. a `p=50` ceiling).
- Whether the headline yields a real integer for terms with fewer than 300 matches.
- `Tarif / jour` facet counts (slider, no labelled integers).
- Per-profile detail-page cost/yield — out of scope here.
- Rate-limit threshold: 9 navigations at 5-6s spacing produced no block. The actual ceiling is untested.
- `en.malt.fr` and `www.malt.com` — deliberately untouched per instructions.
