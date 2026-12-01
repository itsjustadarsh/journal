import { useState, useCallback, useMemo } from 'react';
import { getDaysInMonthCount } from '../lib/dates';

interface PageDate {
  month: number;
  day: number;
}

export function usePageNavigation(year: number, initialMonth?: number, initialDay?: number) {
  const today = new Date();
  const defaultMonth = initialMonth || (year === today.getFullYear() ? today.getMonth() + 1 : 1);
  const defaultDay = initialDay || (year === today.getFullYear() ? today.getDate() : 1);

  const [currentMonth, setCurrentMonth] = useState(defaultMonth);
  const [currentDay, setCurrentDay] = useState(defaultDay);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  const allPages = useMemo(() => {
    const pages: PageDate[] = [];
    for (let m = 1; m <= 12; m++) {
      const days = getDaysInMonthCount(year, m);
      for (let d = 1; d <= days; d++) {
        pages.push({ month: m, day: d });
      }
    }
    return pages;
  }, [year]);

  const currentIndex = useMemo(() => {
    return allPages.findIndex((p) => p.month === currentMonth && p.day === currentDay);
  }, [allPages, currentMonth, currentDay]);

  const nextPage = useCallback(() => {
    const next = currentIndex + 1;
    if (next < allPages.length) {
      setDirection('forward');
      setCurrentMonth(allPages[next].month);
      setCurrentDay(allPages[next].day);
    }
  }, [currentIndex, allPages]);

  const prevPage = useCallback(() => {
    const prev = currentIndex - 1;
    if (prev >= 0) {
      setDirection('backward');
      setCurrentMonth(allPages[prev].month);
      setCurrentDay(allPages[prev].day);
    }
  }, [currentIndex, allPages]);

  const goToDate = useCallback((month: number, day: number) => {
    const target = allPages.findIndex((p) => p.month === month && p.day === day);
    if (target >= 0) {
      setDirection(target > currentIndex ? 'forward' : 'backward');
      setCurrentMonth(month);
      setCurrentDay(day);
    }
  }, [allPages, currentIndex]);

  const goToMonth = useCallback((month: number) => {
    setDirection(month > currentMonth ? 'forward' : 'backward');
    setCurrentMonth(month);
    setCurrentDay(1);
  }, [currentMonth]);

  const prevDate = currentIndex > 0 ? allPages[currentIndex - 1] : null;
  const hasNext = currentIndex < allPages.length - 1;
  const hasPrev = currentIndex > 0;

  return {
    currentMonth,
    currentDay,
    prevDate,
    direction,
    hasNext,
    hasPrev,
    nextPage,
    prevPage,
    goToDate,
    goToMonth,
    currentIndex,
    totalPages: allPages.length,
  };
}
