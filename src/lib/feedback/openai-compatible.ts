import { enforceMarkDependencies, markResultSchema, type FeedbackProvider, type MarkRequest, type MarkResult } from './types';
import { parseProviderJson } from '../provider-json';

interface OpenAICompatibleOptions {
  apiKey: string;
  model: string;
  baseUrl: string;
  timeoutMs?: number;
}

const SYSTEM_PROMPT = `You are a strict but fair exam marker for a student learning platform. You mark a student's free-response answer against a markscheme.

Rules:
- Award each markscheme point INDEPENDENTLY — one point per array entry, in the same order.
- Points prefixed M (method) require the correct method/approach to be SHOWN in the student's answer. Never infer an unwritten method from a correct final answer.
- Points prefixed A (accuracy) require a correct final value AND the nearest preceding M point must be awarded. If that method is absent or not awarded, the A point must not be awarded.
- Points prefixed B are independent facts/content points.
- Judge the student's answer, not its presentation. Ignore spelling/grammar unless the meaning is unclear.
- For each point, give a one-sentence comment (max 280 chars) explaining the award decision.
- End with brief overall feedback (max 1000 chars): what was good, what to revise.
- Respond ONLY with a JSON object of this exact shape, no prose around it. The response MUST begin exactly with {"perPoint":[ and MUST preserve that complete key and opening bracket:
{"perPoint":[{"point":"<the markscheme point>","awarded":true,"comment":"..."}],"feedback":"..."}
Do not include a "marks" field — it is computed server-side.`;

// OpenAI-compatible chat-completions provider (Moonshot/Kimi, OpenAI, …) via
// plain fetch — no SDK, small bundle, small cold start.
export class OpenAICompatibleProvider implements FeedbackProvider {
  constructor(private readonly opts: OpenAICompatibleOptions) {}

  async markAnswer(req: MarkRequest): Promise<MarkResult> {
    const userPrompt = [
      `Question: ${req.stem}`,
      ``,
      `Markscheme (${req.maxMarks} marks, one point each):`,
      ...req.markscheme.map((p, i) => `${i + 1}. ${p}`),
      ``,
      `Model answer: ${req.modelAnswer}`,
      ``,
      `Student's answer: ${req.studentAnswer}`,
    ].join('\n');

    const first = await this.chat([
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ]);

    const parsed = this.parse(first);
    if (parsed) return parsed;

    // One retry with a nudge, then give up (route maps the throw to 502).
    const retry = await this.chat([
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
      { role: 'assistant', content: first },
      { role: 'user', content: 'Return the marking ONLY as the JSON object described, no other text.' },
    ]);
    const retried = this.parse(retry);
    if (!retried) {
      throw new Error('provider returned malformed JSON twice');
    }
    return retried;
  }

  private parse(content: string): MarkResult | null {
    try {
      const trimmed = content.trim();
      const repairable = trimmed.startsWith('{"point":') ? `{"perPoint":[${trimmed}` : trimmed;
      const json = parseProviderJson(repairable) as Record<string, unknown>;
      const result = markResultSchema.safeParse({ marks: 0, ...json });
      return result.success ? enforceMarkDependencies(result.data) : null;
    } catch {
      return null;
    }
  }

  private async chat(messages: { role: string; content: string }[]): Promise<string> {
    const res = await fetch(`${this.opts.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.opts.apiKey}`,
      },
      body: JSON.stringify({
        model: this.opts.model,
        messages,
        // No temperature: Kimi k2 reasoning models reject any value but 1 —
        // omitting it lets each provider apply its own default.
        response_format: { type: 'json_object' },
      }),
      signal: AbortSignal.timeout(this.opts.timeoutMs ?? 30000),
    });
    if (!res.ok) {
      throw new Error(`provider responded ${res.status}`);
    }
    const json = await res.json();
    const content = json?.choices?.[0]?.message?.content;
    if (typeof content !== 'string' || content.length === 0) {
      throw new Error('provider returned no content');
    }
    return content;
  }
}
