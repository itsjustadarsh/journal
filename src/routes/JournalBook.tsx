import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useMemo } from 'react';
import { usePageNavigation } from '../hooks/usePageNavigation';
import { useJournalEntriesForYear } from '../hooks/useJournalStore';
import BookPage from '../components/journal/BookPage';
import MonthTabs from '../components/journal/MonthTabs';
import MonthDivider from '../components/journal/MonthDivider';
import { BOOK_COLORS, type BookCoverColor } from '../types';

const COVER_COLORS: BookCoverColor[] = ['burgundy', 'navy', 'forest', 'chocolate', 'black'];

export default function JournalBook() {
  const { year: yearStr, month: monthStr, day: dayStr } = useParams();
  const navigate = useNavigate();
  const year = parseInt(yearStr || String(new Date().getFullYear()));
  const initMonth = monthStr ? parseInt(monthStr) : undefined;
  const initDay = dayStr ? parseInt(dayStr) : undefined;

  const colorIndex = year % COVER_COLORS.length;
  const coverColor = COVER_COLORS[colorIndex];

  const {
    currentMonth, currentDay, prevDate, direction,
    hasNext, hasPrev, nextPage, prevPage, goToMonth,
    currentIndex, totalPages,
  } = usePageNavigation(year, initMonth, initDay);

  const { entries } = useJournalEntriesForYear(year);

  const monthsWithEntries = useMemo(() => {
    const set = new Set<number>();
    entries.forEach((e) => set.add(e.month));
    return set;
  }, [entries]);

  const prevMonthRef = useMemo(() => ({ current: currentMonth }), []);
  const showDivider = prevMonthRef.current !== currentMonth && currentDay === 1;
  useEffect(() => {
    prevMonthRef.current = currentMonth;
  }, [currentMonth, prevMonthRef]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); nextPage(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prevPage(); }
      if (e.key === 'Escape') navigate('/');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextPage, prevPage, navigate]);

  const handleSwipe = useCallback((dir: 'left' | 'right') => {
    if (dir === 'left') nextPage();
    else prevPage();
  }, [nextPage, prevPage]);

  let touchStartX = 0;
  const onTouchStart = (e: React.TouchEvent) => { touchStartX = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) handleSwipe(diff < 0 ? 'left' : 'right');
  };

  const pageVariants = {
    enter: (dir: string) => ({
      rotateY: dir === 'forward' ? 90 : -90,
      opacity: 0,
    }),
    center: { rotateY: 0, opacity: 1 },
    exit: (dir: string) => ({
      rotateY: dir === 'forward' ? -90 : 90,
      opacity: 0,
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="flex-1 flex flex-col items-center px-4 md:px-8"
    >
      {/* Header row: back + title */}
      <div className="w-full max-w-5xl flex items-center justify-between mb-4">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-text-secondary hover:text-accent-gold transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span className="text-sm font-serif">Back</span>
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-lg gold-text tracking-widest"
        >
          {year}
        </motion.h1>

        {/* Page counter */}
        <span className="text-text-secondary/40 text-xs font-serif tabular-nums">
          {currentIndex + 1} / {totalPages}
        </span>
      </div>

      {/* Book + controls row */}
      <div
        className="w-full max-w-5xl flex items-center gap-3 md:gap-6"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Prev arrow */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevPage}
          disabled={!hasPrev}
          className="shrink-0 p-2 md:p-3 rounded-full bg-bg-secondary/40 text-text-secondary hover:text-accent-gold hover:bg-bg-secondary/70 disabled:opacity-15 disabled:cursor-default cursor-pointer transition-all"
        >
          <ChevronLeft size={20} />
        </motion.button>

        {/* Book */}
        <div className="relative flex-1 h-[65vh] min-h-[400px] max-h-[700px]">
          <div className="relative h-full flex rounded-lg overflow-visible" style={{
            perspective: '1500px',
            boxShadow: '0 10px 50px rgba(0,0,0,0.35), 0 2px 10px rgba(0,0,0,0.2)',
          }}>
            {/* Month tabs */}
            <MonthTabs
              currentMonth={currentMonth}
              monthsWithEntries={monthsWithEntries}
              onSelectMonth={goToMonth}
            />

            {/* Book binding */}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-5 z-30 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, rgba(0,0,0,0.12), rgba(0,0,0,0.04) 30%, rgba(255,255,255,0.02) 50%, rgba(0,0,0,0.04) 70%, rgba(0,0,0,0.12))',
              }}
            />

            {/* Left page */}
            <div className="w-1/2 h-full relative overflow-hidden rounded-l-lg border-r border-paper-dark/30">
              {prevDate ? (
                <BookPage
                  year={year}
                  month={prevDate.month}
                  day={prevDate.day}
                  isRightPage={false}
                  pageNumber={currentIndex}
                />
              ) : (
                <div
                  className="h-full leather-texture flex items-center justify-center"
                  style={{ backgroundColor: BOOK_COLORS[coverColor] }}
                >
                  <div className="text-center px-6">
                    <p className="font-serif text-4xl md:text-5xl gold-text font-bold">{year}</p>
                    <div className="flex items-center justify-center gap-3 mt-4">
                      <div className="w-10 h-px bg-gradient-to-r from-transparent to-amber-400/40" />
                      <div className="w-1.5 h-1.5 rotate-45 border border-amber-400/40" />
                      <div className="w-10 h-px bg-gradient-to-l from-transparent to-amber-400/40" />
                    </div>
                    <p className="font-serif text-amber-200/40 text-xs mt-3 italic">My Journal</p>
                  </div>
                </div>
              )}
            </div>

            {/* Right page (animated) */}
            <div className="w-1/2 h-full relative overflow-hidden rounded-r-lg">
              <AnimatePresence mode="wait" custom={direction}>
                {showDivider ? (
                  <MonthDivider key={`divider-${currentMonth}`} month={currentMonth} year={year} />
                ) : (
                  <motion.div
                    key={`${currentMonth}-${currentDay}`}
                    custom={direction}
                    variants={pageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="absolute inset-0"
                    style={{ transformOrigin: 'left center' }}
                  >
                    <BookPage
                      year={year}
                      month={currentMonth}
                      day={currentDay}
                      isRightPage={true}
                      pageNumber={currentIndex + 1}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Inner shadow overlay */}
            <div className="absolute inset-0 rounded-lg pointer-events-none" style={{
              boxShadow: 'inset 0 0 20px rgba(0,0,0,0.08)',
            }} />
          </div>
        </div>

        {/* Next arrow */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextPage}
          disabled={!hasNext}
          className="shrink-0 p-2 md:p-3 rounded-full bg-bg-secondary/40 text-text-secondary hover:text-accent-gold hover:bg-bg-secondary/70 disabled:opacity-15 disabled:cursor-default cursor-pointer transition-all"
        >
          <ChevronRight size={20} />
        </motion.button>
      </div>
    </motion.div>
  );
}
