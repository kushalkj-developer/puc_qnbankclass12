import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { MathQuestion } from '../types';
import {
  buildKseabLatexPrompt,
  buildKseabPrompt,
  getExternalAiUrls,
} from '../utils/kseabPrompt';
import { MathText, SolutionMarkdownMath } from './MathText';

interface SolutionDrawerProps {
  question: MathQuestion | null;
  chapterTitle: string;
  onClose: () => void;
  onCopySuccess: (message: string) => void;
}

export const SolutionDrawer: React.FC<SolutionDrawerProps> = ({
  question,
  chapterTitle,
  onClose,
  onCopySuccess,
}) => {
  const [solutionText, setSolutionText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const plainPrompt = question ? buildKseabPrompt(question, chapterTitle) : '';
  const latexPrompt = question ? buildKseabLatexPrompt(question, chapterTitle) : '';
  const externalUrls = getExternalAiUrls(plainPrompt);

  const fetchSolution = useCallback(
    async (q: MathQuestion, chTitle: string) => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setErrorMsg(null);
      setSolutionText('');

      try {
        const res = await fetch('/api/solve', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: buildKseabLatexPrompt(q, chTitle),
            marks: q.marks,
            chapterTitle: chTitle,
          }),
          signal: controller.signal,
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || `Unable to load AI solution (HTTP ${res.status}).`);
        }

        const reader = res.body?.getReader();
        if (!reader) {
          throw new Error('Streaming response unavailable.');
        }

        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split('\n\n');
          buffer = lines.pop() ?? '';

          for (const chunk of lines) {
            const trimmed = chunk.trim();
            if (!trimmed.startsWith('data:')) continue;
            const jsonStr = trimmed.slice(5).trim();
            if (!jsonStr) continue;

            try {
              const payload = JSON.parse(jsonStr) as {
                text?: string;
                done?: boolean;
                error?: string;
              };
              if (payload.error) {
                throw new Error(payload.error);
              }
              if (payload.text) {
                setSolutionText((prev) => prev + payload.text);
              }
            } catch (parseErr) {
              if (parseErr instanceof Error && parseErr.message !== 'Unexpected end of JSON input') {
                throw parseErr;
              }
            }
          }
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        const msg =
          err instanceof Error
            ? err.message
            : 'Offline or server unavailable. Launch Google AI Mode, Gemini, or ChatGPT below.';
        setErrorMsg(msg);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (question) {
      fetchSolution(question, chapterTitle);
    }
    return () => {
      abortRef.current?.abort();
    };
  }, [question, chapterTitle, fetchSolution]);

  if (!question) return null;

  const handleCopyPrompt = async (message = 'KSEAB prompt copied to clipboard!') => {
    try {
      await navigator.clipboard.writeText(plainPrompt);
      setCopiedPrompt(true);
      onCopySuccess(message);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      onCopySuccess('Select and copy the prompt below.');
      setShowPrompt(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solution-drawer-title"
    >
      <div className="w-full max-w-2xl h-full bg-[var(--surface)] border-l border-[var(--border)] flex flex-col shadow-2xl">
        {/* Top bar */}
        <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-code text-[var(--ink-muted)]">
              <span>{question.paperCode}</span>
              <span aria-hidden="true">·</span>
              <span>{question.paperQRef}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[var(--accent)]">
                {question.marks} {question.marks === 1 ? 'Mark' : 'Marks'} KSEAB Scheme
              </span>
            </div>
            <h2
              id="solution-drawer-title"
              className="mt-0.5 text-base sm:text-lg font-bold text-[var(--ink)] truncate"
            >
              {chapterTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer shrink-0"
            aria-label="Close solution screen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {/* Question recap */}
          <div className="rounded-xl bg-[var(--surface-muted)]/60 border border-[var(--border)] p-4">
            <div className="text-xs font-semibold text-[var(--ink-muted)] mb-1.5">
              Question
            </div>
            <div className="text-[15px] leading-relaxed text-[var(--ink)]">
              <MathText text={question.promptLatex} />
            </div>
            {question.options && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[var(--ink)]">
                {question.options.map((opt) => (
                  <div key={opt.label} className="flex items-baseline gap-1.5">
                    <span className="font-code font-semibold text-[var(--accent)]">
                      ({opt.label})
                    </span>
                    <MathText text={opt.text} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Open in External AI Models */}
          <div className="rounded-xl border border-[var(--border)] p-4 bg-[var(--bg)]/50">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[var(--ink)]">
                  Open Directly in External AI (Full KSEAB {question.marks}M Prompt)
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Pre-fills Google AI Mode or ChatGPT, or copies prompt ready to paste in Gemini.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyPrompt()}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedPrompt ? <Check className="w-3.5 h-3.5 text-[var(--success)]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPrompt ? 'Copied' : 'Copy Prompt'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={externalUrls.googleAiMode}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleCopyPrompt('Opening Google AI Mode (prompt also copied)')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                <span>Google AI Mode</span>
              </a>

              <a
                href={externalUrls.gemini}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleCopyPrompt('Prompt copied! Paste it into Gemini.')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                <span>Gemini (Auto-Copy)</span>
              </a>

              <a
                href={externalUrls.chatgpt}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleCopyPrompt('Opening ChatGPT with KSEAB prompt')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                <span>ChatGPT</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setShowPrompt((v) => !v)}
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              {showPrompt ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              <span>{showPrompt ? 'Hide generated prompt' : 'Preview generated KSEAB prompt'}</span>
            </button>

            {showPrompt && (
              <pre className="mt-2 p-3 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-xs font-code text-[var(--ink-muted)] whitespace-pre-wrap break-words max-h-48 overflow-y-auto">
                {latexPrompt}
              </pre>
            )}
          </div>

          {/* Instant In-App KSEAB AI Solution */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <h3 className="text-sm font-bold text-[var(--ink)]">
                  Step-by-Step KSEAB Full-Marks Solution
                </h3>
              </div>

              <button
                type="button"
                onClick={() => fetchSolution(question, chapterTitle)}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>{isLoading ? 'Solving...' : 'Regenerate'}</span>
              </button>
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] p-4 text-sm text-[var(--ink)]">
                <p className="font-semibold text-[var(--warning)]">In-app AI solver unavailable</p>
                <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">{errorMsg}</p>
              </div>
            )}

            {isLoading && !solutionText && !errorMsg && (
              <div className="space-y-3 py-4" aria-live="polite">
                <div className="h-4 w-2/3 rounded bg-[var(--surface-muted)] animate-pulse" />
                <div className="h-4 w-full rounded bg-[var(--surface-muted)] animate-pulse" />
                <div className="h-4 w-5/6 rounded bg-[var(--surface-muted)] animate-pulse" />
                <div className="h-4 w-3/4 rounded bg-[var(--surface-muted)] animate-pulse" />
              </div>
            )}

            {solutionText && (
              <div className="text-[var(--ink)]">
                <SolutionMarkdownMath content={solutionText} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
