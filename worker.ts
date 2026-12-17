import { GoogleGenAI } from '@google/genai';

interface WorkerEnv {
  GEMINI_API_KEY?: string;
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return Response.json({ ok: true });
    }

    if (url.pathname === '/api/solve' && request.method === 'POST') {
      let body: { prompt?: string; marks?: number; chapterTitle?: string };
      try {
        body = (await request.json()) as {
          prompt?: string;
          marks?: number;
          chapterTitle?: string;
        };
      } catch {
        return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 });
      }

      const { prompt, marks, chapterTitle } = body;
      if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
        return Response.json({ error: 'Question prompt is required.' }, { status: 400 });
      }

      const apiKey = env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return Response.json(
          {
            error:
              'Gemini API key is not configured. Use the external AI buttons (Google AI Mode, Gemini, or ChatGPT) or add GEMINI_API_KEY in Cloudflare Secrets.',
          },
          { status: 503 }
        );
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const systemInstruction = `You are an expert Karnataka II PUC Mathematics (Subject Code: 35) KSEAB Board Examiner and Tutor.
Your job is to write solutions strictly following the KSEAB Scheme of Evaluation so a student gets FULL MARKS (${marks ?? ''} Marks).

Formatting rules:
1. Use clean Markdown headings and bullet points.
2. Render EVERY mathematical expression, matrix, vector, integral, fraction, and symbol using LaTeX wrapped in $...$ (inline) or $$...$$ (display block). Never output broken unicode or plain ASCII fractions when LaTeX is clearer.
3. Explicitly include KSEAB step markers showing where marks are awarded (for example: **[1 Mark]**, **[Formula — 1 Mark]**, **[Final Answer — 1 Mark]**).
4. Structure the answer clearly:
   - **Given / Formula**
   - **Step-by-Step Solution (KSEAB Full-Marks Format)**
   - **Final Answer** (state exact option letter for MCQs, exact bracket value for Fill-in-the-Blanks, or boxed conclusion for 2M–6M).
5. Keep the explanation crisp, exam-ready, and focused on ${chapterTitle || 'II PUC Mathematics'}.`;

      const encoder = new TextEncoder();
      const readable = new ReadableStream({
        async start(controller) {
          try {
            const stream = await ai.interactions.create({
              model: 'gemini-4-hydrogen',
              input: prompt,
              system_instruction: systemInstruction,
              stream: true,
              store: false,
            });

            for await (const event of stream) {
              if (
                event.event_type === 'step.delta' &&
                event.delta.type === 'text' &&
                event.delta.text
              ) {
                controller.enqueue(
                  encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`)
                );
              }
            }

            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`));
          } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to generate solution.';
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ error: message })}\n\n`)
            );
          } finally {
            controller.close();
          }
        },
      });

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
