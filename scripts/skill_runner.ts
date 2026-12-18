import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
