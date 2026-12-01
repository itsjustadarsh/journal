import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { staggerContainer, slideUp } from '../../lib/animations';
import BookSpine from './BookSpine';
import type { BookCoverColor } from '../../types';

const COVER_COLORS: BookCoverColor[] = ['burgundy', 'navy', 'forest', 'chocolate', 'black'];

interface Props {
  years: number[];
  entryCounts: Map<number, number>;
  onCreateYear: () => void;
}

export default function Bookshelf({ years, entryCounts, onCreateYear }: Props) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-2xl md:text-3xl gold-text tracking-wide"
      >
        My Journal
      </motion.h2>

      {/* Shelf */}
      <div className="relative w-full max-w-3xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex items-end justify-center gap-3 md:gap-4 px-8 pb-4 min-h-[220px]"
        >
          {years.map((year, i) => (
            <motion.div key={year} variants={slideUp}>
              <BookSpine
                year={year}
                color={COVER_COLORS[i % COVER_COLORS.length]}
                entryCount={entryCounts.get(year) || 0}
                onClick={() => navigate(`/journal/${year}`)}
              />
            </motion.div>
          ))}

          {/* Add year button */}
          <motion.button
            variants={slideUp}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateYear}
            className="flex items-center justify-center w-10 h-44 rounded text-accent-gold/40 hover:text-accent-gold/70 transition-colors cursor-pointer"
            style={{
              background: 'linear-gradient(180deg, rgba(200,164,85,0.06), rgba(200,164,85,0.02))',
              border: '1px solid rgba(200,164,85,0.12)',
            }}
          >
            <Plus size={20} />
          </motion.button>
        </motion.div>

        {/* Shelf surface */}
        <div className="wood-texture h-4 rounded-b-sm shadow-lg" />
        <div className="wood-texture h-2 mx-2 rounded-b-sm opacity-60" />
      </div>
    </div>
  );
}
