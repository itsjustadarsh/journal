import { motion } from 'framer-motion';
import { BOOK_COLORS, type BookCoverColor } from '../../types';

interface Props {
  year: number;
  color: BookCoverColor;
  entryCount: number;
  onClick: () => void;
}

export default function BookSpine({ year, color, entryCount, onClick }: Props) {
  // Thickness varies with entry count: min 40px, max 70px
  const thickness = Math.min(70, Math.max(40, 30 + entryCount * 0.15));

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -8, rotateZ: -2 }}
      whileTap={{ scale: 0.97 }}
      className="relative cursor-pointer group"
      style={{ width: thickness }}
    >
      <div
        className="leather-texture rounded-sm shadow-lg relative overflow-hidden"
        style={{
          backgroundColor: BOOK_COLORS[color],
          width: thickness,
          height: 180,
        }}
      >
        {/* Gold edge lines */}
        <div className="absolute top-3 left-1 right-1 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
        <div className="absolute bottom-3 left-1 right-1 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />

        {/* Year text - rotated */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="gold-text font-serif text-sm font-bold tracking-widest whitespace-nowrap"
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)',
            }}
          >
            {year}
          </span>
        </div>

        {/* Page edges (right side) */}
        <div
          className="absolute top-2 bottom-2 right-0 w-1"
          style={{
            background: 'repeating-linear-gradient(180deg, #f5f0e6 0px, #f5f0e6 1px, #e8dcc8 1px, #e8dcc8 2px)',
          }}
        />

        {/* Hover glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-amber-500/10 to-transparent" />
      </div>

      {/* Entry count badge */}
      {entryCount > 0 && (
        <div className="absolute -top-2 -right-2 bg-accent-gold text-bg-primary text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-md">
          {entryCount > 99 ? '99+' : entryCount}
        </div>
      )}
    </motion.button>
  );
}
