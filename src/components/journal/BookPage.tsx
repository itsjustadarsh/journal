import { motion, AnimatePresence } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { formatDateHeader, isTodayDate, MONTH_NAMES } from '../../lib/dates';
import { useJournalEntry } from '../../hooks/useJournalStore';
import { useRef, useState, useEffect, useCallback } from 'react';
import type { JournalEntry } from '../../types';
import { MOOD_EMOJIS } from '../../types';

interface Props {
  year: number;
  month: number;
  day: number;
  isRightPage: boolean;
  pageNumber: number;
  onChanged?: () => void;
}

export default function BookPage({ year, month, day, isRightPage, pageNumber, onChanged }: Props) {
  const { entry, save, clear } = useJournalEntry(year, month, day, onChanged);
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<JournalEntry['mood']>();
  const [showMoods, setShowMoods] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const saveTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isToday = isTodayDate(year, month, day);

  useEffect(() => {
    setContent(entry?.content || '');
    setMood(entry?.mood);
    setConfirmClear(false);
  }, [entry]);

  const handleSave = useCallback((text: string, m?: JournalEntry['mood']) => {
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => {
      if (text.trim() || m) {
        save(text, m);
      }
    }, 800);
  }, [save]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    handleSave(e.target.value, mood);
  };

  const handleMoodSelect = (m: JournalEntry['mood']) => {
    setMood(m);
    setShowMoods(false);
    handleSave(content, m);
  };

  const handleClear = async () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    await clear();
    setContent('');
    setMood(undefined);
    setConfirmClear(false);
  };

  const hasContent = !!content.trim() || !!mood;

  return (
    <div className="relative h-full flex flex-col paper-texture-plain overflow-hidden">
      {/* Inner shadow on binding side */}
      <div
        className="absolute top-0 bottom-0 w-8 z-10 pointer-events-none"
        style={{
          [isRightPage ? 'left' : 'right']: 0,
          background: isRightPage
            ? 'linear-gradient(to right, rgba(0,0,0,0.08), transparent)'
            : 'linear-gradient(to left, rgba(0,0,0,0.08), transparent)',
        }}
      />

      {/* Page header */}
      <div className={`px-5 pt-4 pb-1 flex items-start justify-between ${isRightPage ? 'pl-9' : 'pr-9'}`}>
        <div className="flex-1">
          <p className="font-serif text-ink/80 text-sm font-semibold">
            {formatDateHeader(year, month, day)}
          </p>
          <p className="text-ink/40 text-[11px] mt-0.5">
            {MONTH_NAMES[month - 1]} {year}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isToday && (
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent-gold/20 text-accent-gold border border-accent-gold/30">
              Today
            </span>
          )}
          {/* Clear button */}
          {hasContent && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleClear}
              className={`p-1 rounded cursor-pointer transition-colors ${
                confirmClear
                  ? 'bg-red-500/20 text-red-600'
                  : 'text-ink/20 hover:text-ink/50'
              }`}
              title={confirmClear ? 'Click again to confirm' : 'Clear page'}
            >
              <Trash2 size={13} />
            </motion.button>
          )}
        </div>
      </div>

      {/* Mood selector */}
      <div className={`px-5 ${isRightPage ? 'pl-9' : 'pr-9'} flex items-center gap-1 mb-1`}>
        {mood && (
          <button
            onClick={() => setShowMoods(!showMoods)}
            className="text-lg cursor-pointer hover:scale-110 transition-transform"
          >
            {MOOD_EMOJIS[mood]}
          </button>
        )}
        {!mood && (
          <button
            onClick={() => setShowMoods(!showMoods)}
            className="text-[11px] text-ink/30 hover:text-ink/50 cursor-pointer transition-colors"
          >
            + mood
          </button>
        )}
        <AnimatePresence>
          {showMoods && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex gap-1 ml-1"
            >
              {Object.entries(MOOD_EMOJIS).map(([key, emoji]) => (
                <button
                  key={key}
                  onClick={() => handleMoodSelect(key as JournalEntry['mood'])}
                  className={`text-lg cursor-pointer hover:scale-125 transition-transform ${mood === key ? 'scale-125' : 'opacity-60'}`}
                >
                  {emoji}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Writing area — no lines, tighter line height */}
      <div className={`flex-1 px-5 pb-4 ${isRightPage ? 'pl-9' : 'pr-9'}`}>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          onFocus={() => setConfirmClear(false)}
          placeholder="Write your thoughts..."
          spellCheck={false}
          autoCorrect="off"
          className="w-full h-full bg-transparent text-ink font-handwriting text-lg leading-7 resize-none outline-none placeholder:text-ink/20"
        />
      </div>

      {/* Page number */}
      <div className={`absolute bottom-2 ${isRightPage ? 'right-4' : 'left-4'} text-ink/25 text-[10px] font-serif`}>
        {pageNumber}
      </div>
    </div>
  );
}
