# Writing High-CTR Headlines, Email Subjects, and Opening Hooks (Viết tiêu đề bài viết, tiêu đề email và câu mở đầu tăng CTR vượt trội)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-headline-hook-ctr-formulas` | **License:** MIT

- **EN:** Generates and tests high-CTR search titles, article headlines, email subject lines, and opening hooks grounded in specificity, curiosity gaps, and honest value promises.
- **VI:** **Viết tiêu đề bài viết, tiêu đề email và câu mở đầu tăng CTR vượt trội** - Sáng tạo và kiểm thử tiêu đề tìm kiếm, tiêu đề bài viết, dòng chủ đề email và câu mở đầu thu hút dựa trên tính cụ thể, khoảng trống tò mò và cam kết giá trị trung thực.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Writing High-CTR Headlines, Email Subjects, and Opening Hooks** (**Viết tiêu đề bài viết, tiêu đề email và câu mở đầu tăng CTR vượt trội**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Improving low click-through rates on pages ranking in positions 2-7 in Google Search Console.
- Writing multiple headline and subject-line variants for A/B testing across newsletters, ads, and blog posts.
- Replacing flat, generic opening sentences with hooks that keep readers past the first 10 seconds.
- Training writers to balance emotional/curiosity pull with strict accuracy (zero clickbait).

**Sample Prompts (EN / VI):**
- *"Use `seo-headline-hook-ctr-formulas` to execute Writing High-CTR Headlines, Email Subjects, and Opening Hooks for my current project."*
- *"Áp dụng skill `seo-headline-hook-ctr-formulas` (Viết tiêu đề bài viết, tiêu đề email và câu mở đầu tăng CTR vượt trội) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Writing High-CTR Headlines, Email Subjects, and Opening Hooks."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Specificity outperforms hype: exact numbers, timeframes, audiences, and constraints earn higher trust and clicks.
- Promise a clear payoff and deliver it in the first 100 words; clickbait spikes bounce rate and destroys brand trust.
- Match the headline register to the channel: search titles prioritize keyword clarity, email subjects prioritize curiosity/relevance, social hooks prioritize pattern interrupts.
- Always draft at least 10 variants across distinct psychological angles before picking finalists.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Core Asset & Payoff** | Summary of the article, email, landing page, or video and the single strongest takeaway or benefit. |
| **Target Channel & Constraints** | Channel (SERP title tag, newsletter subject + preview text, social post, or YouTube title) and character limits. |
| **Target Audience & Pain** | Who needs to click and what problem or desire they care about right now. |
| **Primary Keyword (if SEO)** | Exact or close-variant keyword required in the title tag. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Core Asset & Payoff": "<Summary of the article, email, landing page, or >",
  "Target Channel & Constraints": "<Channel (SERP title tag, newsletter subject + pr>",
  "Target Audience & Pain": "<Who needs to click and what problem or desire th>",
  "Primary Keyword (if SEO)": "<Exact or close-variant keyword required in the t>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Extract the Sharpest Hook Ingredients
  - Identify the strongest concrete number, counterintuitive finding, mistake, or transformation inside the content.
  - Flag any vague adjectives ('amazing', 'ultimate', 'comprehensive') for removal.

### Step 2: Draft 10+ Variants Across Distinct Angles
  - Generate headline candidates using proven angles: How-To Outcome, Contrarian/Myth-Bust, Data/Study, Mistake/Warning, Checklist/Template, and Time-Bound.
  - Enforce channel character limits (<= 60 chars for SERP titles, <= 45-50 chars for mobile email subjects).

### Step 3: Pair Headlines with Matching Opening Hooks
  - Write a 2-3 sentence opening hook for the top 3 headline finalists that immediately pays off the headline's promise.
  - Remove throat-clearing openers ('In today's fast-paced digital world...').

### Step 4: Score and Select A/B Test Pairs
  - Score candidates on Clarity, Specificity, Curiosity Gap, and Honest Alignment (1-5 each).
  - Select 2 contrasting finalists (for example, Direct Benefit vs. Contrarian Data) for live A/B testing.

### Step 5: Measure CTR and Post-Click Retention
  - Evaluate SERP CTR (GSC), email open rate, or read-time alongside bounce rate so clicks convert into engaged reads.
  - Retire losers and document winning patterns in a swipe file.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Outcome + Constraint Formula: 'How [Audience] [Achieved Specific Result] in [Timeframe] Without [Common Pain]'.
- Data Hook Formula: '[Sample Size / Study]: Why [Surprising %] of [Group] Fail at [Task]'.
- SERP Title Cap: Keep <= 58-60 characters; place primary keyword in the first 30 characters.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Writing vague curiosity clickbait ('You won't believe what happened next') that fails to state who the piece is for.
- [!] Truncating the key value proposition past 60 characters in Google SERPs or 45 characters on mobile email.
- [!] Using overplayed AI clichés like 'Unlock', 'Unleash', 'Delve', or 'Game-Changer'.

### Verification Checklist
- [ ] 10+ categorized headline/subject-line variants with exact character counts.
- [ ] Top 2-3 A/B test recommendations with rationale.
- [ ] Matching 2-3 sentence opening hooks for each finalist.
- [ ] Clickbait-free accuracy and channel-length verification check.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-headline-hook-ctr-formulas.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-headline-hook-ctr-formulas` (Windows) or `~/.gemini/config/plugins/seo-headline-hook-ctr-formulas` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-headline-hook-ctr-formulas/` into `.agents/skills/seo-headline-hook-ctr-formulas` or `.claude/skills/seo-headline-hook-ctr-formulas`.

### Repository Layout / Cấu trúc tệp
```text
seo-headline-hook-ctr-formulas/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-headline-hook-ctr-formulas/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
