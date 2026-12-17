import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Eye,
  EyeOff,
  FileText,
  Search,
  Sparkles,
} from 'lucide-react';
import { PyqAnswerStep, PyqPaper, PyqPart, PyqQuestion } from '../types';
import { MathText } from './MathText';
import { PyqFigure } from './PyqFigures';

interface PyqPaperViewerProps {
  paper: PyqPaper;
  solvedIds: Set<string>;
  bookmarkedIds: Set<string>;
  onToggleSolved: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpenSearchAi: (question: PyqQuestion, paper: PyqPaper) => void;
  onBackToPapers: () => void;
}

const PART_TABS: { id: 'ALL' | PyqPart; label: string }[] = [
  { id: 'ALL', label: 'All Parts' },
  { id: 'A', label: 'Part A (1M)' },
  { id: 'B', label: 'Part B (2M)' },
  { id: 'C', label: 'Part C (3M)' },
  { id: 'D', label: 'Part D (5M)' },
  { id: 'E', label: 'Part E (6M & 4M)' },
];

const AnswerStepsBlock: React.FC<{
  steps: PyqAnswerStep[];
  title?: string;
}> = ({ steps, title }) => {
  return (
    <div className="space-y-2.5">
      {title && (
        <div className="pt-2 text-xs font-code font-semibold uppercase tracking-wider text-[var(--accent)]">
          {title}
        </div>
      )}
      <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
          >
            <div className="flex-1 min-w-0 text-sm sm:text-[15px] leading-relaxed text-[var(--ink)]">
              <MathText text={step.contentLatex} />
              {step.figureId && <PyqFigure figureId={step.figureId} />}
              {step.table && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full max-w-sm border-collapse text-sm border border-[var(--border)] rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-[var(--surface-muted)]">
                        {step.table.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="border border-[var(--border)] px-3 py-2 text-left font-semibold text-[var(--ink)]"
                          >
                            <MathText text={header} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {step.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="bg-[var(--surface)]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="border border-[var(--border)] px-3 py-1.5 text-[var(--ink)] tabular-nums"
                            >
                              <MathText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div className="shrink-0 sm:text-right">
              <span className="text-xs font-code font-semibold text-[var(--success)] tabular-nums whitespace-nowrap">
                {step.marks} {step.marks === '1' ? 'Mark' : 'Marks'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PyqPaperViewer: React.FC<PyqPaperViewerProps> = ({
  paper,
  solvedIds,
  bookmarkedIds,
  onToggleSolved,
  onToggleBookmark,
  onOpenSearchAi,
  onBackToPapers,
}) => {
  const [selectedPart, setSelectedPart] = useState<'ALL' | PyqPart>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'solved' | 'bookmarked'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showInstructions, setShowInstructions] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());

  const paperStats = useMemo(() => {
    let solved = 0;
    let bookmarked = 0;
    for (const q of paper.questions) {
      if (solvedIds.has(q.id)) solved += 1;
      if (bookmarkedIds.has(q.id)) bookmarked += 1;
    }
    return { solved, bookmarked, total: paper.questions.length };
  }, [paper.questions, solvedIds, bookmarkedIds]);

  const filteredQuestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return paper.questions.filter((q) => {
      if (selectedPart !== 'ALL' && q.part !== selectedPart) return false;
      if (statusFilter === 'solved' && !solvedIds.has(q.id)) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedIds.has(q.id)) return false;
      if (query) {
        const hay = `${q.displayNumber} ${q.sectionLabel} ${q.promptLatex} ${
          q.options?.map((o) => o.text).join(' ') ?? ''
        } ${q.answerSteps.map((s) => s.contentLatex).join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [paper.questions, selectedPart, statusFilter, searchQuery, solvedIds, bookmarkedIds]);

  const allFilteredRevealed =
    filteredQuestions.length > 0 && filteredQuestions.every((q) => revealedIds.has(q.id));

  const toggleRevealOne = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleRevealAllFiltered = () => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (allFilteredRevealed) {
        for (const q of filteredQuestions) next.delete(q.id);
      } else {
        for (const q of filteredQuestions) next.add(q.id);
      }
      return next;
    });
  };

  const renderQuestionCard = (q: PyqQuestion) => {
    const isSolved = solvedIds.has(q.id);
    const isBookmarked = bookmarkedIds.has(q.id);
    const isAnswerOpen = revealedIds.has(q.id);

    return (
      <article
        key={q.id}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4"
      >
        {/* Top Metadata + Solved/Bookmark Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-code text-[var(--ink-muted)] tabular-nums">
            <span className="font-bold text-[var(--accent)]">Q{q.displayNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{q.sectionLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[var(--ink)]">
              {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSolved(q.id)}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isSolved
                  ? 'bg-[var(--success-soft)] border-[var(--success)]/40 text-[var(--success)]'
                  : 'border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
              }`}
              aria-pressed={isSolved}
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
              onClick={() => onToggleBookmark(q.id)}
              className={`inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)]/40 text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
              }`}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              aria-pressed={isBookmarked}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* FIB Bracket Banner when present */}
        {q.fibBracket && q.fibBracket.length > 0 && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/60 px-3.5 py-2 text-xs text-[var(--ink-muted)] flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[var(--ink)]">Bracket:</span>
            <span className="font-code text-[var(--ink)] tabular-nums">
              [{q.fibBracket.join(', ')}]
            </span>
          </div>
        )}

        {/* Question Prompt */}
        <div className="text-[15px] sm:text-base leading-relaxed text-[var(--ink)]">
          <MathText text={q.promptLatex} />
        </div>

        {/* MCQ Options */}
        {q.options && q.options.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {q.options.map((opt) => (
              <div
                key={opt.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/40 px-3.5 py-2.5 text-sm text-[var(--ink)] flex items-baseline gap-2.5"
              >
                <span className="font-code font-semibold text-[var(--ink-muted)] shrink-0">
                  {opt.label})
                </span>
                <div className="min-w-0 flex-1">
                  <MathText text={opt.text} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Action Row: 1st Official Answer, 2nd Search AI */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)]">
          <span className="text-xs text-[var(--ink-muted)]">
            Official KSEAB Scheme of Evaluation
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => toggleRevealOne(q.id)}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isAnswerOpen
                  ? 'border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] hover:opacity-90'
                  : 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
              }`}
              aria-expanded={isAnswerOpen}
            >
              {isAnswerOpen ? (
                <>
                  <EyeOff className="w-4 h-4 shrink-0" />
                  <span>Hide Official Answer</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>View Official Answer</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenSearchAi(q, paper)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Open in-web AI solution with Gemini, Google AI Mode & ChatGPT"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Search AI</span>
            </button>
          </div>
        </div>

        {/* Expanded Official PDF Answer */}
        {isAnswerOpen && (
          <div className="rounded-xl bg-[var(--surface-muted)]/50 border border-[var(--border)] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-code font-semibold text-[var(--success)]">
                Official Key · Q{q.displayNumber} ({q.marks} {q.marks === 1 ? 'Mark' : 'Marks'})
              </div>
            </div>

            <AnswerStepsBlock steps={q.answerSteps} />

            {q.alternateMethodSteps && q.alternateMethodSteps.length > 0 && (
              <AnswerStepsBlock
                steps={q.alternateMethodSteps}
                title="OR — Alternate Method (Official Key)"
              />
            )}

            {q.answerNote && (
              <p className="text-xs text-[var(--ink-muted)] pt-1">
                Note: <MathText text={q.answerNote} />
              </p>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Back Breadcrumb */}
      <div>
        <button
          type="button"
          onClick={onBackToPapers}
          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Back to {paper.year} Papers</span>
        </button>
      </div>

      {/* Paper Header Card */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-code font-semibold text-[var(--accent)] tabular-nums">
              {paper.paperCodeLabel} · Subject Code 35 · {paper.maxMarks} Max Marks
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)]">
              {paper.title}
            </h1>
            <p className="text-sm sm:text-base text-[var(--ink-muted)]">{paper.subtitle}</p>
          </div>

          {/* Paper Progress Stats */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] px-3.5 py-3 text-center">
              <div className="text-[11px] text-[var(--ink-muted)]">Questions</div>
              <div className="mt-0.5 text-lg sm:text-xl font-bold text-[var(--ink)] tabular-nums">
                {paperStats.total}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] px-3.5 py-3 text-center">
              <div className="text-[11px] text-[var(--ink-muted)]">Solved</div>
              <div className="mt-0.5 text-lg sm:text-xl font-bold text-[var(--success)] tabular-nums">
                {paperStats.solved}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] px-3.5 py-3 text-center">
              <div className="text-[11px] text-[var(--ink-muted)]">Saved</div>
              <div className="mt-0.5 text-lg sm:text-xl font-bold text-[var(--accent)] tabular-nums">
                {paperStats.bookmarked}
              </div>
            </div>
          </div>
        </div>

        {/* General Instructions Toggle */}
        <div className="border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => setShowInstructions((prev) => !prev)}
            className="inline-flex items-center gap-2 min-h-[38px] text-xs font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            aria-expanded={showInstructions}
          >
            <FileText className="w-4 h-4 text-[var(--accent)] shrink-0" />
            <span>Official Question Paper Instructions</span>
            {showInstructions ? (
              <ChevronUp className="w-4 h-4 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 shrink-0" />
            )}
          </button>

          {showInstructions && (
            <ul className="mt-3 space-y-1.5 rounded-xl bg-[var(--surface-muted)]/50 border border-[var(--border)] p-4 text-xs sm:text-sm text-[var(--ink-muted)]">
              {paper.instructions.map((inst, idx) => (
                <li key={idx} className="leading-relaxed">
                  {inst}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-4">
        {/* Part Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {PART_TABS.map((tab) => {
            const active = selectedPart === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedPart(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search + Status + Show All Answers */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question number, formula, or answer keyword..."
              className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/40 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-hidden focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | 'solved' | 'bookmarked')
              }
              aria-label="Filter by completion status"
              className="min-h-[44px] px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/40 text-xs sm:text-sm font-medium text-[var(--ink)] focus:outline-hidden focus:border-[var(--accent)] cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="solved">Solved Only</option>
              <option value="bookmarked">Bookmarked Only</option>
            </select>

            <button
              type="button"
              onClick={toggleRevealAllFiltered}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap cursor-pointer"
            >
              {allFilteredRevealed ? (
                <>
                  <EyeOff className="w-4 h-4 shrink-0" />
                  <span>Hide All Answers</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>Show All Answers</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="text-xs text-[var(--ink-muted)] tabular-nums">
          Showing {filteredQuestions.length} of {paper.questions.length} entries
        </div>
      </section>

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-2">
          <p className="text-base font-semibold text-[var(--ink)]">
            No matching questions found
          </p>
          <p className="text-sm text-[var(--ink-muted)]">
            Try switching back to All Parts or clearing your search filter.
          </p>
        </div>
      ) : (
        <div className="space-y-4">{filteredQuestions.map(renderQuestionCard)}</div>
      )}
    </div>
  );
};
