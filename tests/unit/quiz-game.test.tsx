import React from 'react';
import { describe, it, expect, vi, beforeAll, afterAll, beforeEach, type Mock } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuizGame from '@/components/QuizGame';
import { trackEvent } from '@/lib/analytics';
import type { Question } from '@/content/types';
import { gradeTargetLanguageAnswer } from '@/lib/language-quiz';

vi.mock('@/lib/analytics', () => ({ trackEvent: vi.fn() }));
vi.mock('next/navigation', () => ({ usePathname: () => '/quiz' }));

const motionPropKeys = new Set([
  'initial',
  'animate',
  'exit',
  'transition',
  'whileTap',
  'whileHover',
  'whileFocus',
  'whileDrag',
  'whileInView',
  'variants',
  'custom',
]);

function PlainElement({ tag, ...props }: { tag: string; [key: string]: unknown }) {
  const filtered: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!motionPropKeys.has(key)) {
      filtered[key] = value;
    }
  }
  return React.createElement(tag, filtered);
}

// Framer Motion animations don't run in jsdom; render plain elements instead.
vi.mock('framer-motion', () => ({
  motion: new Proxy({}, {
    get: (_, tag: string) => (props: object) => <PlainElement tag={tag} {...props} />,
  }) as unknown as typeof import('framer-motion')['motion'],
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const questions: Question[] = [
  {
    id: 'q1',
    stem: 'What is 2 + 2?',
    choices: ['3', '4', '5', '6'],
    correctIndex: 1,
    explanation: 'Two plus two equals four.',
  },
  {
    id: 'q2',
    stem: 'What is the capital of France?',
    choices: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctIndex: 2,
    explanation: 'Paris is the capital of France.',
  },
];

describe('QuizGame', () => {
  beforeAll(() => {
    // Freeze shuffle so the first question in the array is always shown first.
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
  });

  afterAll(() => {
    vi.restoreAllMocks();
  });

  it('renders the question and Lucide icons', () => {
    render(<QuizGame questions={questions} backHref="/back" onComplete={vi.fn()} />);

    expect(screen.getByRole('heading', { name: /What is 2 \+ 2\?/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back/i }).querySelector('svg')).toBeInTheDocument();
  });

  it('uses a supplied accessible title for the practice page', () => {
    render(<QuizGame questions={questions} backHref="/back" onComplete={vi.fn()} accessibleTitle="Vocabulary Quiz: Animals" />);

    expect(screen.getByRole('heading', { level: 1, name: 'Vocabulary Quiz: Animals' })).toBeInTheDocument();
  });

  it('shows the timer and clock icon when enabled', () => {
    render(<QuizGame questions={questions} backHref="/back" onComplete={vi.fn()} enableTimer timerSeconds={30} />);

    expect(screen.getByText(/Time remaining/i)).toBeInTheDocument();
    expect(screen.getByText('30s')).toBeInTheDocument();
  });

  it('moves to the next question after selecting an answer', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();

    render(<QuizGame questions={questions} backHref="/back" onComplete={onComplete} />);

    const choices = screen.getAllByRole('button');
    // Choice B (index 1) is the correct answer for the first question.
    await user.click(choices[1]);
    expect(screen.getByText('Correct!')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Next Question/i }));
    expect(screen.getByRole('heading', { name: /capital of France/i })).toBeInTheDocument();
  });

  it('calls onComplete after the final question', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();

    render(<QuizGame questions={questions} backHref="/back" onComplete={onComplete} />);

    const firstQuestionChoices = screen.getAllByRole('button');
    await user.click(firstQuestionChoices[1]);
    await user.click(screen.getByRole('button', { name: /Next Question/i }));

    const secondQuestionChoices = screen.getAllByRole('button');
    await user.click(secondQuestionChoices[2]);
    await user.click(screen.getByRole('button', { name: /See Results/i }));

    expect(onComplete).toHaveBeenCalledWith(2, 2);
    expect(screen.getByRole('heading', { name: /Quiz Complete!/i })).toBeInTheDocument();
  });

  it('shows difficulty and calculator badges when the question has tags', () => {
    const tagged: Question[] = [
      {
        id: 'q1',
        stem: 'Hard calculator question?',
        choices: ['A', 'B', 'C', 'D'],
        correctIndex: 0,
        explanation: 'Explanation.',
        difficulty: 'hard',
        calculator: true,
      },
    ];
    render(<QuizGame questions={tagged} backHref="/back" onComplete={vi.fn()} />);

    expect(screen.getByText('hard')).toBeInTheDocument();
    expect(screen.getByText('Calculator')).toBeInTheDocument();
  });

  it('renders no badges for untagged questions', () => {
    render(<QuizGame questions={questions} backHref="/back" onComplete={vi.fn()} />);

    expect(screen.queryByText('easy')).not.toBeInTheDocument();
    expect(screen.queryByText('medium')).not.toBeInTheDocument();
    expect(screen.queryByText('hard')).not.toBeInTheDocument();
    expect(screen.queryByText('Calculator')).not.toBeInTheDocument();
  });

  it('overall timer mode shows a single mm:ss countdown', () => {
    render(
      <QuizGame questions={questions} backHref="/back" onComplete={vi.fn()} enableTimer timerMode="overall" timerSeconds={1500} />
    );
    expect(screen.getByText(/Exam time remaining/i)).toBeInTheDocument();
    expect(screen.getByText('25:00')).toBeInTheDocument();
  });

  it('overall timer expiry auto-completes with unanswered questions incorrect', async () => {
    vi.useFakeTimers();
    try {
      const onComplete = vi.fn();
      const onQuestionResult = vi.fn();
      render(
        <QuizGame
          questions={questions}
          backHref="/back"
          onComplete={onComplete}
          onQuestionResult={onQuestionResult}
          enableTimer
          timerMode="overall"
          timerSeconds={3}
        />
      );

      // Answer the first question correctly (2 questions total).
      const choices = screen.getAllByRole('button');
      await React.act(async () => {
        choices[1].click();
      });

      // Let the 3-second countdown expire.
      await React.act(async () => {
        vi.advanceTimersByTime(3500);
      });

      expect(onComplete).toHaveBeenCalledWith(1, 2, true);
      expect(onQuestionResult).toHaveBeenCalledWith('q1', true, 1, 2, expect.objectContaining({ selectedIndex: 1 }));
      expect(onQuestionResult).toHaveBeenCalledWith('q2', false, 2, 2, expect.objectContaining({ selectedIndex: -1 }));
      expect(screen.getByRole('heading', { name: /Quiz Complete!/i })).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});


describe('QuizGame onNewSet', () => {
  async function completeQuiz(onComplete = vi.fn()) {
    const user = userEvent.setup();
    render(<QuizGame questions={questions} backHref="/back" onComplete={onComplete} onNewSet={onNewSetMock} />);
    await user.click(screen.getAllByRole('button')[1]); // correct answer for q1
    await user.click(screen.getByRole('button', { name: /Next Question/i }));
    await user.click(screen.getAllByRole('button')[2]); // correct answer for q2
    await user.click(screen.getByRole('button', { name: /See Results/i }));
    return user;
  }

  let onNewSetMock: Mock<() => void>;

  beforeEach(() => {
    onNewSetMock = vi.fn<() => void>();
  });

  it('shows "New Question Set" on the results screen when onNewSet is provided', async () => {
    const user = await completeQuiz();
    const button = screen.getByRole('button', { name: /New Question Set/i });
    expect(button).toBeInTheDocument();
    await user.click(button);
    expect(onNewSetMock).toHaveBeenCalledTimes(1);
  });

  it('keeps "Try Again" alongside it', async () => {
    await completeQuiz();
    expect(screen.getByRole('button', { name: /Try Again/i })).toBeInTheDocument();
  });

  it('omits the button when onNewSet is not provided', async () => {
    const user = userEvent.setup();
    render(<QuizGame questions={questions} backHref="/back" onComplete={vi.fn()} />);
    await user.click(screen.getAllByRole('button')[1]);
    await user.click(screen.getByRole('button', { name: /Next Question/i }));
    await user.click(screen.getAllByRole('button')[2]);
    await user.click(screen.getByRole('button', { name: /See Results/i }));
    expect(screen.queryByRole('button', { name: /New Question Set/i })).not.toBeInTheDocument();
  });
});


describe('QuizGame custom-test analytics', () => {
  it('attributes the first shuffled question and each answer to its source topic', async () => {
    const user = userEvent.setup();
    vi.mocked(trackEvent).mockClear();
    render(
      <QuizGame
        questions={[questions[0]]}
        backHref="/back"
        onComplete={vi.fn()}
        analytics={{ subjectId: 'math', topicId: 'custom-test', source: 'custom_test' }}
        getSourceTopicId={() => 'math-source-topic'}
      />
    );

    expect(trackEvent).toHaveBeenCalledWith('quiz_started', expect.objectContaining({
      topicId: 'custom-test', sourceTopicId: 'math-source-topic', kind: 'initial',
    }));
    await user.click(screen.getAllByRole('button')[0]);
    expect(trackEvent).toHaveBeenCalledWith('quiz_question_answered', expect.objectContaining({
      topicId: 'custom-test', sourceTopicId: 'math-source-topic', questionNumber: 1, correct: false,
    }));
  });
});


describe('QuizGame mistake review', () => {
  it('reviews the selected answer and retries only mistakes', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(<QuizGame questions={questions} backHref="/back" onComplete={onComplete} />);

    await user.click(screen.getAllByRole('button')[0]);
    await user.click(screen.getByRole('button', { name: /Next Question/i }));
    await user.click(screen.getAllByRole('button')[2]);
    await user.click(screen.getByRole('button', { name: /See Results/i }));

    await user.click(screen.getByRole('button', { name: /Review answers/i }));
    expect(screen.getAllByText('Your answer:')).toHaveLength(2);
    expect(screen.getByText('Correct answer:')).toBeInTheDocument();
    expect(screen.getByText('Two plus two equals four.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Retry mistakes \(1\)/i }));
    expect(screen.getByRole('heading', { name: /What is 2 \+ 2\?/i })).toBeInTheDocument();
    expect(screen.getByText('1/1')).toBeInTheDocument();
  });

  it('shows retry improvement and offers similar practice after every mistake is corrected', async () => {
    const user = userEvent.setup();
    const onSimilarQuestions = vi.fn();
    render(<QuizGame questions={[questions[0]]} backHref="/back" onComplete={vi.fn()} onSimilarQuestions={onSimilarQuestions} />);

    await user.click(screen.getAllByRole('button')[0]);
    await user.click(screen.getByRole('button', { name: /See Results/i }));
    await user.click(screen.getByRole('button', { name: /Retry mistakes \(1\)/i }));
    await user.click(screen.getAllByRole('button')[1]);
    await user.click(screen.getByRole('button', { name: /See Results/i }));

    expect(screen.getByRole('region', { name: 'Retry improvement' })).toHaveTextContent('You corrected 1 of 1 mistake');
    expect(screen.getByText('Correction rate 0% before → 100% this retry (+100 points)')).toBeInTheDocument();
    expect(screen.getByText('Next: practise similar questions to confirm these skills.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Practise similar questions/i }));
    expect(onSimilarQuestions).toHaveBeenCalledWith([questions[0]]);
  });

  it('directs learners to review and retry mistakes that remain', async () => {
    const user = userEvent.setup();
    render(<QuizGame questions={questions} backHref="/back" onComplete={vi.fn()} />);

    await user.click(screen.getAllByRole('button')[0]);
    await user.click(screen.getByRole('button', { name: /Next Question/i }));
    await user.click(screen.getAllByRole('button')[0]);
    await user.click(screen.getByRole('button', { name: /See Results/i }));
    await user.click(screen.getByRole('button', { name: /Retry mistakes \(2\)/i }));
    await user.click(screen.getAllByRole('button')[1]);
    await user.click(screen.getByRole('button', { name: /Next Question/i }));
    await user.click(screen.getAllByRole('button')[0]);
    await user.click(screen.getByRole('button', { name: /See Results/i }));

    expect(screen.getByText('Correction rate 0% before → 50% this retry (+50 points)')).toBeInTheDocument();
    expect(screen.getByText('Next: review the remaining answers below, then retry those mistakes.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry mistakes \(1\)/i })).toBeInTheDocument();
  });

  it('passes mistakes to the similar-question action', async () => {
    const user = userEvent.setup();
    const onSimilarQuestions = vi.fn();
    render(<QuizGame questions={[questions[0]]} backHref="/back" onComplete={vi.fn()} onSimilarQuestions={onSimilarQuestions} />);
    await user.click(screen.getAllByRole('button')[0]);
    await user.click(screen.getByRole('button', { name: /See Results/i }));
    await user.click(screen.getByRole('button', { name: /Practise similar questions/i }));
    expect(onSimilarQuestions).toHaveBeenCalledWith([questions[0]]);
  });

  it('reports the first related answer after AI help as its retry outcome', async () => {
    const user = userEvent.setup();
    vi.mocked(trackEvent).mockClear();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ help: 'Try regrouping the numbers.' }))));
    try {
      render(
        <QuizGame
          questions={[questions[0]]}
          backHref="/back"
          onComplete={vi.fn()}
          analytics={{ subjectId: 'math', topicId: 'math-addition', source: 'topic_page' }}
          getHelpContext={() => ({ subjectId: 'math', topicId: 'math-addition' })}
        />
      );
      await user.click(screen.getAllByRole('button')[0]);
      await user.click(screen.getByRole('button', { name: 'Explain differently' }));
      expect(await screen.findByText('Try regrouping the numbers.')).toBeInTheDocument();
      await user.click(screen.getByRole('button', { name: /See Results/i }));
      await user.click(screen.getByRole('button', { name: /Try Again/i }));
      await user.click(screen.getAllByRole('button')[1]);
      expect(trackEvent).toHaveBeenCalledWith('ai_help_retry_outcome', {
        action: 'simpler', subjectId: 'math', topicId: 'math-addition', correct: true,
      });
    } finally {
      vi.unstubAllGlobals();
    }
  });
});


describe('QuizGame typed answers', () => {
  const typedQuestion: Question = {
    id: 'typed-1',
    stem: 'What is “the dog” in German?',
    choices: ['der Hund'],
    correctIndex: 0,
    explanation: '**der Hund** — the dog',
  };

  it('awards a minor typo with a reminder and preserves the response for review', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const onQuestionResult = vi.fn();
    render(
      <QuizGame
        questions={[typedQuestion]}
        backHref="/back"
        answerMode="text"
        gradeTextAnswer={(answer, expectedAnswers) => gradeTargetLanguageAnswer(answer, expectedAnswers, 'de-DE')}
        onComplete={onComplete}
        onQuestionResult={onQuestionResult}
      />,
    );

    const input = screen.getByRole('textbox', { name: 'Type the full German word or phrase' });
    expect(screen.getByRole('button', { name: 'Check answer' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: /^A\./ })).not.toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'der Hun' } });
    expect(input).toHaveValue('der Hun');
    await user.click(screen.getByRole('button', { name: 'Check answer' }));

    expect(screen.getByText('Correct!')).toBeInTheDocument();
    expect(screen.getByText('Point awarded — check the spelling next time.')).toBeInTheDocument();
    expect(onQuestionResult).toHaveBeenCalledWith('typed-1', true, 1, 1, expect.objectContaining({ textAnswer: 'der Hun', answerMode: 'text' }));

    await user.click(screen.getByRole('button', { name: 'See Results' }));
    expect(onComplete).toHaveBeenCalledWith(1, 1);
    await user.click(screen.getByRole('button', { name: /Review answers/ }));
    expect(screen.getByText('Your answer:')).toBeInTheDocument();
    expect(screen.getByText('der Hun')).toBeInTheDocument();
    expect(screen.getByText('der Hund', { exact: false })).toBeInTheDocument();
  });

  it('rejects a wrong article without a spelling reminder', async () => {
    const user = userEvent.setup();
    render(
      <QuizGame
        questions={[typedQuestion]}
        backHref="/back"
        answerMode="text"
        gradeTextAnswer={(answer, expectedAnswers) => gradeTargetLanguageAnswer(answer, expectedAnswers, 'de-DE')}
        onComplete={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'die Hund' } });
    await user.click(screen.getByRole('button', { name: 'Check answer' }));

    expect(screen.getByText('Incorrect')).toBeInTheDocument();
    expect(screen.queryByText('Point awarded — check the spelling next time.')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'See Results' }));
    await user.click(screen.getByRole('button', { name: /Review answers/ }));
    expect(screen.getByText('Correct answer:').parentElement).not.toHaveTextContent(/Correct answer: A\./);
  });

  it('accepts Traditional Chinese and labels the input without showing choices', async () => {
    const user = userEvent.setup();
    const chineseQuestion: Question = {
      id: 'typed-zh-1',
      stem: 'What is “teacher” in Chinese?',
      choices: ['老师', '老師'],
      correctIndex: 0,
      explanation: '老师 lǎoshī means teacher.',
    };
    render(
      <QuizGame
        questions={[chineseQuestion]}
        backHref="/back"
        answerMode="text"
        speechLanguage="zh-CN"
        gradeTextAnswer={(answer, expectedAnswers) => gradeTargetLanguageAnswer(answer, expectedAnswers, 'zh-CN')}
        onComplete={vi.fn()}
      />,
    );

    const input = screen.getByRole('textbox', { name: 'Type your answer in Chinese characters' });
    expect(input).toHaveAttribute('lang', 'zh-CN');
    expect(screen.getByText('Simplified or Traditional Chinese is accepted. Use characters, not pinyin.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^A\./ })).not.toBeInTheDocument();

    fireEvent.change(input, { target: { value: ' 老師！ ' } });
    await user.click(screen.getByRole('button', { name: 'Check answer' }));
    expect(screen.getByText('Correct!')).toBeInTheDocument();
  });
});
