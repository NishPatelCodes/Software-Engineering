#!/usr/bin/env python3
"""Regenerate notes/index.json from notes/*.md.

The sidebar title is the first level-1 heading, or the filename stem when a
file has no H1. The output is deterministic so an unchanged chapter list does
not produce a commit.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
NOTES = ROOT / "notes"
INDEX = NOTES / "index.json"
H1 = re.compile(r"^#\s+(.+?)\s*$")


def title_for(path: Path) -> str:
    in_fence = False
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        match = H1.match(line)
        if match:
            return match.group(1).strip()
    return path.stem


def main() -> None:
    chapters = []
    for path in sorted(NOTES.glob("*.md"), key=lambda item: item.name):
        chapters.append(
            {
                "file": path.name,
                "slug": path.stem,
                "title": title_for(path),
            }
        )
    text = json.dumps({"chapters": chapters}, indent=2, ensure_ascii=False) + "\n"
    INDEX.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()
