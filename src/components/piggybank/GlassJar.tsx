import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import type { GratitudeNote } from '../../types';
import { NOTE_COLORS } from '../../types';
import { format } from 'date-fns';

interface Props {
  notes: GratitudeNote[];
  newNoteId: string | null;
}

export default function GlassJar({ notes, newNoteId }: Props) {
  const [hoveredNote, setHoveredNote] = useState<GratitudeNote | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const fillPercent = Math.min(90, (notes.length / 80) * 100);

  const notePositions = notes.map((note, i) => {
    const hash = note.id.charCodeAt(0) + note.id.charCodeAt(note.id.length - 1);
    return {
      x: 12 + ((hash * 37 + i * 29) % 60),
      y: 88 - (i * (75 / Math.max(notes.length, 1))),
      rotate: -25 + ((hash * 13 + i * 17) % 50),
      scale: 0.75 + (Math.sin(i * 1.7 + hash * 0.3) * 0.2),
      foldAngle: 2 + (hash % 8),
    };
  });

  return (
    <div className="relative w-72 md:w-[340px] mx-auto" style={{ height: 480 }}>
      {/* SVG Jar */}
      <svg
        viewBox="0 0 240 360"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ filter: 'drop-shadow(0 12px 40px rgba(0,0,0,0.25))' }}
      >
        <defs>
          <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.04)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
          </linearGradient>
          <linearGradient id="leftHighlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="rightHighlight" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="corkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c9a06c" />
            <stop offset="30%" stopColor="#b8926a" />
            <stop offset="60%" stopColor="#9a7a52" />
            <stop offset="100%" stopColor="#87693f" />
          </linearGradient>
          <pattern id="corkTexture" x="0" y="0" width="8" height="6" patternUnits="userSpaceOnUse">
            <rect width="8" height="6" fill="transparent" />
            <circle cx="2" cy="2" r="0.8" fill="rgba(0,0,0,0.08)" />
            <circle cx="6" cy="4" r="0.6" fill="rgba(0,0,0,0.06)" />
            <circle cx="4" cy="1" r="0.5" fill="rgba(255,255,255,0.05)" />
          </pattern>
        </defs>

        {/* Cork */}
        <rect x="82" y="8" width="76" height="28" rx="4" fill="url(#corkGrad)" />
        <rect x="82" y="8" width="76" height="28" rx="4" fill="url(#corkTexture)" />
        <line x1="84" y1="14" x2="156" y2="14" stroke="rgba(0,0,0,0.06)" strokeWidth="0.5" />
        <line x1="84" y1="20" x2="156" y2="20" stroke="rgba(0,0,0,0.05)" strokeWidth="0.5" />
        <line x1="84" y1="26" x2="156" y2="26" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5" />
        <rect x="82" y="8" width="76" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
        <rect x="82" y="30" width="76" height="6" rx="2" fill="rgba(0,0,0,0.12)" />

        {/* Jar neck */}
        <path d="M 85 36 L 85 70 C 85 70 50 72 50 72 L 50 70 C 70 68 85 60 85 36 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <path d="M 155 36 L 155 70 C 155 70 190 72 190 72 L 190 70 C 170 68 155 60 155 36 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <path d="M 82 36 L 158 36" stroke="rgba(255,255,255,0.15)" strokeWidth="2" fill="none" />

        {/* Jar body */}
        <path d="M 50 70 C 30 100 20 140 20 180 L 20 310 C 20 340 50 350 120 350 C 190 350 220 340 220 310 L 220 180 C 220 140 210 100 190 70 Z" fill="url(#glassGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <ellipse cx="120" cy="345" rx="95" ry="8" fill="rgba(0,0,0,0.08)" />

        {/* Glass highlights */}
        <path d="M 42 90 C 32 130 28 180 30 260 L 36 260 C 34 180 38 130 48 90 Z" fill="url(#leftHighlight)" />
        <path d="M 200 100 C 208 140 210 180 208 240 L 204 240 C 206 180 204 140 196 100 Z" fill="url(#rightHighlight)" />
      </svg>

      {/* Fill level */}
      <motion.div
        className="absolute rounded-b-[24px] pointer-events-none"
        initial={{ height: 0 }}
        animate={{ height: `${fillPercent * 0.72}%` }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{
          bottom: '3.5%',
          left: '10%',
          right: '10%',
          background: 'linear-gradient(180deg, rgba(246,211,101,0.07) 0%, rgba(245,163,181,0.1) 50%, rgba(196,181,224,0.13) 100%)',
        }}
      />

      {/* Notes inside jar */}
      <div className="absolute overflow-hidden" style={{ top: '20%', bottom: '4%', left: '10%', right: '10%', borderRadius: '0 0 24px 24px' }}>
        <AnimatePresence>
          {notes.map((note, i) => {
            const pos = notePositions[i];
            if (!pos) return null;
            const isNew = note.id === newNoteId;
            const isHovered = hoveredNote?.id === note.id;
            const noteColor = NOTE_COLORS[note.color];

            return (
              <motion.div
                key={note.id}
                initial={isNew ? { y: -300, x: `${pos.x}%`, opacity: 0, rotate: 0, scale: 0.3 } : false}
                animate={{
                  x: `${pos.x}%`,
                  y: `${pos.y}%`,
                  rotate: isHovered ? 0 : pos.rotate,
                  scale: isHovered ? pos.scale * 1.3 : pos.scale,
                  opacity: 1,
                }}
                transition={isNew
                  ? { type: 'spring', stiffness: 180, damping: 14, delay: 0.3 }
                  : { type: 'spring', stiffness: 400, damping: 30 }
                }
                onMouseEnter={(e) => {
                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                  const parentRect = (e.currentTarget as HTMLElement).offsetParent?.getBoundingClientRect();
                  if (parentRect) {
                    setHoverPos({
                      x: rect.left - parentRect.left + rect.width / 2,
                      y: rect.top - parentRect.top,
                    });
                  }
                  setHoveredNote(note);
                }}
                onMouseLeave={() => setHoveredNote(null)}
                className="absolute w-12 h-9 md:w-14 md:h-10 cursor-pointer"
                style={{ left: 0, top: 0, transformOrigin: 'center', zIndex: isHovered ? 20 : 1 }}
              >
                <div
                  className="w-full h-full rounded-[2px]"
                  style={{
                    backgroundColor: noteColor,
                    boxShadow: isHovered
                      ? `0 4px 12px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)`
                      : `1px 2px 4px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.3)`,
                  }}
                >
                  {/* Paper fold */}
                  <div
                    className="absolute top-0 right-0 w-0 h-0"
                    style={{
                      borderStyle: 'solid',
                      borderWidth: `0 ${pos.foldAngle + 4}px ${pos.foldAngle + 4}px 0`,
                      borderColor: `transparent rgba(0,0,0,0.08) transparent transparent`,
                    }}
                  />
                  <div className="w-full h-full overflow-hidden px-1.5 py-1">
                    <p className="text-[5px] md:text-[6px] text-black/30 leading-tight font-handwriting line-clamp-3">
                      {note.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Hover preview card - floats above the note */}
      <AnimatePresence>
        {hoveredNote && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute pointer-events-none z-40"
            style={{
              left: Math.max(10, Math.min(hoverPos.x - 90, 160)),
              top: Math.max(60, hoverPos.y - 8),
              width: 200,
              transform: 'translateY(-100%)',
            }}
          >
            <div
              className="rounded-lg p-3 shadow-xl"
              style={{
                backgroundColor: NOTE_COLORS[hoveredNote.color],
                boxShadow: `0 12px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.25)`,
              }}
            >
              {/* Fold corner */}
              <div
                className="absolute top-0 right-0 w-0 h-0"
                style={{
                  borderStyle: 'solid',
                  borderWidth: '0 14px 14px 0',
                  borderColor: 'transparent rgba(0,0,0,0.06) transparent transparent',
                  borderRadius: '0 8px 0 0',
                }}
              />
              <p className="text-[13px] text-ink/80 leading-relaxed font-handwriting">
                {hoveredNote.content}
              </p>
              <p className="text-[9px] text-ink/30 mt-2 font-serif italic">
                {format(new Date(hoveredNote.createdAt), 'MMM d, yyyy')}
              </p>
            </div>
            {/* Little arrow pointing down */}
            <div
              className="mx-auto w-0 h-0"
              style={{
                borderLeft: '6px solid transparent',
                borderRight: '6px solid transparent',
                borderTop: `6px solid ${NOTE_COLORS[hoveredNote.color]}`,
                width: 0,
                marginLeft: Math.min(Math.max(hoverPos.x - Math.max(10, Math.min(hoverPos.x - 90, 160)) - 6, 20), 180),
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shimmer sweep */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ top: '20%', bottom: '4%', left: '10%', right: '10%', overflow: 'hidden', borderRadius: '0 0 24px 24px' }}
      >
        <motion.div
          className="absolute top-0 bottom-0 w-20"
          animate={{ left: ['-30%', '130%'] }}
          transition={{ duration: 5, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)',
          }}
        />
      </motion.div>

      {/* Empty state */}
      {notes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ top: '30%', bottom: '10%' }}>
          <p className="text-white/12 text-sm font-serif italic text-center px-12">
            Add your first happy moment...
          </p>
        </div>
      )}

      {/* Note count label */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-text-secondary/40 text-xs font-serif whitespace-nowrap pointer-events-none">
        {notes.length} {notes.length === 1 ? 'moment' : 'moments'} collected
      </div>
    </div>
  );
}
