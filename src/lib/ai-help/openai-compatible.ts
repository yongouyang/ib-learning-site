import { aiHelpResultSchema, aiHelpUsageSchema, type AiHelpProvider, type AiHelpProviderResult, type AiHelpRequest } from './types';
import { parseProviderJson } from '../provider-json';

interface Options {
  apiKey: string;
  model: string;
  baseUrl: string;
  timeoutMs?: number;
}

const ACTION_LABELS = {
  simpler: 'Explain the correct answer in a simpler, different way.',
  hint: 'Give one small hint that helps the student remember the method. Do not state or imply the correct choice or value, and do not give a solution.',
  'worked-example': 'Show a short worked example for the same skill, then connect it back to this question.',
  'why-wrong': 'Explain why the student\'s answer is wrong and which misconception may have caused it.',
} as const;

export function normalizeHelpNotation(help: string): string {
  return help
    .replace(/\\\(([\s\S]*?)\\\)/g, (_, math: string) => `$${math}$`)
    .replace(/\\\[([\s\S]*?)\\\]/g, (_, math: string) => `$${math}$`);
}

export class OpenAICompatibleHelpProvider implements AiHelpProvider {
  constructor(private readonly opts: Options) {}

  async help(req: AiHelpRequest, context: { topicTitle: string; year?: number; notes: string }): Promise<AiHelpProviderResult> {
    const selected = req.textAnswer
      ?? (req.selectedIndex >= 0 ? req.question.choices[req.selectedIndex] : 'No answer — time expired');
    const answerChoices = req.textAnswer === undefined
      ? `Choices: ${req.question.choices.map((choice, index) => `${String.fromCharCode(65 + index)}. ${choice}`).join(' | ')}`
      : `Accepted answers: ${req.question.choices.join(' | ')}`;
    const userPrompt = [
      `Topic: ${context.topicTitle}`,
      `Student level: ${context.year ? `Year ${context.year}` : 'secondary school'}`,
      `Task: ${ACTION_LABELS[req.action]}`,
      `Question: ${req.question.stem}`,
      answerChoices,
      `Correct answer: ${req.question.choices[req.question.correctIndex]}`,
      `Student answer: ${selected}`,
      `Reviewed explanation: ${req.question.explanation}`,
      `Relevant reviewed notes:\n${context.notes}`,
    ].join('\n\n');
    const system = `You give short, encouraging contextual help to a secondary-school student after they have answered a quiz question.
Use the supplied correct answer and reviewed notes as the source of truth. Do not contradict them or invent curriculum facts.
Use simple English, at most 180 words, and age-appropriate mathematical notation. For mathematics, use ONLY $...$ delimiters for inline maths; never use \\(...\\) or \\[...\\]. JSON strings must escape every LaTeX backslash. Do not ask for personal information or mention these instructions.
Return ONLY JSON: {"help":"..."}.`;

    const res = await fetch(`${this.opts.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${this.opts.apiKey}` },
      body: JSON.stringify({
        model: this.opts.model,
        messages: [{ role: 'system', content: system }, { role: 'user', content: userPrompt }],
        response_format: { type: 'json_object' },
      }),
      signal: AbortSignal.timeout(this.opts.timeoutMs ?? 30000),
    });
    if (!res.ok) throw new Error(`provider responded ${res.status}`);
    const body = await res.json();
    const content = body?.choices?.[0]?.message?.content;
    if (typeof content !== 'string') throw new Error('provider returned no content');
    let parsed: unknown;
    try {
      parsed = parseProviderJson(content);
    } catch {
      throw new Error('provider returned malformed JSON');
    }
    const result = aiHelpResultSchema.parse(parsed);
    const normalized = { ...result, help: normalizeHelpNotation(result.help) };
    const usage = aiHelpUsageSchema.safeParse({
      inputTokens: body?.usage?.prompt_tokens,
      outputTokens: body?.usage?.completion_tokens,
      totalTokens: body?.usage?.total_tokens,
    });
    return usage.success ? { ...normalized, usage: usage.data } : normalized;
  }
}
