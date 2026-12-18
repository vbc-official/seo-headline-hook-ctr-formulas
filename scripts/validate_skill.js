#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
