import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  Clock3,
  Code2,
  FileCheck2,
  FlaskConical,
  Languages,
  Palette,
  X,
} from 'lucide-react';
import {
  ALL_PYQ_PAPERS,
  getPyqPapersForSubjectAndYear,
  getPyqYearsForSubject,
} from '../data/pyqBank';
import { SUBJECTS } from '../data/subjects';
import { PyqPaper, PyqQuestion, SubjectInfo, ThemeMode } from '../types';
import { PyqPaperViewer } from './PyqPaperViewer';

interface PyqLandingProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  solvedIds: Set<string>;
  bookmarkedIds: Set<string>;
  onToggleSolved: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpenSearchAi: (question: PyqQuestion, paper: PyqPaper) => void;
  onBackToHome: () => void;
  onOpenModelPapers: () => void;
}

const SUBJECT_ICONS: Record<string, React.ReactNode> = {
  mathematics: <Calculator className="w-6 h-6" />,
  physics: <BookOpen className="w-6 h-6" />,
  chemistry: <FlaskConical className="w-6 h-6" />,
  'computer-science': <Code2 className="w-6 h-6" />,
  english: <Languages className="w-6 h-6" />,
  kannada: <Languages className="w-6 h-6" />,
};

const PYQ_BLUEPRINT_META: Record<string, { theoryMarks: string; pattern: string }> = {
  mathematics: {
    theoryMarks: '80 Marks Theory · 20 IA',
    pattern: 'Part A (1M MCQ & FIB) · Part B (2M) · Part C (3M) · Part D (5M) · Part E (6M & 4M)',
  },
  physics: {
    theoryMarks: '70 Marks Theory · 30 Practical',
    pattern: 'Part A (1M MCQ & FIB) · Part B (2M) · Part C (3M) · Part D (5M Derivations & Numericals)',
  },
  chemistry: {
    theoryMarks: '70 Marks Theory · 30 Practical',
    pattern: 'Part A (1M MCQ & FIB) · Part B (2M) · Part C (3M) · Part D (5M) · Numericals',
  },
  'computer-science': {
    theoryMarks: '70 Marks Theory · 30 Practical',
    pattern: 'Part A (1M) · Part B (2M) · Part C (3M) · Part D (5M Long Answers & SQL/Python)',
  },
  english: {
    theoryMarks: '80 Marks Theory · 20 IA',
    pattern: 'MCQs & Comprehension · 4M/6M Literature · Grammar, Note-Making & Formal Writing',
  },
  kannada: {
    theoryMarks: '80 Marks Theory · 20 IA',
    pattern: '1M Short Questions · 3M/4M Prose & Poetry · Sandarbha, Grammar & Essay',
  },
};

export const PyqLanding: React.FC<PyqLandingProps> = ({
  theme,
  onChangeTheme,
  solvedIds,
  bookmarkedIds,
  onToggleSolved,
  onToggleBookmark,
  onOpenSearchAi,
  onBackToHome,
  onOpenModelPapers,
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedPaperId, setSelectedPaperId] = useState<string | null>(null);
  const [comingSoonSubject, setComingSoonSubject] = useState<SubjectInfo | null>(null);

  const totalPyqQuestions = useMemo(
    () => ALL_PYQ_PAPERS.reduce((sum, paper) => sum + paper.questions.length, 0),
    []
  );

  const activeSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === selectedSubjectId) ?? null,
    [selectedSubjectId]
  );

  const availableYears = useMemo(
    () => (selectedSubjectId ? getPyqYearsForSubject(selectedSubjectId) : []),
    [selectedSubjectId]
  );

  const availablePapers = useMemo(
    () =>
      selectedSubjectId && selectedYear !== null
        ? getPyqPapersForSubjectAndYear(selectedSubjectId, selectedYear)
        : [],
    [selectedSubjectId, selectedYear]
  );

  const activePaper = useMemo(
    () => ALL_PYQ_PAPERS.find((p) => p.id === selectedPaperId) ?? null,
    [selectedPaperId]
  );

  const handleSelectSubject = (subject: SubjectInfo) => {
    const years = getPyqYearsForSubject(subject.id);
    if (years.length > 0) {
      setSelectedSubjectId(subject.id);
      setSelectedYear(null);
      setSelectedPaperId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setComingSoonSubject(subject);
  };

  // Step 4: Selected Paper -> Questions & Corresponding Official Answers
  if (activePaper) {
    return (
      <PyqPaperViewer
        paper={activePaper}
        solvedIds={solvedIds}
        bookmarkedIds={bookmarkedIds}
        onToggleSolved={onToggleSolved}
        onToggleBookmark={onToggleBookmark}
        onOpenSearchAi={onOpenSearchAi}
        onBackToPapers={() => {
          setSelectedPaperId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  // Step 3: Papers list for Subject + Year
  if (activeSubject && selectedYear !== null) {
    return (
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <div>
          <button
            type="button"
            onClick={() => {
              setSelectedYear(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to {activeSubject.name} Years</span>
          </button>
        </div>

        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-3">
          <div className="text-xs font-code font-semibold text-[var(--accent)] tabular-nums">
            PYQ · {activeSubject.name} (Code {activeSubject.code}) · {selectedYear}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)]">
            {selectedYear} Question Papers
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
            Select a question paper below to view all official questions and their corresponding KSEAB Scheme of Evaluation answers from the attached PDF.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {availablePapers.map((paper) => {
            const solvedInPaper = paper.questions.filter((q) => solvedIds.has(q.id)).length;
            return (
              <button
                key={paper.id}
                type="button"
                onClick={() => {
                  setSelectedPaperId(paper.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group text-left rounded-3xl border border-[var(--accent)]/40 bg-[var(--surface)] hover:border-[var(--accent)] p-6 sm:p-7 transition-all flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center shrink-0">
                      <FileCheck2 className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-code text-[var(--ink-muted)] tabular-nums">
                      {paper.paperCodeLabel}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[var(--ink)]">{paper.title}</h2>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">{paper.subtitle}</p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border)] space-y-2 text-xs text-[var(--ink-muted)] tabular-nums">
                    <div className="flex items-center justify-between">
                      <span>Questions &amp; OR Keys</span>
                      <span className="font-semibold text-[var(--ink)]">
                        {paper.questions.length} Entries (Q1–Q47)
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Maximum Marks</span>
                      <span className="font-semibold text-[var(--ink)]">{paper.maxMarks} Marks</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Your Progress</span>
                      <span className="font-semibold text-[var(--success)]">
                        {solvedInPaper} / {paper.questions.length} Solved
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-sm font-semibold text-[var(--accent)]">
                  <span>Open Paper &amp; Official Answers</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </section>
      </main>
    );
  }

  // Step 2: Years list for selected Subject
  if (activeSubject) {
    return (
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <div>
          <button
            type="button"
            onClick={() => {
              setSelectedSubjectId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to PYQ Subjects</span>
          </button>
        </div>

        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-3">
          <div className="text-xs font-code font-semibold text-[var(--accent)] tabular-nums">
            PYQ Archive · Subject Code {activeSubject.code}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)]">
            {activeSubject.name} — Select Exam Year
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
            Choose an exam year to browse official KSEAB board question papers and their corresponding Scheme of Evaluation answers.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {availableYears.map((year) => {
            const papersForYear = getPyqPapersForSubjectAndYear(activeSubject.id, year);
            const qCount = papersForYear.reduce((sum, p) => sum + p.questions.length, 0);
            return (
              <button
                key={year}
                type="button"
                onClick={() => {
                  setSelectedYear(year);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group text-left rounded-3xl border border-[var(--accent)]/40 bg-[var(--surface)] hover:border-[var(--accent)] p-6 transition-all flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center shrink-0">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-code text-[var(--success)] font-semibold tabular-nums">
                      {papersForYear.length} Papers Ready
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl font-extrabold text-[var(--ink)] tabular-nums">
                      {year} Board Exams
                    </h2>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {papersForYear.map((p) => p.title.replace(`${year} `, '')).join(' · ')}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--ink-muted)] tabular-nums">
                    <span>Total Official Entries</span>
                    <span className="font-semibold text-[var(--ink)]">{qCount} Questions &amp; Keys</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-sm font-semibold text-[var(--accent)]">
                  <span>View {year} Question Papers</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </section>
      </main>
    );
  }

  // Step 1: PYQ Subjects Selection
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

      {/* PYQ Hero Section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-code font-semibold text-[var(--accent)]">
              Sub-Homepage · Previous Year Question Papers (PYQ)
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] text-balance leading-[1.15]">
              II PUC Board Exam Previous Year Papers
            </h1>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-xl">
              Browse KSEAB board question papers by Subject, Year, and Exam Paper with their exact official Scheme of Evaluation answers from the board answer key files.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedSubjectId('mathematics');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open 2026 Maths (35) PYQs</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOpenModelPapers}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Switch to Model Papers</span>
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

          {/* PYQ Readiness Summary */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:w-[360px] shrink-0">
            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">II PUC Subjects</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--ink)] tabular-nums">
                {SUBJECTS.length}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">Maths (35) Active</div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">2026 Papers</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--success)] tabular-nums">
                {ALL_PYQ_PAPERS.length}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">Exam – 1 &amp; Exam – 2</div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">PYQ Questions</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--ink)] tabular-nums">
                {totalPyqQuestions}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">With Official Keys</div>
            </div>

            <div className="rounded-2xl bg-[var(--surface-muted)]/70 border border-[var(--border)] p-4">
              <div className="text-xs text-[var(--ink-muted)]">Answer Source</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--ink)] tabular-nums">
                80 M
              </div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">KSEAB Official Scheme</div>
            </div>
          </div>
        </div>
      </section>

      {/* All 6 II PUC Subjects for PYQ */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">
            PYQ Subjects (II PUC KSEAB)
          </h2>
          <p className="text-sm text-[var(--ink-muted)] mt-0.5">
            Select Mathematics (35) to explore 2026 Exam – 1 &amp; Exam – 2 papers with official answers, or preview upcoming subject blueprints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SUBJECTS.map((subject) => {
            const years = getPyqYearsForSubject(subject.id);
            const papersCount = years.reduce(
              (sum, yr) => sum + getPyqPapersForSubjectAndYear(subject.id, yr).length,
              0
            );
            const isActive = papersCount > 0;
            const blueprint = PYQ_BLUEPRINT_META[subject.id];

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => handleSelectSubject(subject)}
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
                          : 'bg-[var(--surface-muted)] text-[var(--ink)]'
                      }`}
                    >
                      {SUBJECT_ICONS[subject.id]}
                    </div>

                    <span className="text-xs font-code text-[var(--ink-muted)] tabular-nums">
                      Code {subject.code}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[var(--ink)]">
                    {subject.name} (PYQ)
                  </h3>

                  <div className="mt-1 flex items-center gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
                    <span>{blueprint?.theoryMarks ?? `${subject.chapterCount} Chapters`}</span>
                    <span aria-hidden="true">·</span>
                    {isActive ? (
                      <span className="font-semibold text-[var(--success)] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{papersCount} Official Papers ({years.join(', ')})</span>
                      </span>
                    ) : (
                      <span className="font-semibold text-[var(--warning)] inline-flex items-center gap-1">
                        <Clock3 className="w-3.5 h-3.5" />
                        <span>Awaiting PYQs</span>
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed line-clamp-3">
                    {blueprint?.pattern ?? subject.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-semibold">
                  <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}>
                    {isActive ? 'Select Year & Papers' : 'View PYQ Blueprint'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* PYQ Blueprint Modal for Upcoming Subjects */}
      {comingSoonSubject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pyq-subject-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-code text-[var(--ink-muted)]">
                  PYQ Archive · Subject Code {comingSoonSubject.code}
                </div>
                <h3
                  id="pyq-subject-title"
                  className="mt-1 text-xl font-bold text-[var(--ink)]"
                >
                  {comingSoonSubject.name} — Previous Year Papers
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setComingSoonSubject(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] cursor-pointer"
                aria-label="Close PYQ blueprint"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed">
              {comingSoonSubject.name} previous year papers are not attached yet. Mathematics (Code 35) 2026 Exam – 1 &amp; Exam – 2 papers with official answers are available now.
            </p>

            <div className="mt-4 rounded-xl bg-[var(--surface-muted)]/60 border border-[var(--border)] p-4 space-y-2">
              <div className="text-xs font-semibold text-[var(--ink)]">
                KSEAB Board Paper Structure ({PYQ_BLUEPRINT_META[comingSoonSubject.id]?.theoryMarks})
              </div>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                {PYQ_BLUEPRINT_META[comingSoonSubject.id]?.pattern}
              </p>
              <div className="pt-2 border-t border-[var(--border)] text-xs font-semibold text-[var(--ink)]">
                Core Syllabus Units Covered
              </div>
              <ul className="space-y-1 text-sm text-[var(--ink-muted)]">
                {comingSoonSubject.syllabusPreview.map((unit, idx) => (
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
                onClick={() => setComingSoonSubject(null)}
                className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setComingSoonSubject(null);
                  setSelectedSubjectId('mathematics');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                <span>Open Maths (35) 2026 PYQs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
