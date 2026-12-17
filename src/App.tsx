import { useMemo, useState } from 'react';
import { MATH_CHAPTERS, ALL_MATH_QUESTIONS } from './data/mathBank';
import { ALL_PYQ_PAPERS } from './data/pyqBank';
import { MainHome } from './components/MainHome';
import { MathWorkspace, StatusFilter } from './components/MathWorkspace';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { PyqLanding } from './components/PyqLanding';
import { SolutionDrawer } from './components/SolutionDrawer';
import { SubjectsLanding } from './components/SubjectsLanding';
import { useStudyProgress } from './hooks/useStudyProgress';
import { AiTarget, MathQuestion, PyqPaper, PyqQuestion, SolvableQuestion } from './types';
import {
  buildKseabPrompt,
  toSolvableFromMath,
  toSolvableFromPyq,
} from './utils/kseabPrompt';

type ViewMode = 'home' | 'model-papers' | 'pyq' | 'mathematics';

export default function App() {
  const [view, setView] = useState<ViewMode>('home');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [activeQuestion, setActiveQuestion] = useState<SolvableQuestion | null>(null);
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

  const pyqQuestionCount = useMemo(
    () => ALL_PYQ_PAPERS.reduce((sum, paper) => sum + paper.questions.length, 0),
    []
  );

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

  const navigateToView = (nextView: ViewMode) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
            onClick={() => navigateToView('home')}
            className="text-lg font-extrabold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            PUC Prep
          </button>

          {/* Zone 2: Clean single-line text nav links (max 5) */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ink-muted)]"
            aria-label="Primary navigation"
          >
            <button
              type="button"
              onClick={() => navigateToView('home')}
              className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'home' ? 'text-[var(--ink)] underline underline-offset-4' : ''
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigateToView('model-papers')}
              className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'model-papers' ? 'text-[var(--ink)] underline underline-offset-4' : ''
              }`}
            >
              Model Papers
            </button>
            <button
              type="button"
              onClick={() => navigateToView('pyq')}
              className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'pyq' ? 'text-[var(--ink)] underline underline-offset-4' : ''
              }`}
            >
              PYQ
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
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        {view === 'home' && (
          <MainHome
            theme={theme}
            onChangeTheme={setTheme}
            solvedCount={solvedIds.size}
            bookmarkedCount={bookmarkedIds.size}
            totalMathQuestions={ALL_MATH_QUESTIONS.length}
            pyqPaperCount={ALL_PYQ_PAPERS.length}
            pyqQuestionCount={pyqQuestionCount}
            onOpenModelPapers={() => navigateToView('model-papers')}
            onOpenPyq={() => navigateToView('pyq')}
            onOpenMathematics={() => navigateToMath('all')}
          />
        )}

        {view === 'model-papers' && (
          <SubjectsLanding
            theme={theme}
            onChangeTheme={setTheme}
            solvedCount={solvedIds.size}
            bookmarkedCount={bookmarkedIds.size}
            totalMathQuestions={ALL_MATH_QUESTIONS.length}
            onBackToHome={() => navigateToView('home')}
            onOpenMathematics={() => navigateToMath('all')}
          />
        )}

        {view === 'pyq' && (
          <PyqLanding
            theme={theme}
            onChangeTheme={setTheme}
            solvedIds={solvedIds}
            bookmarkedIds={bookmarkedIds}
            onToggleSolved={toggleSolved}
            onToggleBookmark={toggleBookmark}
            onOpenSearchAi={(pyqQ: PyqQuestion, paper: PyqPaper) =>
              setActiveQuestion(toSolvableFromPyq(pyqQ, paper))
            }
            onBackToHome={() => navigateToView('home')}
            onOpenModelPapers={() => navigateToView('model-papers')}
          />
        )}

        {view === 'mathematics' && (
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
            onOpenSolutionScreen={(q) => {
              const chTitle = chapterMap.get(q.chapterId) ?? `Chapter ${q.chapterId}`;
              setActiveQuestion(toSolvableFromMath(q, chTitle));
            }}
            onExternalLaunch={handleExternalLaunch}
            onBackToSubjects={() => navigateToView('model-papers')}
          />
        )}
      </div>

      {/* Solution Drawer */}
      <SolutionDrawer
        question={activeQuestion}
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
          <span>Model Papers (2025–27) &amp; PYQ Hub · Mathematics (35)</span>
        </div>
      </footer>
    </div>
  );
}
