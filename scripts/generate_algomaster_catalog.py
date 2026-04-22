#!/usr/bin/env python3
from __future__ import annotations

import csv
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path


DEFAULT_INPUT = Path("/Users/japarmar/Downloads/algomaster_problem_links_complete.csv")
DEFAULT_OUTPUT = Path("/Users/japarmar/dsaanimator/public/catalog/v1")


SECTION_TO_CATEGORY = {
    "Arrays": "arrays-strings",
    "Strings": "arrays-strings",
    "Prefix Sum": "arrays-strings",
    "Matrix": "arrays-strings",
    "Kadane's Algorithm": "arrays-strings",
    "Sorting": "sorting",
    "Hash Tables": "hashing",
    "Two Pointers": "two-pointers-window",
    "Sliding Window": "two-pointers-window",
    "Binary Search": "binary-search",
    "Linked List": "linked-list",
    "Stacks": "stack-queue",
    "Queues": "stack-queue",
    "Binary Tree": "trees-bst",
    "BST / Ordered Set": "trees-bst",
    "Heaps": "heap-priority",
    "Graphs": "graphs",
    "Recursion & Backtracking": "backtracking",
    "Intervals": "intervals-greedy",
    "Greedy": "intervals-greedy",
    "Dynamic Programming": "dynamic-programming",
    "Tries": "advanced-structures",
    "Bit Manipulation": "advanced-structures",
    "Maths / Geometry": "advanced-structures",
    "Data Structure Design": "advanced-structures",
    "Advanced Topics": "advanced-structures",
    "Divide and Conquer": "advanced-structures",
}

SECTION_TO_VISUALIZER = {
    "Arrays": "array-window",
    "Strings": "array-window",
    "Prefix Sum": "array-window",
    "Matrix": "grid-dp",
    "Kadane's Algorithm": "array-window",
    "Sorting": "array-bars",
    "Hash Tables": "array-window",
    "Two Pointers": "array-window",
    "Sliding Window": "array-window",
    "Binary Search": "array-window",
    "Linked List": "linked-list",
    "Stacks": "stack",
    "Queues": "stack",
    "Binary Tree": "tree",
    "BST / Ordered Set": "tree",
    "Heaps": "heap",
    "Graphs": "graph",
    "Recursion & Backtracking": "backtracking-tree",
    "Intervals": "interval-line",
    "Greedy": "interval-line",
    "Dynamic Programming": "grid-dp",
    "Tries": "tree",
    "Bit Manipulation": "array-window",
    "Maths / Geometry": "array-window",
    "Data Structure Design": "linked-list",
    "Advanced Topics": "graph",
    "Divide and Conquer": "array-window",
}

DIFFICULTY_TO_LEVEL = {
    "Easy": "level-1-easy-core",
    "Medium": "level-2-medium-patterns",
    "Hard": "level-4-google-hard",
}

DIFFICULTY_TO_VALUE = {
    "Easy": 6,
    "Medium": 8,
    "Hard": 9,
}

DP_2D_SLUGS = {
    "ones-and-zeroes",
    "profitable-schemes",
    "target-sum",
    "partition-equal-subset-sum",
    "last-stone-weight-ii",
    "number-of-ways-to-paint-n-x-3-grid",
}

ARRAY_TITLE_HINTS = {
    "best-time-to-buy-and-sell-stock": "array-profit-tracking",
    "best-time-to-buy-and-sell-stock-ii": "array-profit-tracking",
    "majority-element": "counting-candidate",
    "majority-element-ii": "counting-candidate",
    "product-of-array-except-self": "prefix-suffix",
}


def slugify(text: str) -> str:
    value = text.strip().lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    value = re.sub(r"-+", "-", value).strip("-")
    return value


def choose_pattern_id(row: dict[str, str], slug: str) -> str:
    section = row.get("Section", "").strip()
    pattern_group = row.get("Pattern Group", "").strip()
    if pattern_group:
        return slugify(pattern_group)
    if section == "Arrays":
        return ARRAY_TITLE_HINTS.get(slug, "array-scan")
    if section == "Two Pointers":
        return "two-pointers"
    if section == "Sliding Window":
        return "sliding-window"
    if section == "Prefix Sum":
        return "prefix-sum"
    if section == "Dynamic Programming":
        return "dp-2d" if slug in DP_2D_SLUGS else "dp-1d"
    return slugify(section)


def choose_prerequisites(category_id: str) -> list[str]:
    if category_id == "two-pointers-window":
        return ["arrays-strings"]
    if category_id == "dynamic-programming":
        return ["arrays-strings", "two-pointers-window"]
    return []


def choose_tags(row: dict[str, str], slug: str, pattern_id: str) -> list[str]:
    section = slugify(row.get("Section", ""))
    pattern_group = slugify(row.get("Pattern Group", ""))
    base_tags = [pattern_id, section, pattern_group]
    base_tags.extend(part for part in slug.split("-") if len(part) > 2)
    seen: list[str] = []
    for tag in base_tags:
        if tag not in seen:
            seen.append(tag)
    return seen[:8]


def title_case_difficulty(value: str) -> str:
    return value.strip().title()


def build_problem(row: dict[str, str]) -> dict[str, object]:
    title = row["Problem Statement"].strip()
    slug = row["Problem Slug"].strip() or row["Learn Problem URL"].rstrip("/").split("/")[-1] or slugify(title)
    difficulty = title_case_difficulty(row["Difficulty"])
    section = row["Section"].strip()
    pattern_group = row["Pattern Group"].strip()
    pattern_label = row.get("Pattern", pattern_group or section).strip() or pattern_group or section
    category_id = SECTION_TO_CATEGORY.get(section, "advanced-structures")
    pattern_id = choose_pattern_id(row, slug)
    practical_use = row["Use in Projects"].strip()
    summary = practical_use or f"Pattern practice for {pattern_label.lower()} interview scenarios."

    return {
        "id": slug,
        "title": title,
        "slug": slug,
        "categoryId": category_id,
        "primaryPattern": pattern_id,
        "difficulty": difficulty.lower(),
        "level": DIFFICULTY_TO_LEVEL[difficulty],
        "interviewValue": DIFFICULTY_TO_VALUE[difficulty],
        "prerequisites": choose_prerequisites(category_id),
        "visualizerType": SECTION_TO_VISUALIZER.get(section, "array-window"),
        "tags": choose_tags(row, slug, pattern_id),
        "summary": summary,
        "problemStatement": (
            f'Solve "{title}" using an efficient '
            f'{pattern_group.lower() if pattern_group else section.lower()} strategy.'
        ),
        "problemStatementMarkdown": (
            f'Solve "{title}" using an efficient '
            f'{pattern_group.lower() if pattern_group else section.lower()} strategy.'
        ),
        "inputSpec": "Input follows the original platform definition. Start with the default visualizer sample.",
        "outputSpec": "Return the expected output for the provided input.",
        "constraints": [
            "Match the expected asymptotic complexity for this pattern and difficulty.",
        ],
        "examples": [
            {
                "id": f"{slug}-example-1",
                "title": "Default run",
                "inputText": "Use the default visualizer sample for this problem.",
                "outputText": "Match the expected output for that sample input.",
                "explanation": "Run the sample once to validate your understanding before coding.",
                "visualizerInput": "",
            }
        ],
        "notes": [],
        "pythonStarter": (
            f"def solve(*args, **kwargs):\\n"
            f"    # TODO: add curated Python starter for {title}\\n"
            f"    raise NotImplementedError\\n"
        ),
        "pythonSolution": "# Reference implementation is intentionally omitted for imported records.\\n",
        "complexity": {"time": "Varies by approach", "space": "Varies by approach"},
        "whyItMatters": summary,
        "contentStatus": "catalog",
        "sourceUrl": row["Learn Problem URL"].strip(),
        "sourcePageUrl": row["Source"].strip(),
        "practicalUse": practical_use,
        "importSource": "algomaster-complete-csv",
        "sourceSection": section,
        "sourceSectionUrl": row["Section URL"].strip(),
        "sourcePatternGroup": pattern_group,
        "sourcePatternGroupUrl": row["Pattern URL"].strip(),
    }


def to_ts(obj: object) -> str:
    return json.dumps(obj, ensure_ascii=True, indent=2)


def summarize_problems(
    section_id: str,
    section_title: str,
    problems: list[dict[str, object]],
) -> tuple[dict[str, object], list[dict[str, object]]]:
    grouped: dict[str, list[dict[str, object]]] = {}

    for problem in problems:
        group_title = str(problem.get("sourcePatternGroup") or problem.get("primaryPattern") or "General")
        group_id = f"{section_id}--{slugify(group_title)}"
        bucket = grouped.get(group_id)

        if bucket:
            bucket.append(problem)
            continue

        grouped[group_id] = [problem]

    groups = [
        {
            "id": group_id,
            "title": str(entries[0].get("sourcePatternGroup") or entries[0].get("primaryPattern") or "General"),
            "sectionId": section_id,
            "sectionTitle": section_title,
            "problemCount": len(entries),
            "easyCount": sum(problem.get("difficulty") == "easy" for problem in entries),
            "mediumCount": sum(problem.get("difficulty") == "medium" for problem in entries),
            "hardCount": sum(problem.get("difficulty") == "hard" for problem in entries),
        }
        for group_id, entries in grouped.items()
    ]
    groups.sort(key=lambda entry: (-int(entry["problemCount"]), str(entry["title"])))

    section_summary = {
        "id": section_id,
        "title": section_title,
        "problemCount": len(problems),
        "groupCount": len(groups),
        "easyCount": sum(problem.get("difficulty") == "easy" for problem in problems),
        "mediumCount": sum(problem.get("difficulty") == "medium" for problem in problems),
        "hardCount": sum(problem.get("difficulty") == "hard" for problem in problems),
        "file": f"sections/{section_id}.json",
    }

    return section_summary, groups


def main() -> int:
    input_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_INPUT
    output_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUTPUT

    with input_path.open(newline="") as handle:
        rows = list(csv.DictReader(handle))

    problems = [build_problem(row) for row in rows]
    sections_dir = output_dir / "sections"
    sections_dir.mkdir(parents=True, exist_ok=True)

    problems_by_section: dict[str, list[dict[str, object]]] = {}
    section_titles: dict[str, str] = {}
    problem_index: dict[str, dict[str, object]] = {}

    for problem in problems:
        section_title = str(problem.get("sourceSection") or "General")
        section_id = slugify(section_title)
        group_title = str(problem.get("sourcePatternGroup") or problem.get("primaryPattern") or "General")
        group_id = f"{section_id}--{slugify(group_title)}"

        bucket = problems_by_section.get(section_id)
        if bucket:
            bucket.append(problem)
        else:
            problems_by_section[section_id] = [problem]
            section_titles[section_id] = section_title

        problem_index[str(problem["slug"])] = {
            "sectionId": section_id,
            "groupId": group_id,
            "title": problem["title"],
            "difficulty": problem["difficulty"],
            "categoryId": problem["categoryId"],
        }

    section_summaries: list[dict[str, object]] = []
    total_groups = 0

    for section_id, section_problems in problems_by_section.items():
        section_title = section_titles[section_id]
        section_summary, groups = summarize_problems(section_id, section_title, section_problems)
        total_groups += len(groups)
        section_summaries.append(section_summary)

        payload = {
            "section": section_summary,
            "groups": groups,
            "problems": section_problems,
        }
        (sections_dir / f"{section_id}.json").write_text(json.dumps(payload, ensure_ascii=True, indent=2))

    section_summaries.sort(key=lambda entry: (-int(entry["problemCount"]), str(entry["title"])))

    manifest = {
        "version": 1,
        "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "counts": {
            "problems": len(problems),
            "sections": len(section_summaries),
            "groups": total_groups,
        },
        "sections": section_summaries,
    }

    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=True, indent=2))
    (output_dir / "problem-index.json").write_text(json.dumps(problem_index, ensure_ascii=True, indent=2))

    print(f"wrote {len(problems)} problems across {len(section_summaries)} sections to {output_dir}")
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
