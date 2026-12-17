import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  Circle,
  ExternalLink,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { AiTarget, MathQuestion } from '../types';
import { buildKseabPrompt, getExternalAiUrls } from '../utils/kseabPrompt';
import { MathText } from './MathText';

interface QuestionCardProps {
  question: MathQuestion;
  indexNumber: number;
  chapterTitle: string;
  isSolved: boolean;
  isBookmarked: boolean;
  defaultAiTarget: AiTarget;
  onToggleSolved: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpenSolutionScreen: (question: MathQuestion) => void;
  onExternalLaunch: (question: MathQuestion, target: Exclude<AiTarget, 'in-app'>) => void;
}

const TARGET_CTA_LABELS: Record<AiTarget, string> = {
  'in-app': 'Get KSEAB Solution',
  'google-ai': 'Solve in Google AI Mode',
  gemini: 'Copy & Open Gemini',
  chatgpt: 'Solve in ChatGPT',
};

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  indexNumber,
  chapterTitle,
  isSolved,
  isBookmarked,
  defaultAiTarget,
  onToggleSolved,
  onToggleBookmark,
  onOpenSolutionScreen,
  onExternalLaunch,
}) => {
  const prompt = buildKseabPrompt(question, chapterTitle);
  const externalUrls = getExternalAiUrls(prompt);

  const renderPrimaryTrigger = () => {
    const label = `${TARGET_CTA_LABELS[defaultAiTarget]} (${question.marks}M)`;

    if (defaultAiTarget === 'in-app') {
      return (
        <button
          type="button"
          onClick={() => onOpenSolutionScreen(question)}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{label}</span>
        </button>
      );
    }

    const href =
      defaultAiTarget === 'google-ai'
        ? externalUrls.googleAiMode
        : defaultAiTarget === 'chatgpt'
        ? externalUrls.chatgpt
        : externalUrls.gemini;

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onExternalLaunch(question, defaultAiTarget)}
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
      >
        <ExternalLink className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  };

  return (
    <article
      className={`rounded-2xl border bg-[var(--surface)] p-5 sm:p-6 transition-colors ${
        isSolved ? 'border-[var(--success)]/45' : 'border-[var(--border)]'
      }`}
    >
      {/* Clean unboxed metadata row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
        <div className="flex flex-wrap items-center gap-2 font-code tabular-nums">
          <span className="font-semibold text-[var(--ink)]">Q{indexNumber}</span>
          <span aria-hidden="true">·</span>
          <span>{question.paperCode}</span>
          <span aria-hidden="true">·</span>
          <span>{question.paperQRef}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[var(--accent)]">
            {question.marks} {question.marks === 1 ? 'Mark' : 'Marks'} ({question.questionType})
          </span>
        </div>

        <div className="text-xs text-[var(--ink-muted)] truncate max-w-full sm:max-w-[320px]">
          Ch {question.chapterId} · Topic {question.topicId}
        </div>
      </div>

      {/* Question text with KaTeX */}
      <div className="mt-3 text-[15px] sm:text-base leading-relaxed text-[var(--ink)]">
        <MathText text={question.promptLatex} />
      </div>

      {/* MCQ Options */}
      {question.options && question.options.length > 0 && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {question.options.map((opt) => (
            <div
              key={opt.label}
              className="flex items-baseline gap-2.5 rounded-xl bg-[var(--surface-muted)]/70 border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
            >
              <span className="font-code font-semibold text-[var(--accent)] shrink-0">
                ({opt.label})
              </span>
              <span className="min-w-0 break-words">
                <MathText text={opt.text} />
              </span>
            </div>
          ))}
        </div>
      )}

      {/* FIB Bracket */}
      {question.fibBracket && question.fibBracket.length > 0 && (
        <div className="mt-3.5 text-xs sm:text-sm text-[var(--ink-muted)] bg-[var(--surface-muted)]/70 border border-[var(--border)] rounded-xl px-3.5 py-2.5">
          <span className="font-semibold text-[var(--ink)]">Bracket Choices: </span>
          <span className="font-code tabular-nums">({question.fibBracket.join(', ')})</span>
        </div>
      )}

      {/* Action Footer */}
      <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleSolved(question.id)}
            aria-pressed={isSolved}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSolved
                ? 'bg-[var(--success-soft)] border-[var(--success)]/40 text-[var(--success)]'
                : 'bg-transparent border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            {isSolved ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <Circle className="w-4 h-4 shrink-0" />
            )}
            <span>{isSolved ? 'Solved' : 'Mark Solved'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(question.id)}
            aria-pressed={isBookmarked}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isBookmarked
                ? 'bg-[var(--accent-soft)] border-[var(--accent)]/40 text-[var(--accent)]'
                : 'bg-transparent border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <Bookmark className={`w-4 h-4 shrink-0 ${isBookmarked ? 'fill-current' : ''}`} />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {defaultAiTarget !== 'in-app' && (
            <button
              type="button"
              onClick={() => onOpenSolutionScreen(question)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Open instant AI screen or switch AI model"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>AI Options</span>
            </button>
          )}
          {renderPrimaryTrigger()}
        </div>
      </div>
    </article>
  );
};
