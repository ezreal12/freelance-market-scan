#!/usr/bin/env python3
"""
Freelancer.com public REST API client for market scans.

Freelancer.com is the only one of the four platforms with an open, unauthenticated
API, and its counts match the website exactly. Use this instead of scraping — it is
faster, more precise, and gives absolute timestamps that the HTML never exposes.

Every result carries the exact URL it came from, so findings stay checkable.

Usage
-----
  # Resolve names to skill ids (substring match, case-insensitive)
  python freelancer_api.py skills mcp claude agent

  # Demand + velocity for one or more skills
  python freelancer_api.py demand model_context_protocol claude_code python

  # Platform-wide denominator (for normalising a niche's share)
  python freelancer_api.py platform

  # Recent projects with descriptions and co-occurring skill tags
  python freelancer_api.py projects claude_code --limit 20

Add --json to emit machine-readable output, or --out FILE to save it.

Notes
-----
"Active" is a rolling ~7-day window: projects expire after their bid period, so an
active count is already a velocity measure, not a lifetime total. Say so in reports.
"""

import argparse
import json
import sys
import time
import urllib.parse
import urllib.request

API = "https://www.freelancer.com/api/projects/0.1"
COUNT_24H = "https://www.freelancer.com/ajax/count-24h.php"
GENERAL_VARS = "https://www.freelancer.com/ajax/_general_vars.php"
WEB = "https://www.freelancer.com"

# Be a good citizen: the recon pass ran ~1s apart across dozens of calls with zero blocks.
THROTTLE_SECONDS = 1.0
_last_call = [0.0]


def _get(url):
    """GET a URL, returning parsed JSON plus the URL itself for provenance."""
    elapsed = time.time() - _last_call[0]
    if elapsed < THROTTLE_SECONDS:
        time.sleep(THROTTLE_SECONDS - elapsed)
    req = urllib.request.Request(url, headers={"User-Agent": "market-scan/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        body = resp.read().decode("utf-8")
    _last_call[0] = time.time()
    return json.loads(body)


def fetch_skills():
    """All ~3,400 skills with ids and categories. One call, ~650KB, worth caching."""
    url = f"{API}/jobs/"
    data = _get(url)
    return data["result"], url


def find_skills(terms):
    """Substring-match skill names and seo_urls. Returns matches with web URLs attached."""
    skills, url = fetch_skills()
    out = []
    for term in terms:
        t = term.lower().replace("-", "_")
        hits = [
            s for s in skills
            if t in s["name"].lower() or t in (s.get("seo_url") or "").lower()
        ]
        for s in hits:
            seo = s.get("seo_url") or ""
            out.append({
                "query": term,
                "id": s["id"],
                "name": s["name"],
                "seo_url": seo,
                "category": (s.get("category") or {}).get("name"),
                # API uses underscores, web URLs use hyphens — this trips people up.
                "jobs_url": f"{WEB}/jobs/{seo.replace('_', '-')}",
                "hire_url": f"{WEB}/hire/{seo.replace('_', '-')}",
            })
    return out, url


def count_active(skill_id=None, query=None, from_time=None):
    """total_count of currently-active projects, optionally skill- and date-bounded."""
    params = [("limit", "1")]
    if skill_id is not None:
        params.append(("jobs[]", str(skill_id)))
    if query:
        params.append(("query", query))
    if from_time is not None:
        params.append(("from_time", str(int(from_time))))
    url = f"{API}/projects/active/?" + urllib.parse.urlencode(params)
    data = _get(url)
    return data["result"]["total_count"], url


def demand(skill_id, name=None):
    """Active / 7-day / 24-hour counts for a skill. The 24h:total ratio is the emergence signal."""
    now = int(time.time())
    total, u_total = count_active(skill_id=skill_id)
    d7, u_7 = count_active(skill_id=skill_id, from_time=now - 7 * 86400)
    d1, u_1 = count_active(skill_id=skill_id, from_time=now - 86400)
    return {
        "skill_id": skill_id,
        "skill": name,
        "active_total": total,
        "posted_7d": d7,
        "posted_24h": d1,
        # Guard against divide-by-zero on dead niches.
        "velocity_24h_ratio": round(d1 / total, 4) if total else None,
        "sources": {"active_total": u_total, "posted_7d": u_7, "posted_24h": u_1},
        "note": "active_total is a rolling ~7-day window (projects expire), not a lifetime total",
    }


def platform_stats():
    """Market-wide denominators, for turning a niche count into share-of-market."""
    out = {"sources": {}}
    try:
        c = _get(COUNT_24H)
        out["projects_24h"] = int(c["project_count_24h"])
        out["new_users_24h"] = int(c["user_count_24h"])
        out["sources"]["count_24h"] = COUNT_24H
    except Exception as e:
        out["count_24h_error"] = str(e)
    try:
        g = _get(GENERAL_VARS)
        out["registered_users"] = int(g["user_count"])
        out["projects_all_time"] = int(g["project_count"])
        out["users_online"] = int(g["onlineusercount"])
        out["sources"]["general_vars"] = GENERAL_VARS
    except Exception as e:
        out["general_vars_error"] = str(e)
    total, u = count_active()
    out["active_projects_all_skills"] = total
    out["sources"]["active_all"] = u
    return out


PAGE = 100  # the API caps a single response near 100 regardless of what `limit` asks for


def projects(skill_id, limit=20, offset=0):
    """Recent projects with descriptions and skill tags — the co-occurrence source.

    Walks `offset` in PAGE-sized steps until `limit` records are collected or the
    result set runs out. Without this the caller silently sees only the first ~100
    projects, which quietly halves the sample for any skill busier than that —
    `python` (id 13) carries ~212 active, so a reference-niche baseline read from
    one page is built on half the market.
    """
    rows, sources, seen = [], [], set()
    while len(rows) < limit:
        params = [
            ("limit", str(min(PAGE, limit - len(rows)))),
            ("offset", str(offset + len(rows))),
            ("jobs[]", str(skill_id)),
            ("job_details", "true"),
            ("full_description", "true"),
        ]
        url = f"{API}/projects/active/?" + urllib.parse.urlencode(params)
        sources.append(url)
        page = _get(url)["result"]["projects"]
        # A SHORT page does not mean the end: measured 2026-08-16, skill 13 returned
        # 97 rows at offset=0 and another 98 at offset=97. Only an empty page — or a
        # page whose ids are all already seen — actually terminates the walk.
        fresh = [_shape(p) for p in page if p["id"] not in seen]
        seen.update(p["id"] for p in page)
        rows.extend(fresh)
        if not fresh:
            break
    return rows, sources


def _shape(p):
    """One API project record → one flat row."""
    budget = p.get("budget") or {}
    cur = (p.get("currency") or {})
    return {
        "id": p["id"],
        "title": p["title"],
        "url": f"{WEB}/projects/{p.get('seo_url', '')}",
        "submitdate_epoch": p.get("submitdate"),
        "submitted": time.strftime("%Y-%m-%d %H:%M", time.gmtime(p["submitdate"]))
                     if p.get("submitdate") else None,
        "type": p.get("type"),
        "budget_min": budget.get("minimum"),
        "budget_max": budget.get("maximum"),
        # Budgets are NOT normalised — each project is in its own currency.
        "currency": cur.get("code"),
        "exchange_rate_to_usd": cur.get("exchange_rate"),
        "bid_count": (p.get("bid_stats") or {}).get("bid_count"),
        "bid_avg": (p.get("bid_stats") or {}).get("bid_avg"),
        "skills": [j["name"] for j in (p.get("jobs") or [])],
        "description": p.get("description") or p.get("preview_description"),
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["skills", "demand", "platform", "projects"])
    ap.add_argument("terms", nargs="*", help="skill names, seo_urls, or numeric ids")
    ap.add_argument("--limit", type=int, default=20,
                    help="total records wanted; pages past the API's ~100 cap automatically")
    ap.add_argument("--offset", type=int, default=0,
                    help="skip this many records before collecting")
    ap.add_argument("--json", action="store_true", help="emit JSON instead of text")
    ap.add_argument("--out", help="also write the JSON result to this file")
    args = ap.parse_args()

    if args.command == "skills":
        rows, src = find_skills(args.terms)
        result = {"source": src, "matches": rows}
        if not args.json:
            for r in rows:
                print(f"{r['id']:>6}  {r['name']:<45} {r['category'] or ''}")
                print(f"        {r['jobs_url']}")
            print(f"\n{len(rows)} matches · source: {src}")

    elif args.command == "demand":
        resolved = []
        for t in args.terms:
            if t.isdigit():
                resolved.append((int(t), t))
            else:
                hits, _ = find_skills([t])
                # Exact seo_url match wins; otherwise take the top substring hit.
                exact = [h for h in hits if h["seo_url"] == t.lower().replace("-", "_")]
                pick = exact[0] if exact else (hits[0] if hits else None)
                if pick:
                    resolved.append((pick["id"], pick["name"]))
                else:
                    print(f"warning: no skill matched '{t}'", file=sys.stderr)
        rows = [demand(sid, name) for sid, name in resolved]
        result = {"skills": rows}
        if not args.json:
            print(f"{'skill':<38}{'active':>8}{'7d':>7}{'24h':>6}{'24h/tot':>9}")
            for r in rows:
                ratio = f"{r['velocity_24h_ratio']:.2%}" if r["velocity_24h_ratio"] is not None else "-"
                print(f"{(r['skill'] or r['skill_id']):<38}{r['active_total']:>8}"
                      f"{r['posted_7d']:>7}{r['posted_24h']:>6}{ratio:>9}")

    elif args.command == "platform":
        result = platform_stats()
        if not args.json:
            for k, v in result.items():
                if k != "sources":
                    print(f"{k:<32} {v}")
            print("\nsources:")
            for k, v in result.get("sources", {}).items():
                print(f"  {k}: {v}")

    else:  # projects
        if not args.terms:
            ap.error("projects needs a skill id or name")
        t = args.terms[0]
        if t.isdigit():
            sid = int(t)
        else:
            hits, _ = find_skills([t])
            if not hits:
                print(f"no skill matched '{t}'", file=sys.stderr)
                return 1
            sid = hits[0]["id"]
        rows, src = projects(sid, args.limit, args.offset)
        result = {"sources": src, "skill_id": sid, "pages": len(src), "projects": rows}
        if not args.json:
            for r in rows:
                print(f"[{r['submitted']}] {r['title']}")
                print(f"  {r['budget_min']}-{r['budget_max']} {r['currency']} · "
                      f"{r['bid_count']} bids · {', '.join(r['skills'][:6])}")
                print(f"  {r['url']}")
            print(f"\n{len(rows)} projects over {len(src)} page(s) · sources:")
            for u in src:
                print(f"  {u}")

    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    if args.out:
        with open(args.out, "w") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)
        print(f"\nwrote {args.out}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
