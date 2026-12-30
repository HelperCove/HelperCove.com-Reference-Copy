#!/usr/bin/env python3
"""Validate HelperCove receipt JSON files against manifests/audit_log_schema.json.

Usage: python -I scripts/validate_receipt.py [--release] reports/<slug>.json [more.json ...]
Exit code 0 = all valid, 1 = at least one error. Stdlib only (no network, no install).
Checks the subset of JSON Schema draft 2020-12 that the receipt schema uses:
type, required, properties, items, enum, const, anyOf, allOf (with if/then), pattern, minLength,
minimum, format date (a real calendar date), $ref ($defs).

Two layers (T20, HC-007):
  1. SHAPE  (validate): is the receipt well formed? A Step 5 QA draft with final_signoff PENDING is valid.
  2. RELEASE (release_problems / --release): may the receipt make a tool PASSING? Needs passing tests,
     the exact build hash, profile and models, closed findings, resolved reopened items, real evidence files
     and no placeholders. build_and_stamp.receipt_signed() runs both layers.
"""
import datetime
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEMA = os.path.join(ROOT, "manifests", "audit_log_schema.json")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def valid_date(text):
    """True when text is a real calendar date written YYYY-MM-DD (rejects 2026-02-31, 2026-13-01)."""
    if not DATE_RE.match(text):
        return False
    try:
        datetime.date.fromisoformat(text)
    except ValueError:
        return False
    return True


def resolve(ref, schema):
    """Return the node named by a local $ref such as #/$defs/sig."""
    node = schema
    for part in ref.lstrip("#/").split("/"):
        node = node[part]
    return node


def check(node, value, schema, path, errors):
    """Append one message per schema mismatch of value against node."""
    if "$ref" in node:
        node = resolve(node["$ref"], schema)
    for sub in node.get("allOf", []):
        if "if" in sub:
            if not sub_errors(sub["if"], value, schema) and "then" in sub:
                check(sub["then"], value, schema, path, errors)
        else:
            check(sub, value, schema, path, errors)
    if "anyOf" in node:
        if not any(not sub_errors(node_sub, value, schema) for node_sub in node["anyOf"]):
            errors.append(f"{path}: value {value!r} does not match any allowed form")
        return
    if "const" in node and value != node["const"]:
        errors.append(f"{path}: must be {node['const']!r}, got {value!r}")
        return
    if "enum" in node and value not in node["enum"]:
        errors.append(f"{path}: {value!r} is not one of {node['enum']}")
        return
    typ = node.get("type")
    if typ == "object":
        if not isinstance(value, dict):
            errors.append(f"{path}: must be an object")
            return
        for key in node.get("required", []):
            if key not in value:
                errors.append(f"{path}: missing required key {key!r}")
        props = node.get("properties", {})
        for key, sub in value.items():
            if key in props:
                check(props[key], sub, schema, f"{path}.{key}", errors)
        return
    if typ == "array":
        if not isinstance(value, list):
            errors.append(f"{path}: must be an array")
            return
        items = node.get("items")
        if items:
            for i, item in enumerate(value):
                check(items, item, schema, f"{path}[{i}]", errors)
        return
    if typ == "string":
        if not isinstance(value, str):
            errors.append(f"{path}: must be a string")
            return
    elif typ == "integer":
        if not isinstance(value, int) or isinstance(value, bool):
            errors.append(f"{path}: must be an integer")
            return
    if "minimum" in node and isinstance(value, int) and not isinstance(value, bool) and value < node["minimum"]:
        errors.append(f"{path}: {value} is below the minimum {node['minimum']}")
    if "minLength" in node and isinstance(value, str) and len(value.strip()) < node["minLength"]:
        errors.append(f"{path}: must not be empty")
    if "pattern" in node and isinstance(value, str) and not re.search(node["pattern"], value):
        errors.append(f"{path}: {value!r} does not match {node['pattern']}")
    if node.get("format") == "date" and isinstance(value, str) and not valid_date(value):
        errors.append(f"{path}: {value!r} is not a real YYYY-MM-DD date")


def sub_errors(node, value, schema):
    """Return the error list for one branch of an anyOf."""
    errs = []
    check(node, value, schema, "", errs)
    return errs


def validate(path, schema):
    """Return the list of error messages for one receipt file."""
    try:
        with open(path, "r", encoding="utf-8") as fh:
            data = json.load(fh)
    except (OSError, ValueError) as exc:
        return [f"{path}: cannot read JSON ({exc})"]
    errors = []
    check(schema, data, schema, os.path.basename(path), errors)
    return errors


# ---------------------------------------------------------------- release semantics (T20)
PLACEHOLDER_WORD = re.compile(r"\b(TBD|TODO|FIXME|XXX|PENDING_STAMP|PLACEHOLDER)\b")  # upper case only: finding text may say "placeholder" about a product
PLACEHOLDER_VALUE = re.compile(r"^\s*(tbd|todo|pending|placeholder|none|n/?a|-+|\?+|x+)\s*$", re.I)
GOOD_STEP = ("OK", "CLEAN")
SIGNERS = ("builder_annotator", "lead", "security", "qa", "pr_reviewer", "final")


def first_word(text):
    """First word of a step mark, e.g. 'FAIL' for 'FAIL 3 (note)'."""
    parts = str(text).split()
    return parts[0] if parts else ""


def latest_findings(fix_log):
    """Return {canonical finding id: latest status}. The log is append-only: rows are read in file order,
    a row id like 'S2-2 / Q5-1' names several ids, and the last row that mentions an id decides its status."""
    latest = {}
    for row in fix_log:
        for fid in re.split(r"\s*/\s*", str(row.get("finding_id", ""))):
            if fid:
                latest[fid.strip()] = row.get("status")
    return latest


def evidence_problem(ref, root):
    """None when ref is a repo-relative path to a non-empty file inside root, else a short reason."""
    if not isinstance(ref, str) or not ref.strip():
        return "empty path"
    if os.path.isabs(ref) or re.match(r"^[A-Za-z]:", ref) or ".." in ref.replace("\\", "/").split("/"):
        return "path must be relative and stay inside the repo"
    full = os.path.join(root, ref)
    if not os.path.isfile(full):
        return "file does not exist"
    if os.path.getsize(full) == 0:
        return "file is empty"
    return None


def release_problems(rec, slug, digest, profile, models, root=ROOT, allow_na_big5=False):
    """Return the reasons a SHAPE-valid receipt may not make a tool PASSING; [] means releasable.
    slug/digest/profile/models come from the build (never from the receipt itself)."""
    why = []
    if not isinstance(rec, dict):
        return ["receipt is not an object"]
    if rec.get("slug") != slug:
        why.append(f"slug {rec.get('slug')!r} is not {slug!r}")
    if not digest or rec.get("sha256_dist") != digest:
        why.append("sha256_dist does not match the current build (stale receipt)")
    elif len(set(digest)) == 1:
        why.append("sha256_dist is a placeholder")
    if profile is None or models is None:
        why.append("build profile/models not supplied")
    else:
        if rec.get("csp_profile") != profile:
            why.append(f"csp_profile {rec.get('csp_profile')!r} differs from build profile {profile!r}")
        if sorted(rec.get("models_used") or []) != sorted(models):
            why.append(f"models_used {rec.get('models_used')!r} differs from build models {sorted(models)!r}")
    # tests
    big5 = rec.get("big_5_tests")
    if big5 != "PASS" and not (allow_na_big5 and big5 == "n/a"):
        why.append(f"big_5_tests is {big5!r}, not PASS")
    fb = rec.get("fallback_tests")
    needs_fb = profile == "P1" or bool(models)
    if needs_fb and fb != "PASS":
        why.append(f"fallback_tests is {fb!r}, not PASS (model tool needs its fallback tested)")
    elif fb not in ("PASS", "n/a"):
        why.append(f"fallback_tests is {fb!r}, not PASS or n/a")
    # findings
    f = rec.get("findings") if isinstance(rec.get("findings"), dict) else {}
    counts = {}
    for key in ("total", "fixed", "accepted", "fix_rounds", "withdrawn", "reopened"):
        if key in f:
            v = f[key]
            if not isinstance(v, int) or isinstance(v, bool) or v < 0:
                why.append(f"findings.{key} must be a nonnegative integer, got {v!r}")
            else:
                counts[key] = v
    if all(k in counts for k in ("total", "fixed", "accepted")):
        closed = counts["fixed"] + counts["accepted"] + counts.get("withdrawn", 0)
        if closed != counts["total"]:
            why.append(f"findings do not reconcile: fixed {counts['fixed']} + accepted {counts['accepted']}"
                       f" + withdrawn {counts.get('withdrawn', 0)} = {closed}, total {counts['total']}")
    if counts.get("reopened", 0):
        why.append(f"findings.reopened is {counts['reopened']}")
    log = rec.get("fix_log") if isinstance(rec.get("fix_log"), list) else []
    latest = latest_findings(r for r in log if isinstance(r, dict))
    open_ids = sorted(k for k, v in latest.items() if v == "Reopened")
    if open_ids:
        why.append("unresolved Reopened finding(s): " + ", ".join(open_ids))
    if counts.get("total", 0) > 0 and not latest:
        why.append("findings exist but fix_log is empty")
    # steps
    st = rec.get("steps") if isinstance(rec.get("steps"), dict) else {}
    for key in ("1_build", "4_gate", "10_close"):
        if first_word(st.get(key)) not in GOOD_STEP:
            why.append(f"steps.{key} is {st.get(key)!r}, not OK or CLEAN")
    for key in ("2_security", "3_lead_fix", "5_qa", "6_fix", "7_recheck", "8_pr"):
        w = first_word(st.get(key))
        if w in ("pending", ""):
            why.append(f"steps.{key} is {st.get(key)!r} (pending)")
    if first_word(st.get("9_final")) != "PASS":
        why.append(f"steps.9_final is {st.get('9_final')!r}, not PASS")
    if rec.get("final_signoff") != "PASS":
        why.append(f"final_signoff is {rec.get('final_signoff')!r}, not PASS")
    # a FAIL mark needs resolution evidence: fixed/accepted findings in the log and a passing later step
    recheck_ok = first_word(st.get("7_recheck")) in GOOD_STEP
    fix_ok = first_word(st.get("6_fix")) in GOOD_STEP
    for key, resolved in (("2_security", first_word(st.get("3_lead_fix")) in GOOD_STEP or (fix_ok and recheck_ok)),
                          ("3_lead_fix", fix_ok and recheck_ok), ("5_qa", fix_ok and recheck_ok),
                          ("6_fix", recheck_ok), ("7_recheck", False)):
        if first_word(st.get(key)) == "FAIL":
            if not resolved:
                why.append(f"steps.{key} is {st.get(key)!r} with no passing fix and recheck step after it")
            elif not latest:
                why.append(f"steps.{key} is a FAIL but fix_log has no resolution rows")
    # signers and evidence
    sg = rec.get("signers") if isinstance(rec.get("signers"), dict) else {}
    for name in SIGNERS:
        s = sg.get(name)
        if not isinstance(s, dict):
            why.append(f"signers.{name} missing")
            continue
        for fld in ("model", "report"):
            if PLACEHOLDER_VALUE.match(str(s.get(fld, ""))):
                why.append(f"signers.{name}.{fld} is a placeholder ({s.get(fld)!r})")
        bad = evidence_problem(s.get("report"), root)
        if bad:
            why.append(f"signers.{name}.report {s.get('report')!r}: {bad}")
    fin = sg.get("final") if isinstance(sg.get("final"), dict) else {}
    if first_word(fin.get("verdict")) != "PASS":
        why.append(f"signers.final.verdict is {fin.get('verdict')!r}, not PASS")
    qa = sg.get("qa") if isinstance(sg.get("qa"), dict) else {}
    if qa.get("verdict") is not None and first_word(qa["verdict"]) != "CLEAN":
        why.append(f"signers.qa.verdict is {qa['verdict']!r}, not CLEAN")
    # re-sign-off rows (T05): the newest row must describe this exact build and cite a real report
    rs = rec.get("resignoffs")
    if isinstance(rs, list) and rs:
        last = rs[-1] if isinstance(rs[-1], dict) else {}
        if last.get("sha256_dist") != rec.get("sha256_dist"):
            why.append("resignoffs: newest row sha256_dist differs from the receipt sha256_dist")
        bad = evidence_problem(last.get("report"), root)
        if bad:
            why.append(f"resignoffs: newest row report {last.get('report')!r}: {bad}")
    # placeholders anywhere in the receipt text
    for key in ("name", "version", "batch"):
        if PLACEHOLDER_VALUE.match(str(rec.get(key, ""))) or PLACEHOLDER_WORD.search(str(rec.get(key, ""))):
            why.append(f"{key} is a placeholder ({rec.get(key)!r})")
    hit = PLACEHOLDER_WORD.search(json.dumps(rec))
    if hit:
        why.append(f"receipt text contains the placeholder {hit.group(0)!r}")
    return why


def release_check(path, schema, slug, digest, profile, models, root=ROOT, allow_na_big5=False):
    """Shape errors first; if the shape is valid, the release problems. Returns one list of messages."""
    errors = validate(path, schema)
    if errors:
        return errors
    with open(path, "r", encoding="utf-8") as fh:
        rec = json.load(fh)
    return release_problems(rec, slug, digest, profile, models, root, allow_na_big5)


def main(argv):
    """Validate every file given; print OK or the error lines; return the exit code."""
    release = "--release" in argv
    argv = [a for a in argv if a != "--release"]
    if not argv:
        print("usage: python -I scripts/validate_receipt.py [--release] reports/<slug>.json [...]")
        return 1
    with open(SCHEMA, "r", encoding="utf-8") as fh:
        schema = json.load(fh)
    tools = {}
    if release:  # compare against the current manifest: hash, profile and models of the built tool
        with open(os.path.join(ROOT, "manifests", "tools.json"), "r", encoding="utf-8") as fh:
            tools = {t["slug"]: t for t in json.load(fh)["tools"]}
    bad = 0
    for path in argv:
        if release:
            slug = os.path.splitext(os.path.basename(path))[0]
            t = tools.get(slug)
            if t is None:  # site page (about, privacy, ...): not a tool, no build hash in the manifest
                errors = validate(path, schema)
            else:
                errors = release_check(path, schema, slug, t.get("sha256_dist"), t.get("csp_profile"), t.get("models", []))
        else:
            errors = validate(path, schema)
        if errors:
            bad += 1
            print(f"[FAIL] {path}")
            for line in errors:
                print(f"  - {line}")
        else:
            print(f"[OK] {path}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
