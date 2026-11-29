import fs from 'fs';
import path from 'path';
import { topicSchema, subjectMetaSchema, paperSchema, customTestBankSchema, type ValidatedCustomTestBank, type ValidatedTopic } from '../src/content/schema';
import { COURSES } from '../src/lib/courses';
import { getGenerator } from '../src/content/generators';
import { createRng } from '../src/lib/quiz-utils';
import { withSourceTable } from '../src/lib/generators';

const DATA_DIR = path.resolve(__dirname, '../src/content/data');
const TOPICS_DIR = path.join(DATA_DIR, 'topics');
const PAPERS_DIR = path.join(DATA_DIR, 'papers');
const CUSTOM_TESTS_DIR = path.join(DATA_DIR, 'custom-tests');
const SUBJECTS_FILE = path.join(DATA_DIR, 'subjects.json');

// Stage/course/level consistency rules (Phase 1 taxonomy).
export function checkStageConsistency(topic: ValidatedTopic): string[] {
  const errors: string[] = [];
  const { stage, year, course, level, strand } = topic;

  if (strand !== undefined && topic.subjectId !== 'english') {
    errors.push(
      `strand is set ("${strand}") but strand is english-only (stage "${stage}", subjectId "${topic.subjectId}")`
    );
  }

  if (year !== undefined && stage !== 'ks3') {
    errors.push(`year is set (${year}) but stage is "${stage}" (year is ks3-only)`);
  }
  if (stage === 'ks3' && level !== undefined) {
    errors.push(`level is set ("${level}") but stage is "ks3" (level is igcse/dp-only)`);
  }
  if (level === 'core' || level === 'extended') {
    if (stage !== 'igcse') {
      errors.push(`level "${level}" requires stage "igcse", got "${stage}"`);
    }
  }
  if (level === 'sl' || level === 'hl') {
    if (stage !== 'dp') {
      errors.push(`level "${level}" requires stage "dp", got "${stage}"`);
    }
  }
  if (stage === 'dp' && !course) {
    errors.push('stage "dp" requires a course (e.g. "aa", "ai", "bio", "chem", "phys", "langlit")');
  }
  if (stage === 'igcse' && !course) {
    errors.push('stage "igcse" requires a course (e.g. "0580", "0610", "0620", "0625", "0500")');
  }

  // Phase 2: calculator tags are only meaningful for math questions.
  if (topic.subjectId !== 'math') {
    const tagged = topic.questions.filter((q) => q.calculator !== undefined);
    if (tagged.length > 0) {
      errors.push(
        `calculator tag on ${tagged.length} question(s) but subjectId is "${topic.subjectId}" (calculator is math-only)`
      );
    }
  }

  return errors;
}

// Variant-group invariants (docs/question-variations-plan.md): a quiz session
// samples ONE question per variantOf group for the difficulty ramp, so every
// member of a multi-question group must carry the SAME difficulty tag.
export function checkVariantGroups(topic: ValidatedTopic): string[] {
  const errors: string[] = [];
  const groups = new Map<string, typeof topic.questions>();
  for (const q of topic.questions) {
    if (q.variantOf === undefined) continue;
    const members = groups.get(q.variantOf);
    if (members) members.push(q);
    else groups.set(q.variantOf, [q]);
  }
  for (const [key, members] of groups) {
    if (members.length < 2) continue; // single-member explicit groups are an audit warning, not an error
    const untagged = members.filter((q) => q.difficulty === undefined);
    if (untagged.length > 0) {
      errors.push(
        `variant group "${key}" has ${untagged.length} untagged member(s); all members of a multi-question group must share one difficulty tag`
      );
      continue;
    }
    const bands = new Set(members.map((q) => q.difficulty));
    if (bands.size > 1) {
      errors.push(
        `variant group "${key}" mixes difficulties (${members.map((q) => `${q.id}:${q.difficulty}`).join(', ')}); all members must share one difficulty`
      );
    }
  }
  return errors;
}

// Question-template invariants (docs/question-variations-plan.md, Phase 2):
// the generator id must exist in the registry, the params table must pass the
// generator's paramsSchema, the fixed difficulty must match the variant group
// the template joins, and a fixed-seed sweep of generated instances must
// satisfy the same invariants as authored questions.
export function checkTemplates(topic: ValidatedTopic): string[] {
  const errors: string[] = [];
  const SWEEP_SEEDS = 20;
  const FORBIDDEN = ['undefined', 'NaN', 'Infinity'];

  (topic.templates ?? []).forEach((tpl, index) => {
    const label = `template ${index} (generator "${tpl.generator}")`;
    const generator = getGenerator(tpl.generator);
    if (!generator) {
      errors.push(`${label}: unknown generator id — not registered in src/content/generators`);
      return;
    }
    // A template may take its table from the topic's own flashcards (TopicTemplate.source);
    // src/lib/generators.ts#withSourceTable does the same injection at session time.
    const parsed = generator.paramsSchema.safeParse(withSourceTable(tpl, topic.flashcards ?? []));
    if (!parsed.success) {
      const detail = parsed.error.issues
        .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
        .join('; ');
      errors.push(`${label}: params failed the generator's paramsSchema (${detail})`);
      return;
    }

    // A template joining an authored group must share the group's difficulty
    // band (the session sampler draws one member per group for the ramp).
    if (tpl.variantOf !== undefined) {
      const siblings = topic.questions.filter((q) => q.variantOf === tpl.variantOf);
      const bands = new Set(siblings.map((q) => q.difficulty));
      if (bands.size === 1) {
        const [band] = bands;
        if (band !== generator.difficulty) {
          errors.push(
            `${label}: generator difficulty "${generator.difficulty}" does not match variant group "${tpl.variantOf}" difficulty "${band}"`
          );
        }
      }
    }

    // Fixed-seed invariant sweep: every generated instance must look like a
    // valid authored question.
    for (let i = 0; i < SWEEP_SEEDS; i++) {
      const where = `${label}, sweep seed ${i}`;
      let output;
      try {
        output = generator.generate(parsed.data, createRng(`${topic.id}:tplcheck:${i}`));
      } catch (err) {
        errors.push(`${where}: generator threw — ${err instanceof Error ? err.message : String(err)}`);
        continue;
      }
      const choices = [output.correct, ...output.distractors];
      if (choices.some((c) => c.trim() === '')) {
        errors.push(`${where}: empty choice (${choices.join(' | ')})`);
      }
      if (new Set(choices).size !== 4) {
        errors.push(`${where}: choices are not 4 unique values (${choices.join(' | ')})`);
      }
      if (output.explanation.length < 20) {
        errors.push(`${where}: explanation is under 20 characters`);
      }
      if (output.explanation === output.stem) {
        errors.push(`${where}: explanation is identical to the stem`);
      }
      for (const text of [output.stem, output.explanation, ...choices]) {
        const bad = FORBIDDEN.find((token) => text.includes(token));
        if (bad) {
          errors.push(`${where}: text contains "${bad}": ${text}`);
        }
      }
    }
  });
  return errors;
}

import { ORDER_FILE, checkTopicOrder } from './topic-order';

// Control-char scan (docs/igcse-wave2-plan.md §5): the IGCSE swarm's worst defect
// class — a single-backslash `\text` in JSON parses to a literal TAB, and strict
// KaTeX checks render it as whitespace and pass. No code point < 32 is legitimate
// in content except \n (multi-line note bodies).
/**
 * Markscheme points are "short point per mark, prefixed by type" — M1/M2 method, A1/A2
 * accuracy, B1/B2 independent fact (docs/CONTENT_STYLE.md "Practice papers"). The prefix
 * is not decoration: the marking prompt relies on it to apply the M/A dependency rule, so
 * an unprefixed point silently changes how a mark is awarded. All 580 points in the corpus
 * pass (M 104 / A 132 / B 344, measured 2026-09-19), so this rule guards new content only.
 */
export const MARKSCHEME_PREFIX_RE = /^\s*(M|A|B)\d*\s*[:.]/;

export function checkMarkschemePrefixes(
  paper: { questions: { id: string; markscheme: string[] }[] },
): string[] {
  return paper.questions.flatMap((q) =>
    q.markscheme
      .filter((point) => !MARKSCHEME_PREFIX_RE.test(point))
      .map(
        (point) =>
          `${q.id}: markscheme point lacks an M/A/B type prefix — "${point.slice(0, 40)}"`,
      ),
  );
}

export function checkCustomTestBank(
  bank: ValidatedCustomTestBank,
  knownTopicIds: ReadonlySet<string>,
): string[] {
  return bank.questions.flatMap((question) => {
    if (!question.topicId) return [`${question.id}: topicId is required for a custom-exam question`];
    if (!knownTopicIds.has(question.topicId)) {
      return [`${question.id}: unknown topicId "${question.topicId}"`];
    }
    return [];
  });
}

export function checkPaperTopicIds(
  paper: { courseId: string; questions: { id: string; topicId?: string }[] },
  knownTopicIds: ReadonlySet<string>,
): string[] {
  const required = paper.courseId.includes('ks3') || /^math-y[789]$/.test(paper.courseId);
  return paper.questions.flatMap((question) => {
    if (!question.topicId) {
      return required ? [`${question.id}: topicId is required for a KS3 paper question`] : [];
    }
    if (!knownTopicIds.has(question.topicId)) {
      return [`${question.id}: unknown topicId "${question.topicId}"`];
    }
    return [];
  });
}

export function checkControlChars(value: unknown, pathStr = '', hits: string[] = []): string[] {
  if (typeof value === 'string') {
    for (let i = 0; i < value.length; i++) {
      const cp = value.codePointAt(i)!;
      if (cp < 32 && cp !== 10) {
        const label = cp === 9 ? 'TAB' : cp === 13 ? 'CR' : `U+${cp.toString(16).padStart(4, '0')}`;
        hits.push(`${pathStr || 'root'}: control character ${label} at index ${i} — JSON escape corruption?`);
        break; // one hit per string is enough to locate the file and path
      }
    }
    return hits;
  }
  if (Array.isArray(value)) {
    value.forEach((v, i) => checkControlChars(v, `${pathStr}[${i}]`, hits));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      checkControlChars(v, pathStr ? `${pathStr}.${k}` : k, hits);
    }
  }
  return hits;
}

interface Failure {
  file: string;
  errors: string[];
}

const failures: Failure[] = [];

function relative(p: string): string {
  return path.relative(process.cwd(), p);
}

function recordFailure(filePath: string, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  failures.push({ file: relative(filePath), errors: [message] });
}

function validateSubjects() {
  const raw = fs.readFileSync(SUBJECTS_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  try {
    subjectMetaSchema.array().parse(parsed);
    console.log(`✓ ${relative(SUBJECTS_FILE)}`);
  } catch (err) {
    recordFailure(SUBJECTS_FILE, err);
  }
}

// Per-subject order.json (curated pedagogical topic order) must list every
// topic id exactly once — strict, so a new topic without an order entry fails.
function validateTopicOrder(subjectDir: string, subjectPath: string, files: string[]) {
  const orderPath = path.join(subjectPath, ORDER_FILE);
  const errors = checkTopicOrder(subjectDir, orderPath, files);
  if (errors.length > 0) {
    failures.push({ file: relative(orderPath), errors });
  } else {
    console.log(`✓ ${relative(orderPath)}`);
  }
}

function validateTopics() {
  const subjectDirs = fs.readdirSync(TOPICS_DIR).filter((name) => {
    const full = path.join(TOPICS_DIR, name);
    return fs.statSync(full).isDirectory();
  });

  for (const subjectDir of subjectDirs) {
    const subjectPath = path.join(TOPICS_DIR, subjectDir);
    const files = fs
      .readdirSync(subjectPath)
      .filter((f) => f.endsWith('.json') && f !== ORDER_FILE);

    validateTopicOrder(subjectDir, subjectPath, files);

    for (const file of files) {
      const filePath = path.join(subjectPath, file);
      const raw = fs.readFileSync(filePath, 'utf8');
      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch (err) {
        recordFailure(filePath, err);
        continue;
      }

      const controlHits = checkControlChars(parsed);
      if (controlHits.length > 0) {
        failures.push({ file: relative(filePath), errors: controlHits.slice(0, 5) });
        continue;
      }

      const result = topicSchema.safeParse(parsed);
      if (result.success) {
        // Extra sanity check: subjectId should match the folder name
        if (result.data.subjectId !== subjectDir) {
          recordFailure(
            filePath,
            `subjectId "${result.data.subjectId}" does not match folder "${subjectDir}"`
          );
          continue;
        }
        const consistencyErrors = [
          ...checkStageConsistency(result.data),
          ...checkVariantGroups(result.data),
          ...checkTemplates(result.data),
        ];
        if (consistencyErrors.length > 0) {
          failures.push({ file: relative(filePath), errors: consistencyErrors });
          continue;
        }
        console.log(`✓ ${relative(filePath)}`);
      } else {
        const errors = result.error.issues.map(
          (issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`
        );
        failures.push({ file: relative(filePath), errors });
      }
    }
  }
}

function loadKnownTopicIds(): Set<string> {
  const knownTopicIds = new Set<string>();
  for (const subjectDir of fs.readdirSync(TOPICS_DIR)) {
    const subjectPath = path.join(TOPICS_DIR, subjectDir);
    for (const file of fs.readdirSync(subjectPath).filter((name) => name.endsWith('.json') && name !== ORDER_FILE)) {
      const topic = topicSchema.parse(JSON.parse(fs.readFileSync(path.join(subjectPath, file), 'utf8')));
      knownTopicIds.add(topic.id);
    }
  }
  return knownTopicIds;
}

// Phase 4: free-response practice sets in data/papers/<courseId>/<set-id>.json.
function validatePapers() {
  if (!fs.existsSync(PAPERS_DIR)) return;
  const knownTopicIds = loadKnownTopicIds();

  const courseDirs = fs.readdirSync(PAPERS_DIR).filter((name) => {
    const full = path.join(PAPERS_DIR, name);
    return fs.statSync(full).isDirectory();
  });

  for (const courseDir of courseDirs) {
    const dirPath = path.join(PAPERS_DIR, courseDir);
    const files = fs.readdirSync(dirPath).filter((f) => f.endsWith('.json'));

    for (const file of files) {
      const filePath = path.join(dirPath, file);
      const raw = fs.readFileSync(filePath, 'utf8');
      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch (err) {
        recordFailure(filePath, err);
        continue;
      }

      const result = paperSchema.safeParse(parsed);
      if (!result.success) {
        const errors = result.error.issues.map(
          (issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`
        );
        failures.push({ file: relative(filePath), errors });
        continue;
      }

      const paper = result.data;
      const errors: string[] = [];
      const controlHits = checkControlChars(parsed);
      if (controlHits.length > 0) {
        errors.push(...controlHits.slice(0, 5));
      }
      // Exactly 20 marks per set (docs/CONTENT_STYLE.md "Practice papers") — the
      // math-igcse-set-2 defect class: 21 shipped because nothing enforced it.
      const totalMarks = paper.questions.reduce((sum, q) => sum + q.marks, 0);
      if (totalMarks !== 20) {
        errors.push(`questions total ${totalMarks} marks — every practice set must total exactly 20`);
      }
      if (paper.courseId !== courseDir) {
        errors.push(`courseId "${paper.courseId}" does not match folder "${courseDir}"`);
      }
      if (!COURSES.some((c) => c.id === paper.courseId)) {
        errors.push(`courseId "${paper.courseId}" is not a known course (see src/lib/courses.ts)`);
      }
      if (!paper.id.startsWith(`${paper.courseId}-`)) {
        errors.push(`paper id "${paper.id}" should start with its courseId "${paper.courseId}-"`);
      }
      // Non-calculator policy (Phase 3 user decision): no calc-tagged FR questions.
      const calcTagged = paper.questions.filter((q) => q.calculator);
      if (calcTagged.length > 0) {
        errors.push(`${calcTagged.length} question(s) tagged calculator:true — papers are non-calculator for now`);
      }
      // Markscheme point type prefixes (docs/CONTENT_STYLE.md "Practice papers").
      const badPrefixes = checkMarkschemePrefixes(paper);
      if (badPrefixes.length > 0) {
        errors.push(...badPrefixes.slice(0, 5));
      }
      errors.push(...checkPaperTopicIds(paper, knownTopicIds));

      if (errors.length > 0) {
        failures.push({ file: relative(filePath), errors });
      } else {
        console.log(`✓ ${relative(filePath)}`);
      }
    }
  }
}

function validateCustomTestBanks() {
  if (!fs.existsSync(CUSTOM_TESTS_DIR)) return;
  const knownTopicIds = loadKnownTopicIds();

  for (const file of fs.readdirSync(CUSTOM_TESTS_DIR).filter((name) => name.endsWith('.json'))) {
    const filePath = path.join(CUSTOM_TESTS_DIR, file);
    let parsed: unknown;
    try {
      parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
      recordFailure(filePath, err);
      continue;
    }
    const result = customTestBankSchema.safeParse(parsed);
    if (!result.success) {
      failures.push({
        file: relative(filePath),
        errors: result.error.issues.map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`),
      });
      continue;
    }

    const bank = result.data;
    const errors = [
      ...checkControlChars(parsed).slice(0, 5),
      ...checkMarkschemePrefixes(bank).slice(0, 5),
      ...checkCustomTestBank(bank, knownTopicIds),
    ];
    if (!COURSES.some((course) => course.id === bank.courseId)) {
      errors.push(`courseId "${bank.courseId}" is not a known course (see src/lib/courses.ts)`);
    }
    if (file !== `${bank.courseId}.json`) {
      errors.push(`file name "${file}" does not match courseId "${bank.courseId}"`);
    }
    if (!bank.id.startsWith(`${bank.courseId}-`)) {
      errors.push(`bank id "${bank.id}" should start with its courseId "${bank.courseId}-"`);
    }
    const calcTagged = bank.questions.filter((question) => question.calculator);
    if (calcTagged.length > 0) {
      errors.push(`${calcTagged.length} question(s) tagged calculator:true — custom-exam questions are non-calculator`);
    }

    if (errors.length > 0) failures.push({ file: relative(filePath), errors });
    else console.log(`✓ ${relative(filePath)}`);
  }
}

function main() {
  console.log('Validating content...\n');
  validateSubjects();
  validateTopics();
  validatePapers();
  validateCustomTestBanks();

  if (failures.length > 0) {
    console.error(`\n${failures.length} file(s) failed validation:\n`);
    for (const failure of failures) {
      console.error(`  ✗ ${failure.file}`);
      for (const error of failure.errors) {
        console.error(`      - ${error}`);
      }
    }
    process.exit(1);
  }

  console.log('\nAll content files passed validation.');
}

if (require.main === module) {
  main();
}
