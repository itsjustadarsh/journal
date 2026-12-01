import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Bookshelf from '../components/journal/Bookshelf';
import JarShelf from '../components/piggybank/JarShelf';
import { useJournalYears, useJournalEntryCount } from '../hooks/useJournalStore';
import { usePiggyBankYears, useNoteCountByYear } from '../hooks/usePiggyBankStore';

export default function Home() {
  const location = useLocation();
  const isPiggyBank = location.pathname.startsWith('/piggybank');

  const { years: journalYears } = useJournalYears();
  const entryCounts = useJournalEntryCount();
  const { years: piggyYears } = usePiggyBankYears();
  const noteCounts = useNoteCountByYear();

  const currentYear = new Date().getFullYear();

  const handleCreateJournalYear = () => {
    window.location.href = `/journal/${currentYear}`;
  };

  const handleCreatePiggyBankYear = () => {
    window.location.href = `/piggybank/${currentYear}`;
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 gap-8">
      <AnimatePresence mode="wait">
        {!isPiggyBank ? (
          <motion.div
            key="journal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Bookshelf
              years={journalYears.length > 0 ? journalYears : [currentYear]}
              entryCounts={entryCounts}
              onCreateYear={handleCreateJournalYear}
            />
          </motion.div>
        ) : (
          <motion.div
            key="piggybank"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <JarShelf
              years={piggyYears.length > 0 ? piggyYears : [currentYear]}
              noteCounts={noteCounts}
              onCreateYear={handleCreatePiggyBankYear}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-text-secondary/30 text-xs font-serif italic"
      >
        {isPiggyBank ? 'Collect your happiest moments' : 'Your stories, beautifully preserved'}
      </motion.p>
    </div>
  );
}
