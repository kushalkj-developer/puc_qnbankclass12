import { useMemo, useState } from 'react';
import { MATH_CHAPTERS, ALL_MATH_QUESTIONS } from './data/mathBank';
import { MathWorkspace, StatusFilter } from './components/MathWorkspace';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { SolutionDrawer } from './components/SolutionDrawer';
import { SubjectsLanding } from './components/SubjectsLanding';
import { useStudyProgress } from './hooks/useStudyProgress';
import { AiTarget, MathQuestion } from './types';
import { buildKseabPrompt } from './utils/kseabPrompt';

type ViewMode = 'subjects' | 'mathematics';

export default function App() {
  const [view, setView] = useState<ViewMode>('subjects');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [activeQuestion, setActiveQuestion] = useState<MathQuestion | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const {
    solvedIds,
    bookmarkedIds,
    theme,
    setTheme,
    defaultAiTarget,
    setDefaultAiTarget,
    toggleSolved,
    toggleBookmark,
  } = useStudyProgress();

  const chapterMap = useMemo(() => {
    const map = new Map<number, string>();
    for (const ch of MATH_CHAPTERS) {
      map.set(ch.id, `Chapter ${ch.id}: ${ch.title}`);
    }
    return map;
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleExternalLaunch = async (
    question: MathQuestion,
    target: Exclude<AiTarget, 'in-app'>
  ) => {
    const chTitle = chapterMap.get(question.chapterId) ?? `Chapter ${question.chapterId}`;
    const prompt = buildKseabPrompt(question, chTitle);
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // Clipboard may be restricted in some browsers; link still opens
    }
    if (target === 'gemini') {
      showToast('KSEAB prompt copied! Paste it into Gemini.');
    } else if (target === 'google-ai') {
      showToast('Opening Google AI Mode with KSEAB prompt...');
    } else {
      showToast('Opening ChatGPT with KSEAB prompt...');
    }
  };

  const navigateToMath = (filter: StatusFilter = 'all') => {
    setStatusFilter(filter);
    setView('mathematics');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => setView('subjects')}
            className="text-lg font-extrabold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            PUC Prep
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ink-muted)]"
            aria-label="Primary navigation"
          >
            <button
              type="button"
              onClick={() => setView('subjects')}
              className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'subjects' ? 'text-[var(--ink)] underline underline-offset-4' : ''
              }`}
            >
              Subjects
            </button>
            <button
              type="button"
              onClick={() => navigateToMath('all')}
              className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'mathematics' && statusFilter === 'all'
                  ? 'text-[var(--ink)] underline underline-offset-4'
                  : ''
              }`}
            >
              Mathematics
            </button>
            <button
              type="button"
              onClick={() => navigateToMath('bookmarked')}
              className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'mathematics' && statusFilter === 'bookmarked'
                  ? 'text-[var(--ink)] underline underline-offset-4'
                  : ''
              }`}
            >
              Bookmarked
            </button>
            <button
              type="button"
              onClick={() => navigateToMath('solved')}
              className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'mathematics' && statusFilter === 'solved'
                  ? 'text-[var(--ink)] underline underline-offset-4'
                  : ''
              }`}
            >
              Solved
            </button>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        {view === 'subjects' ? (
          <SubjectsLanding
            theme={theme}
            onChangeTheme={setTheme}
            solvedCount={solvedIds.size}
            bookmarkedCount={bookmarkedIds.size}
            totalMathQuestions={ALL_MATH_QUESTIONS.length}
            onOpenMathematics={() => navigateToMath('all')}
          />
        ) : (
          <MathWorkspace
            theme={theme}
            onChangeTheme={setTheme}
            defaultAiTarget={defaultAiTarget}
            onChangeAiTarget={setDefaultAiTarget}
            solvedIds={solvedIds}
            bookmarkedIds={bookmarkedIds}
            statusFilter={statusFilter}
            onChangeStatusFilter={setStatusFilter}
            onToggleSolved={toggleSolved}
            onToggleBookmark={toggleBookmark}
            onOpenSolutionScreen={(q) => setActiveQuestion(q)}
            onExternalLaunch={handleExternalLaunch}
            onBackToSubjects={() => setView('subjects')}
          />
        )}
      </div>

      {/* Solution Drawer */}
      <SolutionDrawer
        question={activeQuestion}
        chapterTitle={
          activeQuestion
            ? chapterMap.get(activeQuestion.chapterId) ?? `Chapter ${activeQuestion.chapterId}`
            : ''
        }
        onClose={() => setActiveQuestion(null)}
        onCopySuccess={showToast}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-[var(--ink)] text-[var(--surface)] px-4 py-2.5 text-xs font-semibold shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      <OfflineIndicator />

      <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-5 px-4 sm:px-6 lg:px-8 text-xs text-[var(--ink-muted)]">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>PUC Prep — Karnataka II PUC KSEAB Study Companion</span>
          <span>Mathematics (35) · Model Papers 2025–26 & 2026–27</span>
        </div>
      </footer>
    </div>
  );
}
