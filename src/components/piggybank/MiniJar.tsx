import { motion } from 'framer-motion';

interface Props {
  year: number;
  noteCount: number;
  onClick: () => void;
}

export default function MiniJar({ year, noteCount, onClick }: Props) {
  const fillPercent = Math.min(95, (noteCount / 50) * 100);

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -6, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex flex-col items-center gap-2 cursor-pointer group"
    >
      <div className="relative w-16 h-24">
        {/* Jar neck */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-3 rounded-t-sm glass-effect border-b-0" />
        {/* Cork/lid */}
        <div
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 rounded-t-md"
          style={{ background: 'linear-gradient(180deg, #b8956a, #8a6840)' }}
        />
        {/* Jar body */}
        <div className="absolute top-3 inset-x-0 bottom-0 rounded-b-xl glass-effect overflow-hidden">
          {/* Fill level */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 rounded-b-lg"
            initial={{ height: 0 }}
            animate={{ height: `${fillPercent}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            style={{
              background: 'linear-gradient(180deg, rgba(246,211,101,0.3), rgba(245,163,181,0.3), rgba(196,181,224,0.3))',
            }}
          />
          {/* Mini note indicators */}
          {noteCount > 0 && Array.from({ length: Math.min(noteCount, 8) }).map((_, i) => {
            const colors = ['#f6d365', '#f5a3b5', '#89cff0', '#98e4c8', '#c4b5e0', '#fcc89b'];
            return (
              <div
                key={i}
                className="absolute rounded-xs"
                style={{
                  width: 6,
                  height: 4,
                  backgroundColor: colors[i % colors.length],
                  opacity: 0.7,
                  bottom: `${8 + i * 10}%`,
                  left: `${20 + (i % 3) * 25}%`,
                  transform: `rotate(${-15 + (i * 17) % 30}deg)`,
                }}
              />
            );
          })}
          {/* Glass highlight */}
          <div className="absolute top-0 left-1 bottom-0 w-2 bg-gradient-to-b from-white/10 to-transparent rounded-full" />
        </div>
        {/* Hover glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" style={{
          boxShadow: '0 0 20px rgba(200, 164, 85, 0.2)',
        }} />
      </div>

      <span className="text-text-secondary text-xs font-serif group-hover:text-accent-gold transition-colors">
        {year}
      </span>
      {noteCount > 0 && (
        <span className="text-accent-gold/60 text-[10px]">
          {noteCount} {noteCount === 1 ? 'note' : 'notes'}
        </span>
      )}
    </motion.button>
  );
}
