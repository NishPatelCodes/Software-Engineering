#!/usr/bin/env python3
"""Regenerate notes/index.json from notes/*.md and notes/<subfolder>/*.md.

- Markdown files directly in notes/ are chapters (group "Chapters").
  Their "file" and "slug" are just the filename / filename stem, as before.
- Markdown files in a subfolder of notes/ are grouped items. The group name is
  the folder name prettified ("exam-prep" -> "Exam Prep"). Their "file" is the
  path relative to notes/ ("exam-prep/00-study-plan.md") and their "slug" is the
  route path ("exam-prep/00-study-plan").

The title is the first level-1 heading, or the filename stem when a file has no
H1. Chapters are listed first, then each subfolder in name order. The output is
deterministic so an unchanged note list does not produce a commit.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
NOTES = ROOT / "notes"
INDEX = NOTES / "index.json"
H1 = re.compile(r"^#\s+(.+?)\s*$")
CHAPTER_GROUP = "Chapters"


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


def group_name(folder: str) -> str:
    words = [word for word in re.split(r"[-_\s]+", folder) if word]
    return " ".join(word[:1].upper() + word[1:] for word in words) or folder


def by_name(path: Path) -> str:
    return path.name


def main() -> None:
    chapters = []
    for path in sorted(NOTES.glob("*.md"), key=by_name):
        chapters.append(
            {
                "file": path.name,
                "slug": path.stem,
                "title": title_for(path),
                "group": CHAPTER_GROUP,
            }
        )
    for folder in sorted((p for p in NOTES.iterdir() if p.is_dir()), key=by_name):
        for path in sorted(folder.glob("*.md"), key=by_name):
            chapters.append(
                {
                    "file": f"{folder.name}/{path.name}",
                    "slug": f"{folder.name}/{path.stem}",
                    "title": title_for(path),
                    "group": group_name(folder.name),
                }
            )
    text = json.dumps({"chapters": chapters}, indent=2, ensure_ascii=False) + "\n"
    with INDEX.open("w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)


if __name__ == "__main__":
    main()
