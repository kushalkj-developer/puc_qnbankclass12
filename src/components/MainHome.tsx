import React from 'react';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  FileStack,
  History,
  Palette,
} from 'lucide-react';
import { ThemeMode } from '../types';

interface MainHomeProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  solvedCount: number;
  bookmarkedCount: number;
  totalMathQuestions: number;
  pyqPaperCount: number;
  pyqQuestionCount: number;
  onOpenModelPapers: () => void;
  onOpenPyq: () => void;
  onOpenMathematics: () => void;
}

export const MainHome: React.FC<MainHomeProps> = ({
  theme,
  onChangeTheme,
  solvedCount,
  bookmarkedCount,
  totalMathQuestions,
  pyqPaperCount,
  pyqQuestionCount,
  onOpenModelPapers,
  onOpenPyq,
  onOpenMathematics,
}) => {
  const combinedTotal = totalMathQuestions + pyqQuestionCount;

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Main Hero */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-code font-semibold text-[var(--accent)]">
              Karnataka II PUC · KSEAB Exam Companion
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] text-balance leading-[1.15]">
              Model Papers &amp; Previous Year Questions in One Study Hub
            </h1>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-xl">
              Choose between official KSEAB Model Question Papers with 1-tap AI solutions and 2026 Previous Year Question Papers (PYQ) paired with their exact official Scheme of Evaluation answers.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenMathematics}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Practice Maths (35) Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              {/* Theme Switcher */}
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)]"
                role="group"
                aria-label="Study theme selector"
              >
                <span className="px-2 text-xs text-[var(--ink-muted)] hidden sm:inline-flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5" />
                  <span>Theme:</span>
                </span>
                {(
                  [
                    { id: 'notebook', label: 'Notebook' },
                    { id: 'dark', label: 'Dark Focus' },
                    { id: 'campus', label: 'Warm Campus' },
                  ] as { id: ThemeMode; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeTheme(item.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      theme === item.id
                        ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Student Progress Snapshot */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:w-[360px] shrink-0">
            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">Study Tracks</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--ink)] tabular-nums">
                2 Hubs
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">Model Papers &amp; PYQ</div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">Loaded Entries</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--ink)] tabular-nums">
                {combinedTotal}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)] tabular-nums">
                {totalMathQuestions} Model · {pyqQuestionCount} PYQ
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">Solved Progress</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--success)] tabular-nums">
                {solvedCount}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)] tabular-nums">
                of {combinedTotal} done
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">Saved Bookmarks</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--accent)] tabular-nums">
                {bookmarkedCount}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">Quick revision list</div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Sub-Homepages Selection */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">
            Choose Study Section
          </h2>
          <p className="text-sm text-[var(--ink-muted)] mt-0.5">
            Each section opens its own six-subject II PUC homepage with structured filters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Sub-Homepage 1: Model Question Papers */}
          <div className="rounded-3xl border border-[var(--accent)]/50 bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="w-13 h-13 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center shrink-0">
                  <FileStack className="w-6 h-6" />
                </div>
                <span className="text-xs font-code text-[var(--ink-muted)] tabular-nums">
                  Section 01 · 2025–26 &amp; 2026–27
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[var(--ink)]">
                  Model Question Papers
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                  Practice official KSEAB Model Question Papers 1–3 (2025–26) and 1–5 (2026–27) organized by subject, chapter, topic, and mark weightage.
                </p>
              </div>

              <div className="pt-2 border-t border-[var(--border)] space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-muted)]">Mathematics (Code 35)</span>
                  <span className="font-semibold text-[var(--success)] inline-flex items-center gap-1.5 tabular-nums">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{totalMathQuestions} Questions Ready</span>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-muted)]">Subjects Included</span>
                  <span className="font-medium text-[var(--ink)]">
                    Maths, Physics, Chem, CS, Eng, Kan
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-muted)]">Solution Engine</span>
                  <span className="font-medium text-[var(--ink)]">
                    1M–6M KSEAB Full-Marks Prompts
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenModelPapers}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Model Papers Hub</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={onOpenMathematics}
                className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookMarked className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <span>Direct to Maths (35)</span>
              </button>
            </div>
          </div>

          {/* Sub-Homepage 2: Previous Year Question Papers (PYQ) */}
          <div className="rounded-3xl border border-[var(--accent)]/50 bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between hover:border-[var(--accent)] transition-colors">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="w-13 h-13 rounded-2xl bg-[var(--ink)] text-[var(--surface)] flex items-center justify-center shrink-0">
                  <History className="w-6 h-6" />
                </div>
                <span className="text-xs font-code text-[var(--ink-muted)] tabular-nums">
                  Section 02 · 2026 Board Exam Archive
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[var(--ink)]">
                  Previous Year Question Papers (PYQ)
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                  Browse by Subject, Year, and Exam Paper. Mathematics (Code 35) includes 2026 Exam – 1 &amp; Exam – 2 question papers paired directly with their official KSEAB marking-scheme answers.
                </p>
              </div>

              <div className="pt-2 border-t border-[var(--border)] space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-muted)]">Mathematics (Code 35)</span>
                  <span className="font-semibold text-[var(--success)] inline-flex items-center gap-1.5 tabular-nums">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{pyqPaperCount} Official Papers ({pyqQuestionCount} Q&amp;A)</span>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-muted)]">2026 Papers Loaded</span>
                  <span className="font-medium text-[var(--ink)]">
                    Exam – 1 &amp; Exam – 2 (Apr–May)
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-muted)]">Answer Source</span>
                  <span className="font-medium text-[var(--ink)]">
                    Official PDF Scheme of Evaluation
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenPyq}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--ink)] text-[var(--surface)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open PYQ Hub</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
