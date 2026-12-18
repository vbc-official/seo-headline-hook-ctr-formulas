#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="313"
SKILL_SLUG="seo-headline-hook-ctr-formulas"
REPO_URL="https://github.com/vbc-official/seo-headline-hook-ctr-formulas.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Core Asset & Payoff" "Summary of the article, email, landing page, or video and the single strongest takeaway or benefit."
  printf '  - %s: %s\n' "Target Channel & Constraints" "Channel (SERP title tag, newsletter subject + preview text, social post, or YouTube title) and character limits."
  printf '  - %s: %s\n' "Target Audience & Pain" "Who needs to click and what problem or desire they care about right now."
  printf '  - %s: %s\n' "Primary Keyword (if SEO)" "Exact or close-variant keyword required in the title tag."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] 10+ categorized headline/subject-line variants with exact character counts."
  printf '%s\n' "2. [ ] Top 2-3 A/B test recommendations with rationale."
  printf '%s\n' "3. [ ] Matching 2-3 sentence opening hooks for each finalist."
  printf '%s\n' "4. [ ] Clickbait-free accuracy and channel-length verification check."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
