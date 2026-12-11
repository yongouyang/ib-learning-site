# Content Style Guide

This guide documents the conventions for topic JSON files in `src/content/data/topics/`.

## File structure

Each topic is a single JSON file validated against `src/content/schema.ts`.

```json
{
  "id": "math-yr7-fractions",
  "subjectId": "math",
  "title": "Fractions",
  "description": "...",
  "stage": "ks3",
  "year": 7,
  "notes": [...],
  "flashcards": [...],
  "questions": [...]
}
```

## Stage & course tagging

Every topic carries a curriculum taxonomy (replacing the old `ibLevel` field):

| Field | Values | Rules |
|---|---|---|
| `stage` | `ks3`, `igcse`, `dp` | Required. |
| `year` | `7`, `8`, `9` | KS3 only; omit for topics spanning years (e.g. science). |
| `strand` | `reading`, `writing`, `grammar-vocabulary`, `spoken-english` | English only. KS3 English uses the four statutory strands; the subject page groups KS3 English by strand. IGCSE 0500 topics reuse `reading`/`writing` (since wave 3d) but are not strand-grouped — they sit in the single IGCSE group. |
| `course` | IGCSE: `0580`, `0610`, `0620`, `0625`, `0500` · DP: `aa`, `ai`, `bio`, `chem`, `phys`, `langlit` | Required for `igcse` and `dp`. |
| `level` | IGCSE: `core`, `extended` · DP: `sl`, `hl` | IGCSE/DP only; omit for KS3. |

`npm run validate:content` enforces consistency (year ⇒ ks3, core/extended ⇒ igcse, sl/hl ⇒ dp, course required for igcse/dp, strand ⇒ english).

## Topic ordering

Each subject directory has an `order.json`: a JSON array of every topic id in curated pedagogical order (e.g. `["math-yr7-calculations", "math-yr7-decimals", ...]`). `npm run generate:registry` emits each subject's topics in that sequence, so the subject-page groups, diagnostics pools and mixed-review all share it. The check is strict — unknown, duplicate, or missing ids fail both `generate:registry` and `validate:content`, so adding a topic means appending its id to the right spot in `order.json`. Sequence within each displayed group: foundations/intro first, building to advanced (KS3 year groups render 7 → 8 → 9 regardless; the list order only controls position *within* a group).

## Topic ID conventions for new topics

- KS3: `<subject>-yr<7|8|9>-<slug>` (e.g. `math-yr9-quadratics`, `geo-yr8-plate-tectonics`, `hist-yr8-ww1`, `ict-yr7-python-basics`, `chin-yr7-greetings-names`, `germ-yr8-food-drink`); `<subject>-<slug>-1` for KS3 science/English topics that span years (no `year` field).
- IGCSE: `<subject>-igcse-<slug>` (e.g. `bio-igcse-enzymes`).
- DP: `<subject>-dp-<course>-<slug>` (e.g. `math-dp-ai-sequences`, `math-dp-aa-proof`, `phys-dp-kinematics`).

## Target sizes

A complete topic should contain:

| Section | Target | Minimum |
|---|---|---|
| Notes | 7 | 5 |
| Flashcards | 12 | 8 |
| Questions | 15 | 5 |

Newly created topics may temporarily fall below the target, but they should not be below the minimum when merged.

## Notes

- Use a consistent heading structure with emojis:
  - `📌 Definition`
  - `🔑 How it works`
  - `💡 Worked Example`
  - `📎 Key Points to Remember`
  - `⚠️ Common Mistake`
  - `✅ Check` (optional)
- Keep each note focused on one concept.
- Use LaTeX for math: `$...$` for inline and `$$...$$` for display.

## Flashcards

- Every flashcard must have a non-empty `term` and `definition`.
- Include an `example` whenever it helps clarify the term.

## Questions

- Multiple-choice questions provide exactly one correct choice. Typed questions store their accepted answer forms in `choices` (one to four entries, `correctIndex: 0`): Year 7 German and Chinese topic quizzes use this form for target-language recall. German requires the full phrase and correct article; Chinese accepts the curated Simplified and Traditional forms, not pinyin or English. Chinese typing prompts ask for complete characters or words, not isolated radicals or components that a standard pinyin input method may not produce directly.
- The `explanation` must:
  - Be at least 20 characters long.
  - Not be identical to the `stem`.
  - Explain why the correct answer is right (and, where useful, why common distractors are wrong).

### Difficulty & calculator tags

Every question must carry a `difficulty` tag (`easy` | `medium` | `hard`); `audit:content` fails on untagged questions and enforces a per-topic minimum of 3 easy and 3 hard. Judge difficulty **relative to the topic's target level** (year/course), not on an absolute scale:

- **easy** — single-fact recall or a direct definition; a student who read the notes once should get it right.
- **medium** — apply one rule or procedure, discriminate between close options, or a short single-step calculation.
- **hard** — multi-step procedure, prediction/application in an unfamiliar context, or fine discrimination across several options — the questions a typical student at this level is most likely to miss. (For recall-heavy subjects like science, scenario-based prediction *is* the hard band.)

Aim for roughly 30% easy / 40% medium / 30% hard per topic.

**Vary which choice is correct in multiple-choice banks.** Spread the correct option across all four positions — aim for
roughly 4/4/4/3 over a 15-question topic. `audit:content` rejects a bank of 12 or more multiple-choice questions
whose correct answers all occupy one position. Year 7 banks are stricter: each position must appear at least twice,
no position may exceed 45%, and a same-skill variant group may not repeat a position. Typed-answer banks are exempt.
The DP Math AA batch shipped 54/39/26/16 (i.e. a third of the corpus answering "A") before positions were rotated.

**Re-derive every numeric key by hand before merge.** The AI answer-key audit is not fit for
computational questions — it fails the arithmetic and then flags a correct key (measured 2026-09-19,
`docs/content-backlog-review.md` §2.D item 2). The DP AA hand pass found no errors in 153 questions,
but an earlier batch found four in eighteen.

**How to read the bands (added 2026-09-19).** The three levels describe what kind of thinking a
question demands, and within a topic the questions a typical student is most likely to miss are
the `hard` ones. But every topic must also offer a **full ramp**, and that part is enforced, not
advisory: `audit:content` requires at least 3 easy and 3 hard questions per topic (20% of a
15-question topic), and mock papers draw ~30% of their questions from the hard band
(`STANDARD_MIX` = 6 of 20). So the bands are **relative to the topic as well as to its level**:
a recall-heavy topic still tags its three least-certain questions `hard`, even where none of them
is multi-step or in an unfamiliar context. In other words `hard` marks the **top of this topic's
ramp** — it is not a prediction that a typical student fails the question.

That is deliberate, and it is why these tags are a ramp signal rather than a difficulty
measurement. Reading the three levels above as *absolute* bands finds only ~1% of the corpus hard
(measured 2026-09-19 over all 3,765 questions, corroborated by a blind human pass over one
subject), which cannot be squared with a ramp every topic is required to provide. The tag's jobs
are the quiz ramp, the mock mix, and knowing which questions to expect a student to miss within a
topic — it is not a claim about absolute difficulty. If a subject genuinely cannot produce three
hard questions, that is a signal to author harder questions, not to relabel easy ones.
Traceability: `scripts/audit-content-ai.ts` (`--mode=difficulty`) and
`docs/content-backlog-review.md` §2.D item 3 carry the measurement and its limits.

Math questions may also carry `"calculator": true` when a calculator/GDC is genuinely expected (awkward decimal arithmetic, trig lookups, regression, distribution probabilities, matrix operations, numerical solving). Omit the field otherwise — never write `"calculator": false`. KS3 is mostly non-calculator; DP-AI allows a GDC on all papers (the P1-non-calc convention is AA, not AI). The tag is math-only (`validate:content` rejects it on other subjects).

## Practice papers (free-response sets)

Free-response sets live in `src/content/data/papers/<courseId>/<courseId>-set-<n>.json` — one file per set, separate from topic MC questions. Course IDs come from `src/lib/courses.ts`.

- **Original questions only.** Past-paper-*style* is the goal; never copy or adapt real exam questions (legal constraint).
- Set shape: `{ id, courseId, title, durationMinutes?, questions[] }`; 6–10 questions, **exactly 20 marks** total, ≥ 5 distinct topics per set, difficulty ramped easy → hard (tag every question; the MC rubric applies).
- Each question: `{ id: "<courseId>-set-<n>-q<i>", topicId?, stem, marks, markscheme, modelAnswer, difficulty }`. `topicId` is required on every KS3 paper question (`*-ks3` courses plus `math-y7`/`math-y8`/`math-y9`) and on any question offered in a mixed custom exam; otherwise it is optional. It must exactly match the topic's reviewed JSON id, and `validate:content` rejects missing or unknown KS3 tags.
- **`marks` must equal `markscheme.length`** — one tickable point per mark (schema-enforced).
- **Markscheme style**: short point per mark, prefixed by type — `M1`/`M2` method, `A1`/`A2` accuracy (depends on the method mark), `B1`/`B2` independent fact or content point. Points must be independently awardable (no double-counting; every essential step covered). Keep each point ≥ 8 characters.
- **AI method/accuracy policy**: an `M` method mark requires working explicitly shown in the student's answer; never infer it from a correct final answer. An `A` accuracy mark depends on the nearest preceding `M` point. Use `B` instead when a correct final answer alone should earn independent credit.
- **Model answers** are fully worked (≥ 40 characters) and must be re-derived for correctness before merge; every quotation referenced by a markscheme point must appear verbatim in the stimulus.
- **Non-calculator**: all numbers must be mental-math tractable / exact forms. Do not add a `calculator` field (the validator rejects `calculator: true` for now).
- English sets: short-answer comprehension/mini-analysis (not full essays); stimulus passages must be original; markscheme = content points (`B1` per valid point).

Public custom-exam alternatives live separately in `src/content/data/custom-tests/<courseId>.json`.
They reuse the free-response question schema and M/A/B markscheme rules, require a reviewed `topicId`
on every question, and have no 20-mark total because the client selects one question per topic. Supported
Year 7 maths topic ids live in `MIXED_EXAM_TOPIC_IDS` (`src/lib/custom-test.ts`); each supported topic needs
three public written candidates so history-based selection can avoid immediate repeats. Custom banks must
never import premium sets 2+ into the public custom-test response.

## LaTeX

- Only use characters that KaTeX can render inside `$...$` / `$$...$$`.
- Avoid raw Unicode symbols such as `★`, `🚲`, or `½` inside math delimiters.
- Use proper LaTeX commands: `\times`, `\text{unit}`.
- In JSON, LaTeX backslashes must be doubled (`\\times`, never `\times`) — a single backslash before `t`/`n`/`r`/`b`/`f` is a valid JSON escape and silently becomes a control character (tab, newline…), corrupting the math.
- Always use `\dfrac{a}{b}` (not `\frac{a}{b}`) so fractions render at full, readable size both inline and in display math.
- Currency amounts: the symbol is plain text and the amount is math — `£$78$` (the corpus convention). For a literal dollar sign inside math use `\$` (JSON `\\$`; supported since 2026-09-18 — the inline splitter is escape-aware). The older fullwidth `＄` (~174 sites) still renders; do not use `\pounds`.
- Do not end content lines with a single `\` (Markdown hard break) — the renderer does not interpret it and the audit flags it.
- Inline `$...$` is rendered by KaTeX everywhere content is displayed: note bodies and headings, quiz stems, choices and explanations, flashcards, and topic descriptions. Display `$$...$$` is only supported in note bodies, in any of three forms: on its own line; embedded mid-line in a sentence or list item (`Solve $$3x + 5 = 20$$.`), which renders as a display block where it appears; or as a multi-line block closed by a later `$$` line. Mid-line display math only renders correctly since 2026-09-25 — before that the doubled delimiters leaked through the inline splitter as literal `$` text (64 lines across 14 topics were affected, all in note bodies).

## Bold

- `**bold**` is rendered in every field that supports inline math (note bodies/headings, stems, choices, explanations, flashcards, descriptions, paper stems/model answers/markscheme points).
- Pairs must be balanced on a single line, with plain text inside: no nested `*`, and never span `$...$` math (write `**midpoint** $M$`, not `**midpoint $M$**`).
- `audit:content` flags unpaired, empty (`****`), or math-spanning markers (`unbalanced_bold`).

## IDs

- IDs must be unique within a topic and across the whole project.
- Use the pattern `<topic-id>-<kind>-<short-label>` (e.g. `math-yr7-fractions-frac-q1`).

## Quality checks

Run these commands locally before committing:

```bash
npm run validate:content
npm run validate:illustrations
npm run audit:content
```

The CI pipeline runs both commands and treats any audit warning or validation error as a failure.

## Illustrations

Notes may include an optional `illustration` object:

```json
{
  "illustration": {
    "src": "/images/biology/bio-cell-1-animal-plant.svg",
    "alt": "Labelled comparison of an animal cell and a plant cell.",
    "caption": "Plant cells have a cell wall, chloroplasts, and a large central vacuole."
  }
}
```

See [ILLUSTRATION_GUIDELINES.md](./ILLUSTRATION_GUIDELINES.md) for design standards, file naming, and validation rules.
