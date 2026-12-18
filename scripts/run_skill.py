#!/usr/bin/env python3
"""Python runner and input validator for seo-headline-hook-ctr-formulas."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "313",
  "slug": "seo-headline-hook-ctr-formulas",
  "title": "Writing High-CTR Headlines, Email Subjects, and Opening Hooks",
  "description": "Generates and tests high-CTR search titles, article headlines, email subject lines, and opening hooks grounded in specificity, curiosity gaps, and honest value promises.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Core Asset & Payoff",
      "detail": "Summary of the article, email, landing page, or video and the single strongest takeaway or benefit."
    },
    {
      "field": "Target Channel & Constraints",
      "detail": "Channel (SERP title tag, newsletter subject + preview text, social post, or YouTube title) and character limits."
    },
    {
      "field": "Target Audience & Pain",
      "detail": "Who needs to click and what problem or desire they care about right now."
    },
    {
      "field": "Primary Keyword (if SEO)",
      "detail": "Exact or close-variant keyword required in the title tag."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Extract the Sharpest Hook Ingredients",
      "actions": [
        "Identify the strongest concrete number, counterintuitive finding, mistake, or transformation inside the content.",
        "Flag any vague adjectives ('amazing', 'ultimate', 'comprehensive') for removal."
      ]
    },
    {
      "stepTitle": "Draft 10+ Variants Across Distinct Angles",
      "actions": [
        "Generate headline candidates using proven angles: How-To Outcome, Contrarian/Myth-Bust, Data/Study, Mistake/Warning, Checklist/Template, and Time-Bound.",
        "Enforce channel character limits (<= 60 chars for SERP titles, <= 45-50 chars for mobile email subjects)."
      ]
    },
    {
      "stepTitle": "Pair Headlines with Matching Opening Hooks",
      "actions": [
        "Write a 2-3 sentence opening hook for the top 3 headline finalists that immediately pays off the headline's promise.",
        "Remove throat-clearing openers ('In today's fast-paced digital world...')."
      ]
    },
    {
      "stepTitle": "Score and Select A/B Test Pairs",
      "actions": [
        "Score candidates on Clarity, Specificity, Curiosity Gap, and Honest Alignment (1-5 each).",
        "Select 2 contrasting finalists (for example, Direct Benefit vs. Contrarian Data) for live A/B testing."
      ]
    },
    {
      "stepTitle": "Measure CTR and Post-Click Retention",
      "actions": [
        "Evaluate SERP CTR (GSC), email open rate, or read-time alongside bounce rate so clicks convert into engaged reads.",
        "Retire losers and document winning patterns in a swipe file."
      ]
    }
  ],
  "rules": [
    "Outcome + Constraint Formula: 'How [Audience] [Achieved Specific Result] in [Timeframe] Without [Common Pain]'.",
    "Data Hook Formula: '[Sample Size / Study]: Why [Surprising %] of [Group] Fail at [Task]'.",
    "SERP Title Cap: Keep <= 58-60 characters; place primary keyword in the first 30 characters."
  ],
  "pitfalls": [
    "Writing vague curiosity clickbait ('You won't believe what happened next') that fails to state who the piece is for.",
    "Truncating the key value proposition past 60 characters in Google SERPs or 45 characters on mobile email.",
    "Using overplayed AI clichés like 'Unlock', 'Unleash', 'Delve', or 'Game-Changer'."
  ],
  "checklist": [
    "10+ categorized headline/subject-line variants with exact character counts.",
    "Top 2-3 A/B test recommendations with rationale.",
    "Matching 2-3 sentence opening hooks for each finalist.",
    "Clickbait-free accuracy and channel-length verification check."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
