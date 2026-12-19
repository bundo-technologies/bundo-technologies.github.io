#!/usr/bin/env python3
"""Validate the bones-pkg registry index published by the website."""

from __future__ import annotations

import re
import sys
import tomllib
from pathlib import Path
from urllib.parse import urlparse

SEMVER = re.compile(r"^\d+\.\d+\.\d+$")
SHA256 = re.compile(r"^[0-9a-f]{64}$")
PLATFORM = re.compile(r"^[a-z0-9_]+-[a-z0-9_]+$")
DEP = re.compile(r"^[A-Za-z0-9_.-]+(@[^@\s]+)?$")


def fail(message: str) -> None:
    print(f"registry error: {message}", file=sys.stderr)
    raise SystemExit(1)


def check_url(value: object, where: str) -> None:
    if not isinstance(value, str) or not value:
        fail(f"{where}: url must be a non-empty string")
    parsed = urlparse(value)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        fail(f"{where}: url must be http(s): {value}")


def check_sha256(value: object, where: str) -> None:
    if not isinstance(value, str) or not SHA256.match(value):
        fail(f"{where}: sha256 must be 64 lowercase hex characters")
    if value == "0" * 64:
        fail(f"{where}: sha256 must not be a placeholder")


def check_artifact(artifact: object, where: str, default_bins: list[object]) -> None:
    if not isinstance(artifact, dict):
        fail(f"{where}: artifact must be a table")
    check_url(artifact.get("url"), f"{where}.url")
    check_sha256(artifact.get("sha256"), f"{where}.sha256")
    strip = artifact.get("strip", 0)
    if not isinstance(strip, int) or isinstance(strip, bool) or strip < 0:
        fail(f"{where}.strip: strip must be a non-negative integer")
    bins = artifact.get("bins", default_bins)
    if not isinstance(bins, list) or not all(isinstance(b, str) for b in bins):
        fail(f"{where}.bins: bins must be an array of strings")


def main() -> None:
    if len(sys.argv) != 2:
        print(f"usage: {sys.argv[0]} <path/to/index.toml>", file=sys.stderr)
        raise SystemExit(2)

    path = Path(sys.argv[1])
    try:
        data = tomllib.loads(path.read_text(encoding="utf-8"))
    except (OSError, tomllib.TOMLDecodeError) as exc:
        fail(f"{path}: {exc}")

    packages = data.get("packages")
    if not isinstance(packages, dict) or not packages:
        fail("top-level [packages] table is missing or empty")

    versions_by_package: dict[str, set[str]] = {}
    for name, package in packages.items():
        if not isinstance(package, dict):
            fail(f"package {name!r} must be a table")
        description = package.get("description")
        if description is not None and not isinstance(description, str):
            fail(f"package {name!r}: description must be a string")

        versions = package.get("versions")
        if not isinstance(versions, dict) or not versions:
            fail(f"package {name!r} has no versions")
        versions_by_package[name] = set()

        for version, entry in versions.items():
            where = f"{name} {version}"
            if not SEMVER.match(version):
                fail(f"{where}: version must be MAJOR.MINOR.PATCH")
            versions_by_package[name].add(version)
            if not isinstance(entry, dict):
                fail(f"{where}: version entry must be a table")

            deps = entry.get("deps", [])
            if not isinstance(deps, list) or not all(isinstance(d, str) for d in deps):
                fail(f"{where}.deps: deps must be an array of strings")
            for dep in deps:
                if not DEP.match(dep):
                    fail(f"{where}.deps: invalid dependency {dep!r}")
                dep_name = dep.split("@", 1)[0]
                if dep_name not in packages:
                    fail(f"{where}.deps: unknown package {dep_name!r}")

            bins = entry.get("bins", [])
            if not isinstance(bins, list) or not all(isinstance(b, str) for b in bins):
                fail(f"{where}.bins: bins must be an array of strings")

            has_git = "git" in entry
            has_url = "url" in entry or "sha256" in entry
            has_platforms = "platforms" in entry
            if has_git and (has_url or has_platforms):
                fail(f"{where}: use either git, url/sha256 or platforms, not a mix")
            if has_git:
                check_url(entry.get("git"), f"{where}.git")
                rev = entry.get("rev")
                if rev is not None and (not isinstance(rev, str) or not rev):
                    fail(f"{where}.rev: rev must be a non-empty string")
            if has_url:
                check_url(entry.get("url"), f"{where}.url")
                check_sha256(entry.get("sha256"), f"{where}.sha256")
                strip = entry.get("strip", 0)
                if not isinstance(strip, int) or isinstance(strip, bool) or strip < 0:
                    fail(f"{where}.strip: strip must be a non-negative integer")
            if has_platforms:
                platforms = entry["platforms"]
                if not isinstance(platforms, dict) or not platforms:
                    fail(f"{where}.platforms: platforms must be a non-empty table")
                for platform, artifact in platforms.items():
                    if not PLATFORM.match(platform):
                        fail(f"{where}: invalid platform key {platform!r} (expected os-arch)")
                    check_artifact(artifact, f"{where}.platforms.{platform}", bins)
            if not (has_git or has_url or has_platforms):
                fail(f"{where}: must define git, url/sha256 or platforms")

    print(f"registry OK: {len(packages)} packages, {sum(len(v) for v in versions_by_package.values())} versions")


if __name__ == "__main__":
    main()
