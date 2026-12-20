#!/usr/bin/env python3
"""Static sanity checker for the portfolio site.

Uses only the Python standard library so it runs cleanly anywhere.
Pass --check-urls to verify external GitHub/asset URLs over HTTP.
"""

from __future__ import annotations

import argparse
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load_text(rel_path: str) -> str:
    return (ROOT / rel_path).read_text(encoding="utf-8")


def extract_project_ids(js_text: str, array_name: str) -> list[str]:
    match = re.search(
        rf"const\s+{re.escape(array_name)}\s*=\s*\[(.*?)\n\];",
        js_text,
        flags=re.DOTALL,
    )
    if not match:
        return []
    return re.findall(r'^\s{4}id:\s*"([^"]+)"', match.group(1), flags=re.MULTILINE)


def check_url(url: str, timeout: int = 10) -> tuple[int | None, str]:
    req = urllib.request.Request(
        url,
        method="HEAD",
        headers={"User-Agent": "portfolio-site-check/1.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, "OK"
    except urllib.error.HTTPError as err:
        # Some hosts reject HEAD with 405/403; retry with GET once.
        if err.code in (403, 405):
            get_req = urllib.request.Request(
                url,
                method="GET",
                headers={"User-Agent": "portfolio-site-check/1.0"},
            )
            try:
                with urllib.request.urlopen(get_req, timeout=timeout) as resp:
                    return resp.status, "OK"
            except urllib.error.HTTPError as get_err:
                return get_err.code, str(get_err.reason)
            except Exception as get_exc:  # noqa: BLE001
                return None, str(get_exc)
        return err.code, str(err.reason)
    except Exception as exc:  # noqa: BLE001
        return None, str(exc)


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate portfolio site integrity.")
    parser.add_argument(
        "--check-urls",
        action="store_true",
        help="Verify external URLs (fails on 404/broken GitHub URLs; warns on bot-blocked hosts).",
    )
    args = parser.parse_args()

    errors: list[str] = []
    warnings: list[str] = []

    html = load_text("index.html")
    js = load_text("script.js")
    css = load_text("styles.css")
    readme = load_text("README.md")

    # 1. Local asset references
    asset_refs = set(re.findall(r'(?:src|href)=["\'](assets/[^"\']+)["\']', html))
    asset_refs |= set(re.findall(r'"(assets/[^"]+)"', js))
    for ref in sorted(asset_refs):
        if not (ROOT / ref).exists():
            errors.append(f"Missing local asset: {ref}")

    # 2. HTML metadata & SEO sanity
    if not re.search(r'<html\s+lang="[^"]+"', html):
        errors.append('Missing lang attribute on <html>.')
    for label, pattern in [
        ("<title>", r"<title>.+?</title>"),
        ("meta description", r'<meta\s+name="description"\s+content="[^"]+"'),
        ("og:title", r'<meta\s+property="og:title"\s+content="[^"]+"'),
        ("og:description", r'<meta\s+property="og:description"\s+content="[^"]+"'),
        ("og:image", r'<meta\s+property="og:image"\s+content="[^"]+"'),
        ("twitter:card", r'<meta\s+name="twitter:card"\s+content="[^"]+"'),
        ("favicon", r'<link\s+rel="icon"'),
    ]:
        if not re.search(pattern, html, flags=re.IGNORECASE | re.DOTALL):
            errors.append(f"Missing required HTML tag: {label}")

    # 3. HTML IDs, anchors, and JS getElementById targets
    ids = re.findall(r'id=["\']([^"\']+)["\']', html)
    id_set = set(ids)
    dups = sorted({x for x in ids if ids.count(x) > 1})
    if dups:
        errors.append(f"Duplicate HTML IDs: {', '.join(dups)}")

    anchors = sorted(set(re.findall(r'href=["\']#([^"\']+)["\']', html)))
    for anchor in anchors:
        if anchor not in id_set:
            errors.append(f"Broken in-page anchor: #{anchor}")

    js_ids = sorted(set(re.findall(r'getElementById\("([^"]+)"\)', js)))
    for target in js_ids:
        if target not in id_set:
            errors.append(f"JS references missing DOM ID: {target}")

    # 4. CSS sanity
    if css.count("{") != css.count("}"):
        errors.append(f"Unbalanced CSS braces: {{={css.count('{')} }}={css.count('}')}")

    defined_vars = set(re.findall(r"(--[a-z0-9-]+):", css))
    used_vars = set(re.findall(r"var\((--[a-z0-9-]+)", css + "\n" + html))
    # --delay is set inline on elements via style="--delay: ...".
    undefined_vars = sorted(used_vars - defined_vars - {"--delay"})
    if undefined_vars:
        errors.append(f"Undefined CSS variables: {', '.join(undefined_vars)}")

    unused_vars = sorted(defined_vars - used_vars)
    if unused_vars:
        warnings.append(f"Unused CSS variables: {', '.join(unused_vars)}")

    # 5. Project counts match footer & README
    work_ids = extract_project_ids(js, "WORK_PROJECTS")
    personal_ids = extract_project_ids(js, "PERSONAL_PROJECTS")
    if not work_ids:
        errors.append("Could not find any projects in WORK_PROJECTS.")
    if not personal_ids:
        errors.append("Could not find any projects in PERSONAL_PROJECTS.")

    for doc_name, doc_text in [("index.html", html), ("README.md", readme)]:
        if work_ids and f"Case Studies ({len(work_ids)})" not in doc_text:
            warnings.append(
                f"{doc_name} does not contain 'Case Studies ({len(work_ids)})'."
            )
        if personal_ids and f"Personal Projects ({len(personal_ids)})" not in doc_text:
            warnings.append(
                f"{doc_name} does not contain 'Personal Projects ({len(personal_ids)})'."
            )

    # 6. Flag known personal-info / risky leftovers
    risk_checks = [
        ("phone number in HTML", html, r"tel:\+?\d{7,}"),
        ("universal cover letter link", html, r"Universal_Cover_Letter"),
        ("old Azure AI Foundry name", html + js, r"Azure AI Foundry"),
        ("named client risk", html + js, r"like Kajaria"),
    ]
    for label, text, pattern in risk_checks:
        if re.search(pattern, text, flags=re.IGNORECASE):
            errors.append(f"Disallowed pattern found ({label}).")

    # 7. Optional external URL check
    if args.check_urls:
        ext_urls = set(
            re.findall(r'(?:href|content)=["\'](https://[^"\']+)["\']', html)
        )
        ext_urls |= set(re.findall(r'url:\s*"(https://[^"]+)"', js))
        # Skip Google Fonts preconnect roots; they aren't pages.
        skip_exact = {"https://fonts.googleapis.com", "https://fonts.gstatic.com"}
        for url in sorted(ext_urls - skip_exact):
            status, reason = check_url(url)
            if "linkedin.com" in url and status in (403, 999, None):
                warnings.append(
                    f"LinkedIn blocked automated check (expected): {url} -> {status or reason}"
                )
            elif status is None or status >= 400:
                errors.append(f"Broken external URL ({status or 'ERR'} {reason}): {url}")
            else:
                print(f"  [URL OK {status}] {url}")

    # Summary
    print(
        f"Checked {len(asset_refs)} assets, {len(anchors)} anchors, "
        f"{len(work_ids)} work projects, {len(personal_ids)} personal projects."
    )
    for w in warnings:
        print(f"WARNING: {w}")
    for e in errors:
        print(f"ERROR: {e}")

    if errors:
        print(f"\nFAILED with {len(errors)} error(s).")
        return 1
    print("\nPASSED: All checks succeeded.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
