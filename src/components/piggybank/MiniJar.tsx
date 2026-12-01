import { motion } from 'framer-motion';

interface Props {
  year: number;
  noteCount: number;
  onClick: () => void;
}

export default function MiniJar({ year, noteCount, onClick }: Props) {
  const fillPercent = Math.min(90, (noteCount / 50) * 100);
  const miniNotes = Math.min(noteCount, 6);
  const noteColors = ['#f6d365', '#f5a3b5', '#89cff0', '#98e4c8', '#c4b5e0', '#fcc89b'];

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -8, scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="flex flex-col items-center gap-2.5 cursor-pointer group"
    >
      <div className="relative" style={{ width: 72, height: 110 }}>
        <svg
          viewBox="0 0 72 110"
          className="absolute inset-0 w-full h-full"
          style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.2))' }}
        >
          <defs>
            <linearGradient id={`miniGlass-${year}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.03)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.07)" />
            </linearGradient>
            <linearGradient id={`miniCork-${year}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c4a06a" />
              <stop offset="50%" stopColor="#a48652" />
              <stop offset="100%" stopColor="#8a6840" />
            </linearGradient>
            <clipPath id={`miniJarClip-${year}`}>
              <path d="M 15 28 C 8 38 5 48 5 58 L 5 92 C 5 100 15 105 36 105 C 57 105 67 100 67 92 L 67 58 C 67 48 64 38 57 28 Z" />
            </clipPath>
          </defs>

          {/* Cork */}
          <rect x="24" y="4" width="24" height="10" rx="2" fill={`url(#miniCork-${year})`} />
          <rect x="24" y="4" width="24" height="3" rx="2" fill="rgba(255,255,255,0.08)" />
          <line x1="25" y1="8" x2="47" y2="8" stroke="rgba(0,0,0,0.06)" strokeWidth="0.4" />
          <line x1="25" y1="11" x2="47" y2="11" stroke="rgba(0,0,0,0.04)" strokeWidth="0.4" />

          {/* Jar neck */}
          <path
            d="M 25 14 C 25 14 15 22 15 28 M 47 14 C 47 14 57 22 57 28"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.2"
          />
          <line x1="24" y1="14" x2="48" y2="14" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />

          {/* Jar body - stronger outline */}
          <path
            d="M 15 28 C 8 38 5 48 5 58 L 5 92 C 5 100 15 105 36 105 C 57 105 67 100 67 92 L 67 58 C 67 48 64 38 57 28 Z"
            fill={`url(#miniGlass-${year})`}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />

          {/* Fill level */}
          <rect
            x="6"
            y={28 + (77 * (1 - fillPercent / 100))}
            width="60"
            height={77 * (fillPercent / 100)}
            fill="rgba(200,180,140,0.08)"
            clipPath={`url(#miniJarClip-${year})`}
          >
            <animate
              attributeName="height"
              from="0"
              to={77 * (fillPercent / 100)}
              dur="1s"
              fill="freeze"
            />
          </rect>

          {/* Mini notes inside */}
          {miniNotes > 0 && Array.from({ length: miniNotes }).map((_, i) => (
            <rect
              key={i}
              x={14 + (i % 3) * 14}
              y={68 + Math.floor(i / 3) * 14 - (fillPercent > 50 ? 10 : 0)}
              width={8}
              height={5}
              rx={0.5}
              fill={noteColors[i % noteColors.length]}
              opacity={0.6}
              transform={`rotate(${-12 + (i * 19) % 24}, ${18 + (i % 3) * 14}, ${70 + Math.floor(i / 3) * 14})`}
              clipPath={`url(#miniJarClip-${year})`}
            />
          ))}

          {/* Note count number centered in jar */}
          {noteCount > 0 && (
            <text
              x="36"
              y="72"
              textAnchor="middle"
              dominantBaseline="central"
              fill="rgba(255,255,255,0.5)"
              fontSize="16"
              fontWeight="600"
              fontFamily="'Playfair Display', Georgia, serif"
            >
              {noteCount}
            </text>
          )}

          {/* Left glass highlight */}
          <path
            d="M 12 35 C 9 50 8 65 9 85 L 11 85 C 10 65 11 50 14 35 Z"
            fill="rgba(255,255,255,0.1)"
          />

          {/* Bottom curve */}
          <ellipse cx="36" cy="103" rx="28" ry="3" fill="rgba(0,0,0,0.06)" />
        </svg>

        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
          style={{ boxShadow: '0 0 24px rgba(200, 164, 85, 0.25)' }}
        />
      </div>

      <span className="text-text-secondary text-xs font-serif group-hover:text-accent-gold transition-colors duration-200">
        {year}
      </span>
      {noteCount > 0 && (
        <span className="text-accent-gold/50 text-[10px] -mt-1">
          {noteCount} {noteCount === 1 ? 'note' : 'notes'}
        </span>
      )}
    </motion.button>
  );
}
