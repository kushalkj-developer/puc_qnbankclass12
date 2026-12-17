import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Code2,
  FlaskConical,
  Languages,
  Palette,
  X,
} from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { SubjectInfo, ThemeMode } from '../types';

interface SubjectsLandingProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  solvedCount: number;
  bookmarkedCount: number;
  totalMathQuestions: number;
  onBackToHome: () => void;
  onOpenMathematics: () => void;
}

const SUBJECT_ICONS: Record<string, React.ReactNode> = {
  mathematics: <Calculator className="w-6 h-6" />,
  physics: <BookOpen className="w-6 h-6" />,
  chemistry: <FlaskConical className="w-6 h-6" />,
  'computer-science': <Code2 className="w-6 h-6" />,
  english: <Languages className="w-6 h-6" />,
  kannada: <Languages className="w-6 h-6" />,
};

export const SubjectsLanding: React.FC<SubjectsLandingProps> = ({
  theme,
  onChangeTheme,
  solvedCount,
  bookmarkedCount,
  totalMathQuestions,
  onBackToHome,
  onOpenMathematics,
}) => {
  const [previewSubject, setPreviewSubject] = useState<SubjectInfo | null>(null);

  const handleSubjectClick = (subject: SubjectInfo) => {
    if (subject.status === 'active') {
      onOpenMathematics();
      return;
    }
    setPreviewSubject(subject);
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Back to Main Home */}
      <div>
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Back to Main Home (Model Papers &amp; PYQ)</span>
        </button>
      </div>

      {/* Hero section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-code font-semibold text-[var(--accent)]">
              Sub-Homepage · Model Question Papers (2025–26 &amp; 2026–27)
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] text-balance leading-[1.15]">
              Model Paper Question Bank with 1-Tap KSEAB AI Solutions
            </h1>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-xl">
              Practice every model paper question across all six II PUC subjects. Mathematics (Code 35) is loaded with all 394 questions and instant 1M to 6M board-format AI solutions.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenMathematics}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Mathematics (35)</span>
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

          {/* Real Student Progress Summary */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:w-[360px] shrink-0">
            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">Math Questions</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--ink)] tabular-nums">
                {totalMathQuestions}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">13 Chapters · 8 Papers</div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">Solved Progress</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--success)] tabular-nums">
                {solvedCount}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)] tabular-nums">
                of {totalMathQuestions} done
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">Saved Bookmarks</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--accent)] tabular-nums">
                {bookmarkedCount}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">For quick revision</div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">KSEAB Format</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--ink)] tabular-nums">
                1M–6M
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">Full-marks steps</div>
            </div>
          </div>
        </div>
      </section>

      {/* All 6 II PUC Subjects */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">
              II PUC Subjects
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-0.5">
              Select a subject to start practicing or preview its board syllabus.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SUBJECTS.map((subject) => {
            const isActive = subject.status === 'active';
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => handleSubjectClick(subject)}
                className={`group text-left rounded-2xl border p-6 transition-all flex flex-col justify-between cursor-pointer ${
                  isActive
                    ? 'bg-[var(--surface)] border-[var(--accent)]/50 hover:border-[var(--accent)]'
                    : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--ink-muted)]/50'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {SUBJECT_ICONS[subject.id]}
                    </div>

                    <span className="text-xs font-code text-[var(--ink-muted)] tabular-nums">
                      Code {subject.code}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[var(--ink)] flex items-center gap-2">
                    <span>{subject.name}</span>
                  </h3>

                  <div className="mt-1 flex items-center gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
                    <span>{subject.chapterCount} Chapters</span>
                    <span aria-hidden="true">·</span>
                    {isActive ? (
                      <span className="font-semibold text-[var(--success)] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{subject.questionCount} Questions Ready</span>
                      </span>
                    ) : (
                      <span>Question Bank Coming Soon</span>
                    )}
                  </div>

                  <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed line-clamp-3">
                    {subject.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-semibold">
                  <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}>
                    {isActive ? 'Start Practicing Questions' : 'View Syllabus Preview'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Upcoming Subject Syllabus Preview Modal */}
      {previewSubject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="subject-preview-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-code text-[var(--ink-muted)]">
                  Subject Code {previewSubject.code} · {previewSubject.chapterCount} Chapters
                </div>
                <h3
                  id="subject-preview-title"
                  className="mt-1 text-xl font-bold text-[var(--ink)]"
                >
                  {previewSubject.name} — II PUC KSEAB
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewSubject(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] cursor-pointer"
                aria-label="Close syllabus preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed">
              {previewSubject.description}
            </p>

            <div className="mt-4 rounded-xl bg-[var(--surface-muted)]/60 border border-[var(--border)] p-4">
              <div className="text-xs font-semibold text-[var(--ink)] mb-2.5">
                Core Syllabus Units (Question Bank Upload Pending)
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--ink-muted)]">
                {previewSubject.syllabusPreview.map((unit, idx) => (
                  <li key={unit} className="flex items-center gap-2">
                    <span className="font-code text-xs text-[var(--accent)] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{unit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewSubject(null)}
                className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreviewSubject(null);
                  onOpenMathematics();
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                <span>Practice Mathematics (35)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
