import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { staggerContainer, slideUp } from '../../lib/animations';
import MiniJar from './MiniJar';

interface Props {
  years: number[];
  noteCounts: Map<number, number>;
  onCreateYear: () => void;
}

export default function JarShelf({ years, noteCounts, onCreateYear }: Props) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-2xl md:text-3xl gold-text tracking-wide"
      >
        My Piggy Bank
      </motion.h2>

      <div className="relative w-full max-w-3xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex items-end justify-center gap-6 md:gap-8 px-8 pb-4 min-h-[220px]"
        >
          {years.map((year) => (
            <motion.div key={year} variants={slideUp}>
              <MiniJar
                year={year}
                noteCount={noteCounts.get(year) || 0}
                onClick={() => navigate(`/piggybank/${year}`)}
              />
            </motion.div>
          ))}

          <motion.button
            variants={slideUp}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateYear}
            className="flex flex-col items-center justify-center w-16 h-28 rounded-xl text-accent-gold/40 hover:text-accent-gold/70 transition-colors cursor-pointer"
            style={{
              background: 'linear-gradient(180deg, rgba(200,164,85,0.06), rgba(200,164,85,0.02))',
              border: '1px solid rgba(200,164,85,0.12)',
            }}
          >
            <Plus size={20} />
          </motion.button>
        </motion.div>

        <div className="wood-texture h-4 rounded-b-sm shadow-lg" />
        <div className="wood-texture h-2 mx-2 rounded-b-sm opacity-60" />
      </div>
    </div>
  );
}
