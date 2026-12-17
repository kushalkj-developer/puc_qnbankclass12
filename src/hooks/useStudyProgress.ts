import { useCallback, useEffect, useState } from 'react';
import { AiTarget, ThemeMode } from '../types';

const STORAGE_KEYS = {
  SOLVED: 'pucprep_solved_ids_v1',
  BOOKMARKS: 'pucprep_bookmark_ids_v1',
  THEME: 'pucprep_theme_v1',
  AI_TARGET: 'pucprep_ai_target_v1',
};

function readStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function useStudyProgress() {
  const [solvedIds, setSolvedIds] = useState<Set<string>>(
    () => new Set(readStringArray(STORAGE_KEYS.SOLVED))
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(
    () => new Set(readStringArray(STORAGE_KEYS.BOOKMARKS))
  );
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'notebook' || saved === 'dark' || saved === 'campus') return saved;
    return 'notebook';
  });
  const [defaultAiTarget, setDefaultAiTarget] = useState<AiTarget>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AI_TARGET);
    if (
      saved === 'in-app' ||
      saved === 'google-ai' ||
      saved === 'gemini' ||
      saved === 'chatgpt'
    ) {
      return saved;
    }
    return 'in-app';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.AI_TARGET, defaultAiTarget);
    } catch {
      // Ignore storage quota errors
    }
  }, [defaultAiTarget]);

  const toggleSolved = useCallback((id: string) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        localStorage.setItem(STORAGE_KEYS.SOLVED, JSON.stringify([...next]));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify([...next]));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  return {
    solvedIds,
    bookmarkedIds,
    theme,
    setTheme,
    defaultAiTarget,
    setDefaultAiTarget,
    toggleSolved,
    toggleBookmark,
  };
}
