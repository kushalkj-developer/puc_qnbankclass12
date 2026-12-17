import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post('/api/solve', async (req: Request, res: Response) => {
  const { prompt, marks, chapterTitle } = req.body as {
    prompt?: string;
    marks?: number;
    chapterTitle?: string;
  };

  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    res.status(400).json({ error: 'Question prompt is required.' });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Gemini API key is not configured. Use the external AI buttons (Google AI Mode, Gemini, or ChatGPT) or configure GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');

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

  try {
    const stream = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: prompt,
      system_instruction: systemInstruction,
      stream: true,
      store: false,
    });

    for await (const event of stream) {
      if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
        res.write(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate solution.';
    res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
    res.end();
  }
});

async function startServer() {
  if (!isProduction) {
    if (!process.env.DISABLE_HMR) {
      process.env.DISABLE_HMR = 'true';
    }
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      plugins: hmrDisabled
        ? [
            {
              name: 'disable-hmr-client-ws',
              enforce: 'post',
              transform(code, id) {
                if (id.includes('@vite/client') || id.endsWith('/client/client.mjs')) {
                  return code.replace(
                    /let wsTransport = createWebSocketModuleRunnerTransport\(\{[\s\S]*?pingInterval: hmrTimeout\s*\}\);/,
                    'let wsTransport = { connect: async () => {}, disconnect: async () => {}, send: async () => {} };'
                  );
                }
              },
            },
          ]
        : [],
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : undefined,
        ws: hmrDisabled ? false : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PUC Prep server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
