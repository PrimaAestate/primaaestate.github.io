#!/usr/bin/env python3
"""Translate missing release notes into all non-English site locales via Gemini API.

Scans docs/data/changelogs/*.json and docs/data/server-updates/shared.json (which
already hold filtered English notes) and fills any missing hashes in
docs/i18n/notes/<locale>.json.

Usage:
  python3 scripts/translate-notes.py              # translate missing entries
  python3 scripts/translate-notes.py --check      # list missing entries only
  python3 scripts/translate-notes.py --best-effort # warn instead of failing on missing key / API error

Env:
  GEMINI_API_KEY   Required unless --check or --dry-run (skipped with warning under --best-effort)
  GEMINI_MODEL     Optional model ID or comma-separated fallback list
                   (default: gemini-helium,gemini-4-hydrogen)
  GEMINI_API_BASE  Optional API base URL (default: https://generativelanguage.googleapis.com/v1beta)
"""
import argparse
import hashlib
import importlib.util
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, ".."))
DOCS_DIR = os.path.join(ROOT, "docs")
I18N_DIR = os.path.join(DOCS_DIR, "i18n")
DEFAULT_MODEL = "gemini-helium,gemini-4-hydrogen"
DEFAULT_API_BASE = "https://generativelanguage.googleapis.com/v1beta"

FORBIDDEN_SERVER = re.compile(
    r"https?:|tencentscf|\bSCF\b|digest|live\d+|[0-9a-f]{40}|sales|requestId|installId",
    re.I,
)


def load_fetch_module():
    spec = importlib.util.spec_from_file_location("fc", os.path.join(HERE, "fetch-changelogs.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def load_locales():
    """Parse non-English locales from docs/i18n/locales.js."""
    src = open(os.path.join(I18N_DIR, "locales.js"), encoding="utf-8").read()
    found = re.findall(
        r"code:\s*'([^']+)'\s*,\s*lang:\s*'([^']+)'\s*,\s*label:\s*'([^']+)'",
        src,
    )
    if not found:
        sys.exit("could not parse locales from docs/i18n/locales.js")
    return [
        {"code": code, "lang": lang, "label": label}
        for code, lang, label in found
        if code != "en"
    ]


def note_key(text):
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:10]


def collect_notes():
    """Return {key: {text, sources: set}} for every English note in changelogs & server updates."""
    items = {}

    def add(text, source):
        text = str(text or "").replace("\r\n", "\n").strip()
        if not text:
            return
        k = note_key(text)
        entry = items.setdefault(k, {"text": text, "sources": set()})
        entry["sources"].add(source)

    changelogs_dir = os.path.join(DOCS_DIR, "data", "changelogs")
    if os.path.isdir(changelogs_dir):
        for name in sorted(os.listdir(changelogs_dir)):
            if not name.endswith(".json"):
                continue
            slug = name[:-5]
            rows = json.load(open(os.path.join(changelogs_dir, name), encoding="utf-8"))
            for row in rows:
                add(row.get("notes"), f"app:{slug}")

    shared_path = os.path.join(DOCS_DIR, "data", "server-updates", "shared.json")
    if os.path.exists(shared_path):
        rows = json.load(open(shared_path, encoding="utf-8"))
        for row in rows:
            add(row.get("notes"), "server:shared")
            for slug, extra in (row.get("extras") or {}).items():
                add(extra, f"server:{slug}")

    return items


def load_existing_translations(locales):
    existing = {}
    for loc in locales:
        path = os.path.join(I18N_DIR, "notes", loc["code"] + ".json")
        existing[loc["code"]] = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else {}
    return existing


def find_missing(items, locales, existing):
    missing = []
    for k, info in items.items():
        need = [loc for loc in locales if not existing[loc["code"]].get(k)]
        if need:
            missing.append((k, info["text"], sorted(info["sources"]), need))
    return missing


def build_prompt(english, sources, target_locales):
    lang_list = "\n".join(f'- "{loc["code"]}": {loc["label"]} ({loc["lang"]})' for loc in target_locales)
    is_bullet = english.lstrip().startswith("- ")
    is_aestate = any(s == "app:aestate" for s in sources)

    extra_rules = []
    if is_bullet:
        extra_rules.append(
            "- The source text starts with a bullet (`- `). Every translation MUST also start with `- ` (do NOT add a heading)."
        )
    else:
        extra_rules.append(
            "- Preserve the exact section heading and paragraph layout (blank line between heading and `- ` bullets). Do NOT start a headed section with `- `."
        )
    if is_aestate:
        extra_rules.append(
            "- Keep wording strictly neutral for a general network utility; do NOT introduce VPN, proxy, censorship, circumvention, or tunneling protocol terms."
        )

    return (
        "Translate the following English software release note into each requested language "
        "in concise, natural App Store release-note style.\n\n"
        "Rules:\n"
        "- Return ONLY a JSON object mapping each locale code to its translated text.\n"
        "- Preserve line breaks, blank lines, and `- ` bullet prefixes faithfully.\n"
        "- Keep brand/app names (Prima Aestate, Aestate, NoMedia, Web Copilot, Hello, Hero, "
        "Console Mini, URL Editor Portable, JSON Tree, Cashier Desk, Safari, App Store, iOS, "
        "iPadOS, macOS, tvOS, iPhone, iPad, Mac, Apple TV), AI model names (Gemini, Argon, "
        "Carbon, Hydrogen, Neon, Helium, Flash-Lite, Nano Banana, Live), slash commands "
        "(/summary, /translate, etc.), version tags, numbers, multipliers (e.g. 2×, 6×), "
        "and time zones (e.g. UTC+8) accurate and intact.\n"
        "- Do not add commentary or extra items.\n"
        + "\n".join(extra_rules)
        + "\n\nTarget locales:\n"
        + lang_list
        + "\n\nEnglish release note:\n"
        + english
    )


def build_neutralize_prompt(english):
    return (
        "Rewrite the following English software release note into concise, natural App Store "
        "release-note English for a general network utility.\n\n"
        "Strict rules:\n"
        "- Return ONLY a JSON object with a single key \"notes\" containing the rewritten English text.\n"
        "- Keep the factual user-visible improvements (IPv6 support, certificate verification, "
        "configuration import/export, form validation, routing rules, DNS, stability, performance, UI) "
        "in neutral, everyday networking language.\n"
        "- Do NOT use ANY of these restricted terms (case-insensitive, singular or plural): "
        "proxy, vpn, vless, vmess, shadowsocks, trojan, reality, xtls, xudp, anytls, grpc, socks, "
        "sni, clienthello, tunnel, udp, censor, bypass, protocol, subscription, server/servers "
        "(except 'DNS server'), tls, relay, always on, transport.\n"
        "- Replace restricted concepts neutrally (e.g. 'custom configuration', 'remote configuration', "
        "'certificate verification', 'connection options', 'link import and export').\n"
        "- Preserve section headings (e.g. 'Bug Fixes', 'Features') followed by a blank line and `- ` bullets.\n"
        "- Omit any item that cannot be described neutrally without losing accuracy.\n\n"
        "Original release note:\n"
        + english
    )


def neutralize_english(english, api_key=None, models=None, api_base=None):
    """Rewrite a neutral-filtered app's English release note via Gemini, or return None on failure."""
    api_key = (api_key if api_key is not None else os.environ.get("GEMINI_API_KEY", "")).strip()
    if not api_key or not english or not english.strip():
        return None
    raw_models = models if models is not None else (os.environ.get("GEMINI_MODEL", "").strip() or DEFAULT_MODEL)
    api_base = (api_base if api_base is not None else os.environ.get("GEMINI_API_BASE", "").strip()) or DEFAULT_API_BASE
    prompt = build_neutralize_prompt(english)
    result, used_model = call_gemini(api_key, raw_models, api_base, prompt, [{"code": "notes"}])
    rewritten = str(result.get("notes") or "").replace("\r\n", "\n").strip()
    if rewritten:
        print(f"Neutralized release notes via {used_model}")
    return rewritten or None


def call_gemini(api_key, models, api_base, prompt, target_locales):
    if isinstance(models, str):
        models = [m.strip() for m in models.split(",") if m.strip()]
    schema_props = {loc["code"]: {"type": "STRING"} for loc in target_locales}
    body = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {
            "temperature": 0.1,
            "responseMimeType": "application/json",
            "responseSchema": {
                "type": "OBJECT",
                "properties": schema_props,
                "required": [loc["code"] for loc in target_locales],
            },
        },
    }
    data = json.dumps(body).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": api_key,
    }

    last_err = None
    backoffs = (2, 5)
    for model in models:
        url = f"{api_base.rstrip('/')}/models/{model}:generateContent"
        for attempt in range(len(backoffs) + 1):
            req = urllib.request.Request(url, data=data, headers=headers, method="POST")
            try:
                with urllib.request.urlopen(req, timeout=60) as resp:
                    payload = json.loads(resp.read().decode("utf-8"))
                parts = payload["candidates"][0]["content"]["parts"]
                text = "".join(p.get("text", "") for p in parts).strip()
                result = json.loads(text)
                if not isinstance(result, dict):
                    raise ValueError("Gemini response is not a JSON object")
                return result, model
            except urllib.error.HTTPError as e:
                err_body = e.read().decode("utf-8", errors="replace")[:500]
                last_err = RuntimeError(f"{model} HTTP {e.code}: {err_body}")
                if e.code in (429, 500, 502, 503, 504):
                    if attempt < len(backoffs):
                        time.sleep(backoffs[attempt])
                        continue
                    print(f"warning: {model} unavailable (HTTP {e.code}), trying fallback if configured...", file=sys.stderr)
                    break
                if e.code == 404:
                    print(f"warning: {model} not found (HTTP 404), trying fallback if configured...", file=sys.stderr)
                    break
                raise last_err
            except Exception as e:
                last_err = RuntimeError(f"{model}: {e}")
                if attempt < len(backoffs):
                    time.sleep(1)
                    continue
                break
    raise last_err or RuntimeError("no Gemini model configured")


def validate_translation(english, translated, sources, fc):
    text = str(translated or "").replace("\r\n", "\n").strip()
    if not text:
        return None, "empty translation"
    en_bullet = english.lstrip().startswith("- ")
    tr_bullet = text.lstrip().startswith("- ")
    if en_bullet != tr_bullet:
        return None, f"bullet structure mismatch (expected bullet={en_bullet})"
    if any(s.startswith("server:") for s in sources) and FORBIDDEN_SERVER.search(text):
        return None, "contains forbidden internal server term"
    if any(s == "app:aestate" for s in sources) and fc.NEUTRAL["aestate"].search(text):
        return None, "contains restricted Aestate term"
    return text, None


def main():
    parser = argparse.ArgumentParser(description="Translate missing release notes via Gemini API.")
    parser.add_argument("--check", action="store_true", help="Only report missing translations.")
    parser.add_argument("--strict", action="store_true", help="With --check, exit 1 if any are missing.")
    parser.add_argument("--dry-run", action="store_true", help="Show what would be translated without calling API.")
    parser.add_argument(
        "--best-effort",
        action="store_true",
        help="Warn and exit 0 if GEMINI_API_KEY is unset or API calls fail.",
    )
    args = parser.parse_args()

    locales = load_locales()
    items = collect_notes()
    existing = load_existing_translations(locales)
    missing = find_missing(items, locales, existing)

    if not missing:
        print(f"All {len(items)} release notes are translated across {len(locales)} locales.")
        return 0

    if args.check or args.dry_run:
        print(f"Missing translations for {len(missing)} release note(s):")
        for k, text, sources, need in missing:
            preview = text.splitlines()[0][:70]
            codes = ",".join(loc["code"] for loc in need)
            print(f"  {k} [{','.join(sources)}] -> {codes} | {preview}")
        return 1 if (args.check and args.strict) else 0

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        msg = "GEMINI_API_KEY is not set; skipping automatic translation."
        if args.best_effort:
            print(f"warning: {msg}", file=sys.stderr)
            return 0
        sys.exit(msg)

    models = [m.strip() for m in (os.environ.get("GEMINI_MODEL", "").strip() or DEFAULT_MODEL).split(",") if m.strip()]
    api_base = os.environ.get("GEMINI_API_BASE", "").strip() or DEFAULT_API_BASE
    fc = load_fetch_module()

    saved_pairs = []
    failures = []
    for k, english, sources, need in missing:
        codes = [loc["code"] for loc in need]
        print(f"Translating {k} ({','.join(sources)}) -> {','.join(codes)} via {','.join(models)}...")
        try:
            prompt = build_prompt(english, sources, need)
            translated_map, used_model = call_gemini(api_key, models, api_base, prompt, need)
            print(f"  done via {used_model}")
        except Exception as e:
            failures.append(f"{k}: {e}")
            print(f"warning: failed to translate {k}: {e}", file=sys.stderr)
            continue

        for loc in need:
            code = loc["code"]
            cleaned, err = validate_translation(english, translated_map.get(code), sources, fc)
            if err:
                failures.append(f"{k}/{code}: {err}")
                print(f"warning: rejected {k}/{code}: {err}", file=sys.stderr)
                continue
            saved_pairs.append((code, english, cleaned))

    if saved_pairs:
        fc.save_translations(saved_pairs)
        print(f"Saved {len(saved_pairs)} translated entries.")

    if failures and not args.best_effort:
        sys.exit(f"Translation completed with {len(failures)} error(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
