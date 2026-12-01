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
    <div className="flex flex-col items-center gap-8">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-2xl md:text-3xl gold-text tracking-wide"
      >
        My Piggy Bank
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-text-secondary/50 text-sm font-serif -mt-4 italic"
      >
        Collect your happy moments in a jar
      </motion.p>

      <div className="relative w-full max-w-3xl">
        {/* Shelf shadow on wall */}
        <div
          className="absolute -top-3 left-4 right-4 h-6 rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(0,0,0,0.12) 0%, transparent 70%)' }}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex items-end justify-center gap-6 md:gap-10 px-8 pb-5 min-h-[260px]"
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
            whileHover={{ scale: 1.08, y: -6 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateYear}
            className="flex flex-col items-center justify-center w-[72px] h-[110px] rounded-xl text-accent-gold/30 hover:text-accent-gold/60 transition-colors cursor-pointer mb-[10px]"
            style={{
              background: 'linear-gradient(180deg, rgba(200,164,85,0.04), rgba(200,164,85,0.01))',
              border: '1.5px dashed rgba(200,164,85,0.15)',
            }}
          >
            <Plus size={22} />
          </motion.button>
        </motion.div>

        {/* Wooden shelf */}
        <div className="relative">
          <div className="wood-texture h-5 rounded-b-sm" style={{
            boxShadow: '0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
          }} />
          {/* Shelf front edge highlight */}
          <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.06]" />
          <div className="wood-texture h-2 mx-3 rounded-b-sm opacity-50" />
        </div>
      </div>
    </div>
  );
}
