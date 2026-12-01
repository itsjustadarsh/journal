import { motion } from 'framer-motion';
import { MONTH_NAMES } from '../../lib/dates';

interface Props {
  month: number;
  year: number;
}

// Each month gets a unique color palette and seasonal motif
const MONTH_THEMES: Record<number, { gradient: string; accent: string; bgTint: string; icon: string; quote: string }> = {
  1:  { gradient: 'from-blue-200 via-slate-100 to-blue-100',   accent: '#6b8cae', bgTint: 'rgba(107,140,174,0.06)', icon: '❄️',  quote: 'A fresh beginning' },
  2:  { gradient: 'from-pink-200 via-rose-100 to-pink-100',    accent: '#d4728c', bgTint: 'rgba(212,114,140,0.06)', icon: '💕',  quote: 'Love is in the air' },
  3:  { gradient: 'from-green-200 via-emerald-100 to-lime-100', accent: '#6aab73', bgTint: 'rgba(106,171,115,0.06)', icon: '🌱',  quote: 'New growth begins' },
  4:  { gradient: 'from-pink-100 via-purple-100 to-indigo-100', accent: '#a78bbd', bgTint: 'rgba(167,139,189,0.06)', icon: '🌸',  quote: 'Blossoms everywhere' },
  5:  { gradient: 'from-yellow-100 via-green-100 to-emerald-100', accent: '#7db87d', bgTint: 'rgba(125,184,125,0.06)', icon: '🌿',  quote: 'The world in bloom' },
  6:  { gradient: 'from-amber-100 via-yellow-100 to-orange-100', accent: '#d4a843', bgTint: 'rgba(212,168,67,0.06)', icon: '☀️',  quote: 'Warmth and light' },
  7:  { gradient: 'from-sky-200 via-cyan-100 to-blue-100',      accent: '#4a9ec4', bgTint: 'rgba(74,158,196,0.06)', icon: '🌊',  quote: 'Endless summer days' },
  8:  { gradient: 'from-orange-200 via-amber-100 to-yellow-100', accent: '#d48a3c', bgTint: 'rgba(212,138,60,0.06)', icon: '🌻',  quote: 'Golden afternoons' },
  9:  { gradient: 'from-orange-100 via-amber-100 to-red-100',   accent: '#c47a3a', bgTint: 'rgba(196,122,58,0.06)', icon: '🍂',  quote: 'Autumn whispers' },
  10: { gradient: 'from-orange-200 via-red-100 to-amber-100',   accent: '#c45c3a', bgTint: 'rgba(196,92,58,0.06)',  icon: '🎃',  quote: 'Crisp & colorful' },
  11: { gradient: 'from-amber-200 via-orange-100 to-yellow-100', accent: '#b8863a', bgTint: 'rgba(184,134,58,0.06)', icon: '🍁',  quote: 'Grateful hearts' },
  12: { gradient: 'from-red-200 via-green-100 to-red-100',      accent: '#a85040', bgTint: 'rgba(168,80,64,0.06)',  icon: '✨',  quote: 'Magic in the air' },
};

export default function MonthDivider({ month, year }: Props) {
  const theme = MONTH_THEMES[month];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col items-center justify-center select-none overflow-hidden"
      style={{ backgroundColor: '#f5f0e6' }}
    >
      {/* Background color wash */}
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-40`} />

      {/* Decorative radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${theme.bgTint}, transparent 60%)`,
        }}
      />

      {/* Top ornamental border */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex items-center gap-3 mb-2"
      >
        <OrnamentLine color={theme.accent} direction="right" />
        <motion.div
          initial={{ rotate: 0, scale: 0 }}
          animate={{ rotate: 360, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="w-3 h-3 rotate-45"
          style={{ border: `1.5px solid ${theme.accent}40` }}
        />
        <OrnamentLine color={theme.accent} direction="left" />
      </motion.div>

      {/* Floral corner ornaments */}
      <CornerOrnament position="top-left" color={theme.accent} />
      <CornerOrnament position="top-right" color={theme.accent} />
      <CornerOrnament position="bottom-left" color={theme.accent} />
      <CornerOrnament position="bottom-right" color={theme.accent} />

      {/* Season icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="text-3xl mb-3"
      >
        {theme.icon}
      </motion.div>

      {/* Month name */}
      <motion.h3
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="font-serif text-4xl md:text-5xl tracking-wider font-semibold"
        style={{
          background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}cc, ${theme.accent})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: 'none',
        }}
      >
        {MONTH_NAMES[month - 1]}
      </motion.h3>

      {/* Year */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-sm mt-1 font-serif italic tracking-widest"
        style={{ color: `${theme.accent}80` }}
      >
        {year}
      </motion.p>

      {/* Seasonal quote */}
      <motion.p
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="text-xs mt-4 font-serif italic tracking-wide"
        style={{ color: `${theme.accent}60` }}
      >
        &mdash; {theme.quote} &mdash;
      </motion.p>

      {/* Bottom ornamental border */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        className="flex items-center gap-3 mt-4"
      >
        <OrnamentLine color={theme.accent} direction="right" />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: `${theme.accent}50` }}
        />
        <OrnamentLine color={theme.accent} direction="left" />
      </motion.div>

      {/* Floating accent particles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.4, 0],
            y: [0, -20, 0],
            x: [0, (i % 2 ? 5 : -5), 0],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.4,
            ease: 'easeInOut',
          }}
          style={{
            width: 4 + (i % 3) * 2,
            height: 4 + (i % 3) * 2,
            backgroundColor: theme.accent,
            left: `${15 + i * 13}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
        />
      ))}
    </motion.div>
  );
}

function OrnamentLine({ color, direction }: { color: string; direction: 'left' | 'right' }) {
  return (
    <div className="flex items-center gap-1">
      <div
        className="w-8 h-px"
        style={{
          background: direction === 'right'
            ? `linear-gradient(to right, transparent, ${color}50)`
            : `linear-gradient(to left, transparent, ${color}50)`,
        }}
      />
      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: `${color}30` }} />
      <div
        className="w-12 h-px"
        style={{
          background: direction === 'right'
            ? `linear-gradient(to right, ${color}30, ${color}60)`
            : `linear-gradient(to left, ${color}30, ${color}60)`,
        }}
      />
    </div>
  );
}

function CornerOrnament({ position, color }: { position: string; color: string }) {
  const posClasses: Record<string, string> = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4 -scale-x-100',
    'bottom-left': 'bottom-4 left-4 -scale-y-100',
    'bottom-right': 'bottom-4 right-4 -scale-x-100 -scale-y-100',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className={`absolute ${posClasses[position]} pointer-events-none`}
    >
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path
          d="M2 38C2 38 2 20 2 12C2 6 6 2 12 2C20 2 28 2 28 2"
          stroke={`${color}30`}
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M6 34C6 34 6 20 6 14C6 10 10 6 14 6C20 6 24 6 24 6"
          stroke={`${color}20`}
          strokeWidth="1"
          fill="none"
        />
        <circle cx="4" cy="10" r="1.5" fill={`${color}25`} />
        <circle cx="10" cy="4" r="1.5" fill={`${color}25`} />
      </svg>
    </motion.div>
  );
}
