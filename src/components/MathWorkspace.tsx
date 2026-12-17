import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Palette,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { ALL_MATH_QUESTIONS, MATH_CHAPTERS, PAPER_CODES } from '../data/mathBank';
import { AiTarget, MathQuestion, PaperCode, QuestionMarks, ThemeMode } from '../types';
import { QuestionCard } from './QuestionCard';

export type StatusFilter = 'all' | 'unsolved' | 'solved' | 'bookmarked';

interface MathWorkspaceProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  defaultAiTarget: AiTarget;
  onChangeAiTarget: (target: AiTarget) => void;
  solvedIds: Set<string>;
  bookmarkedIds: Set<string>;
  statusFilter: StatusFilter;
  onChangeStatusFilter: (filter: StatusFilter) => void;
  onToggleSolved: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpenSolutionScreen: (question: MathQuestion) => void;
  onExternalLaunch: (question: MathQuestion, target: Exclude<AiTarget, 'in-app'>) => void;
  onBackToSubjects: () => void;
}

const MARKS_FILTERS: { value: 'all' | QuestionMarks; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 1, label: '1M' },
  { value: 2, label: '2M' },
  { value: 3, label: '3M' },
  { value: 4, label: '4M' },
  { value: 5, label: '5M' },
  { value: 6, label: '6M' },
];

export const MathWorkspace: React.FC<MathWorkspaceProps> = ({
  theme,
  onChangeTheme,
  defaultAiTarget,
  onChangeAiTarget,
  solvedIds,
  bookmarkedIds,
  statusFilter,
  onChangeStatusFilter,
  onToggleSolved,
  onToggleBookmark,
  onOpenSolutionScreen,
  onExternalLaunch,
  onBackToSubjects,
}) => {
  const [selectedChapterId, setSelectedChapterId] = useState<number | 'all'>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [selectedMarks, setSelectedMarks] = useState<'all' | QuestionMarks>('all');
  const [selectedPaper, setSelectedPaper] = useState<'all' | PaperCode>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const chapterMap = useMemo(() => {
    const map = new Map<number, string>();
    for (const ch of MATH_CHAPTERS) {
      map.set(ch.id, `Chapter ${ch.id}: ${ch.title}`);
    }
    return map;
  }, []);

  const activeChapter = useMemo(
    () =>
      selectedChapterId === 'all'
        ? null
        : MATH_CHAPTERS.find((c) => c.id === selectedChapterId) ?? null,
    [selectedChapterId]
  );

  const chapterStats = useMemo(() => {
    const stats = new Map<number, { total: number; solved: number }>();
    for (const ch of MATH_CHAPTERS) {
      stats.set(ch.id, { total: 0, solved: 0 });
    }
    for (const q of ALL_MATH_QUESTIONS) {
      const entry = stats.get(q.chapterId);
      if (entry) {
        entry.total += 1;
        if (solvedIds.has(q.id)) entry.solved += 1;
      }
    }
    return stats;
  }, [solvedIds]);

  const filteredQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return ALL_MATH_QUESTIONS.filter((q) => {
      if (selectedChapterId !== 'all' && q.chapterId !== selectedChapterId) return false;
      if (selectedTopicId !== 'all' && q.topicId !== selectedTopicId) return false;
      if (selectedMarks !== 'all' && q.marks !== selectedMarks) return false;
      if (selectedPaper !== 'all' && q.paperCode !== selectedPaper) return false;
      if (statusFilter === 'solved' && !solvedIds.has(q.id)) return false;
      if (statusFilter === 'unsolved' && solvedIds.has(q.id)) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedIds.has(q.id)) return false;

      if (qLower) {
        const haystack =
          `${q.promptLatex} ${q.topicTitle} ${q.paperCode} ${q.paperQRef}`.toLowerCase();
        if (!haystack.includes(qLower)) return false;
      }
      return true;
    });
  }, [
    selectedChapterId,
    selectedTopicId,
    selectedMarks,
    selectedPaper,
    statusFilter,
    searchQuery,
    solvedIds,
    bookmarkedIds,
  ]);

  const handleSelectChapter = (id: number | 'all') => {
    setSelectedChapterId(id);
    setSelectedTopicId('all');
  };

  const resetAllFilters = () => {
    setSelectedChapterId('all');
    setSelectedTopicId('all');
    setSelectedMarks('all');
    setSelectedPaper('all');
    onChangeStatusFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Workspace Header Strip */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackToSubjects}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Subjects</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)]">
            II PUC Mathematics (Subject Code: 35)
          </h1>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] tabular-nums">
            Showing {filteredQuestions.length} of {ALL_MATH_QUESTIONS.length} questions ·{' '}
            {solvedIds.size} solved · {bookmarkedIds.size} bookmarked
          </p>
        </div>

        {/* Workspace Controls: Default AI Target & Theme */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            <label htmlFor="ai-target-select" className="text-xs font-medium text-[var(--ink-muted)] whitespace-nowrap">
              Button Opens:
            </label>
            <select
              id="ai-target-select"
              value={defaultAiTarget}
              onChange={(e) => onChangeAiTarget(e.target.value as AiTarget)}
              className="text-xs font-semibold bg-transparent text-[var(--ink)] focus:outline-none cursor-pointer"
            >
              <option value="in-app" className="bg-[var(--surface)] text-[var(--ink)]">
                Instant AI Screen (In-App)
              </option>
              <option value="google-ai" className="bg-[var(--surface)] text-[var(--ink)]">
                Google AI Mode (New Tab)
              </option>
              <option value="gemini" className="bg-[var(--surface)] text-[var(--ink)]">
                Gemini (Copy & Open)
              </option>
              <option value="chatgpt" className="bg-[var(--surface)] text-[var(--ink)]">
                ChatGPT (New Tab)
              </option>
            </select>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5">
            <Palette className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
            <label htmlFor="workspace-theme-select" className="sr-only">
              Theme
            </label>
            <select
              id="workspace-theme-select"
              value={theme}
              onChange={(e) => onChangeTheme(e.target.value as ThemeMode)}
              className="text-xs font-semibold bg-transparent text-[var(--ink)] focus:outline-none cursor-pointer"
            >
              <option value="notebook" className="bg-[var(--surface)] text-[var(--ink)]">
                Notebook Theme
              </option>
              <option value="dark" className="bg-[var(--surface)] text-[var(--ink)]">
                Dark Focus Theme
              </option>
              <option value="campus" className="bg-[var(--surface)] text-[var(--ink)]">
                Warm Campus Theme
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-6 items-start">
        {/* Desktop Chapter Sidebar */}
        <aside className="hidden lg:block sticky top-20 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 max-h-[calc(100vh-6.5rem)] overflow-y-auto">
          <div className="text-xs font-semibold text-[var(--ink-muted)] px-2 pb-2">
            Chapters (13)
          </div>

          <nav className="space-y-1" aria-label="Mathematics Chapters">
            <button
              type="button"
              onClick={() => handleSelectChapter('all')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                selectedChapterId === 'all'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--ink)] hover:bg-[var(--surface-muted)]'
              }`}
            >
              <span>All 13 Chapters</span>
              <span className="font-code tabular-nums opacity-85">
                {ALL_MATH_QUESTIONS.length}
              </span>
            </button>

            {MATH_CHAPTERS.map((ch) => {
              const stat = chapterStats.get(ch.id) ?? { total: 0, solved: 0 };
              const active = selectedChapterId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(ch.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                      : 'text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="leading-snug">
                      {ch.id}. {ch.title}
                    </span>
                    <span className="font-code tabular-nums shrink-0 opacity-80">
                      {stat.solved}/{stat.total}
                    </span>
                  </div>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Question Stream & Filters */}
        <div className="space-y-5 min-w-0">
          {/* Mobile Horizontal Chapter Selector */}
          <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => handleSelectChapter('all')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border cursor-pointer ${
                selectedChapterId === 'all'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                  : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)]'
              }`}
            >
              All Chapters ({ALL_MATH_QUESTIONS.length})
            </button>
            {MATH_CHAPTERS.map((ch) => {
              const active = selectedChapterId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(ch.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)]'
                  }`}
                >
                  {ch.id}. {ch.title}
                </button>
              );
            })}
          </div>

          {/* Filter Bar */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search formula, topic, or Q no..."
                  className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              {/* Model Paper Select */}
              <select
                aria-label="Filter by Model Paper"
                value={selectedPaper}
                onChange={(e) => setSelectedPaper(e.target.value as 'all' | PaperCode)}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] cursor-pointer"
              >
                <option value="all">All 8 Model Papers</option>
                {PAPER_CODES.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.code} — {p.label}
                  </option>
                ))}
              </select>

              {/* Topic Select (active when chapter chosen) or Status Select */}
              {activeChapter ? (
                <select
                  aria-label="Filter by Topic"
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] cursor-pointer"
                >
                  <option value="all">All Topics in Chapter {activeChapter.id}</option>
                  {activeChapter.topics.map((t) => (
                    <option key={t.id} value={t.id}>
                      Topic {t.number}: {t.title}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  aria-label="Filter by Progress Status"
                  value={statusFilter}
                  onChange={(e) => onChangeStatusFilter(e.target.value as StatusFilter)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] cursor-pointer"
                >
                  <option value="all">Status: All Questions</option>
                  <option value="unsolved">Status: Unsolved Only</option>
                  <option value="solved">Status: Solved Only</option>
                  <option value="bookmarked">Status: Bookmarked Only</option>
                </select>
              )}
            </div>

            {/* Marks Segmented Filter + Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by Marks">
                {MARKS_FILTERS.map((mf) => {
                  const active = selectedMarks === mf.value;
                  return (
                    <button
                      key={String(mf.value)}
                      type="button"
                      onClick={() => setSelectedMarks(mf.value)}
                      className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {mf.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                {activeChapter && (
                  <select
                    aria-label="Filter by Progress Status"
                    value={statusFilter}
                    onChange={(e) => onChangeStatusFilter(e.target.value as StatusFilter)}
                    className="min-h-[36px] px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-medium text-[var(--ink)] cursor-pointer"
                  >
                    <option value="all">All Status</option>
                    <option value="unsolved">Unsolved</option>
                    <option value="solved">Solved</option>
                    <option value="bookmarked">Bookmarked</option>
                  </select>
                )}

                {(selectedChapterId !== 'all' ||
                  selectedTopicId !== 'all' ||
                  selectedMarks !== 'all' ||
                  selectedPaper !== 'all' ||
                  statusFilter !== 'all' ||
                  searchQuery.trim() !== '') && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Cards List */}
          {filteredQuestions.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center space-y-3">
              <p className="text-base font-bold text-[var(--ink)]">
                No questions match these filters
              </p>
              <p className="text-sm text-[var(--ink-muted)]">
                Try clearing the search query or resetting marks and paper filters.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Show All Questions</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map((question, idx) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  indexNumber={idx + 1}
                  chapterTitle={chapterMap.get(question.chapterId) ?? `Chapter ${question.chapterId}`}
                  isSolved={solvedIds.has(question.id)}
                  isBookmarked={bookmarkedIds.has(question.id)}
                  defaultAiTarget={defaultAiTarget}
                  onToggleSolved={onToggleSolved}
                  onToggleBookmark={onToggleBookmark}
                  onOpenSolutionScreen={onOpenSolutionScreen}
                  onExternalLaunch={onExternalLaunch}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
