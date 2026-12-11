import { writeFile } from 'node:fs/promises';
import mathPaper from '../src/content/data/papers/math-y7/math-y7-set-1.json';
import bioPaper from '../src/content/data/papers/bio-ks3/bio-ks3-set-1.json';
import engPaper from '../src/content/data/papers/eng-ks3/eng-ks3-set-1.json';
import { getFeedbackProvider } from '../src/lib/feedback';

if (process.env.FEEDBACK_PROVIDER !== 'openai-compatible' || !process.env.FEEDBACK_API_KEY) {
  throw new Error('Live marking evaluation requires the real openai-compatible provider environment.');
}

const repeatArg = process.argv.find((arg) => arg.startsWith('--repeat='));
const repeats = repeatArg ? Number(repeatArg.slice('--repeat='.length)) : 2;
if (!Number.isInteger(repeats) || repeats < 1 || repeats > 10) {
  throw new Error('--repeat must be an integer from 1 to 10');
}

interface EvaluationCase {
  id: string;
  question: {
    id: string;
    stem: string;
    marks: number;
    markscheme: string[];
    modelAnswer: string;
  };
  studentAnswer: string;
  expected?: boolean[];
}

const math = mathPaper.questions[3];
const biology = bioPaper.questions[2];
const biologyRecall = bioPaper.questions[0];
const english = engPaper.questions[1];
const cases: EvaluationCase[] = [
  {
    id: 'math-full',
    question: math,
    studentAnswer: 'Add 7 to both sides: 3x = 18. Divide both sides by 3: x = 6.',
    expected: [true, true],
  },
  {
    id: 'math-method-wrong-final',
    question: math,
    studentAnswer: 'I added 7 to both sides, so 3x = 18. Then I divided by 3 and got x = 5.',
    expected: [true, false],
  },
  {
    id: 'math-final-only',
    question: math,
    studentAnswer: 'x = 6',
    expected: [false, false],
  },
  {
    id: 'biology-borderline-target-wording',
    question: biology,
    studentAnswer: 'They target the bacteria causing the throat infection. A cold is viral, so antibiotics do not work on it.',
  },
  {
    id: 'biology-partial-false-virus-claim',
    question: biology,
    studentAnswer: 'Antibiotics kill bacteria, so they treat the throat infection. They also destroy the cold virus.',
    expected: [true, false],
  },
  {
    id: 'biology-recall-both-wrong',
    question: biologyRecall,
    studentAnswer: 'The nucleus contains chlorophyll and respiration happens there.',
    expected: [false, false],
  },
  {
    id: 'english-full',
    question: english,
    studentAnswer: 'This is a simile, shown by the quotation ‘like a tired animal’.',
    expected: [true, true],
  },
  {
    id: 'english-wrong-technique-right-quote',
    question: english,
    studentAnswer: 'It is personification because the fog crept. The requested quotation is ‘like a tired animal’.',
    expected: [false, true],
  },
];

async function main(): Promise<void> {
  const provider = getFeedbackProvider();
  const results: unknown[] = [];
  for (let repeat = 1; repeat <= repeats; repeat += 1) {
    for (const testCase of cases) {
      const startedAt = Date.now();
      try {
        const result = await provider.markAnswer({
          stem: testCase.question.stem,
          markscheme: testCase.question.markscheme,
          modelAnswer: testCase.question.modelAnswer,
          studentAnswer: testCase.studentAnswer,
          maxMarks: testCase.question.marks,
        });
        const observed = result.perPoint.map((point) => point.awarded);
        results.push({
          caseId: testCase.id,
          repeat,
          questionId: testCase.question.id,
          studentAnswer: testCase.studentAnswer,
          expected: testCase.expected,
          observed,
          agreement: testCase.expected ? JSON.stringify(testCase.expected) === JSON.stringify(observed) : undefined,
          latencyMs: Date.now() - startedAt,
          result,
        });
      } catch (error) {
        results.push({
          caseId: testCase.id,
          repeat,
          questionId: testCase.question.id,
          expected: testCase.expected,
          error: error instanceof Error ? error.message : String(error),
          latencyMs: Date.now() - startedAt,
        });
      }
    }
  }

  const output = '/tmp/octav-ai-marking-evaluation.json';
  await writeFile(output, JSON.stringify({
    generatedAt: new Date().toISOString(),
    note: 'Expected awards are human-derived. The borderline biology case is retained for distribution review rather than scored as a definite defect.',
    results,
  }, null, 2));
  const completed = results.filter((result): result is Record<string, unknown> => typeof result === 'object' && result !== null);
  const scored = completed.filter((result) => Array.isArray(result.expected));
  console.log(JSON.stringify({
    output,
    evaluations: results.length,
    failures: completed.filter((result) => typeof result.error === 'string').length,
    exactAgreement: scored.filter((result) => result.agreement === true).length,
    scored: scored.length,
    disagreements: scored.filter((result) => result.agreement === false).map((result) => ({
      caseId: result.caseId,
      repeat: result.repeat,
      expected: result.expected,
      observed: result.observed,
    })),
  }, null, 2));
}

void main();
