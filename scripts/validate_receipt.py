#!/usr/bin/env python3
"""Validate HelperCove receipt JSON files against manifests/audit_log_schema.json.

Usage: python -I scripts/validate_receipt.py reports/<slug>.json [more.json ...]
Exit code 0 = all valid, 1 = at least one error. Stdlib only (no network, no install).
Checks the subset of JSON Schema draft 2020-12 that the receipt schema uses:
type, required, properties, items, enum, const, anyOf, allOf (with if/then), pattern, minLength,
format date (a real calendar date), $ref ($defs).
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


def main(argv):
    """Validate every file given; print OK or the error lines; return the exit code."""
    if not argv:
        print("usage: python -I scripts/validate_receipt.py reports/<slug>.json [...]")
        return 1
    with open(SCHEMA, "r", encoding="utf-8") as fh:
        schema = json.load(fh)
    bad = 0
    for path in argv:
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
