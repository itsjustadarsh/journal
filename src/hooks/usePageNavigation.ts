import { useState, useCallback, useMemo } from 'react';
import type { JournalEntry } from '../types';

interface PageDate {
  month: number;
  day: number;
}

export function usePageNavigation(
  year: number,
  entries: Map<string, JournalEntry>,
  initialMonth?: number,
  initialDay?: number,
) {
  // Build pages list from entries only, sorted chronologically
  const pages = useMemo(() => {
    const list: PageDate[] = [];
    entries.forEach((e) => {
      if (e.year === year && e.content.trim()) {
        list.push({ month: e.month, day: e.day });
      }
    });
    list.sort((a, b) => {
      if (a.month !== b.month) return a.month - b.month;
      return a.day - b.day;
    });
    return list;
  }, [entries, year]);

  // Default to the last written page, or the initial date if provided
  const defaultIndex = useMemo(() => {
    if (initialMonth && initialDay) {
      const idx = pages.findIndex((p) => p.month === initialMonth && p.day === initialDay);
      if (idx >= 0) return idx;
    }
    // Default to last page (most recent entry)
    return Math.max(0, pages.length - 1);
  }, [pages, initialMonth, initialDay]);

  const [currentIndex, setCurrentIndex] = useState(defaultIndex);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  const current = pages[currentIndex] || null;
  const currentMonth = current?.month ?? (initialMonth || new Date().getMonth() + 1);
  const currentDay = current?.day ?? (initialDay || new Date().getDate());

  const prevPageData = currentIndex > 0 ? pages[currentIndex - 1] : null;
  const hasNext = currentIndex < pages.length - 1;
  const hasPrev = currentIndex > 0;

  const nextPage = useCallback(() => {
    if (currentIndex < pages.length - 1) {
      setDirection('forward');
      setCurrentIndex(currentIndex + 1);
    }
  }, [currentIndex, pages.length]);

  const prevPage = useCallback(() => {
    if (currentIndex > 0) {
      setDirection('backward');
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex]);

  const goToDate = useCallback((month: number, day: number) => {
    const idx = pages.findIndex((p) => p.month === month && p.day === day);
    if (idx >= 0) {
      setDirection(idx > currentIndex ? 'forward' : 'backward');
      setCurrentIndex(idx);
    }
  }, [pages, currentIndex]);

  const goToMonth = useCallback((month: number) => {
    // Find first entry in that month
    const idx = pages.findIndex((p) => p.month === month);
    if (idx >= 0) {
      setDirection(idx > currentIndex ? 'forward' : 'backward');
      setCurrentIndex(idx);
    }
  }, [pages, currentIndex]);

  // After a new entry is saved, jump to it
  const goToLatest = useCallback(() => {
    setCurrentIndex(Math.max(0, pages.length - 1));
    setDirection('forward');
  }, [pages.length]);

  const monthsWithEntries = useMemo(() => {
    const set = new Set<number>();
    pages.forEach((p) => set.add(p.month));
    return set;
  }, [pages]);

  return {
    currentMonth,
    currentDay,
    prevDate: prevPageData,
    direction,
    hasNext,
    hasPrev,
    hasPages: pages.length > 0,
    nextPage,
    prevPage,
    goToDate,
    goToMonth,
    goToLatest,
    currentIndex,
    totalPages: pages.length,
    monthsWithEntries,
  };
}
