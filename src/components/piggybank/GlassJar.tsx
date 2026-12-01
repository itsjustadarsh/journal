import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import type { GratitudeNote } from '../../types';
import { NOTE_COLORS } from '../../types';
import NoteViewer from './NoteViewer';
interface Props {
  notes: GratitudeNote[];
  newNoteId: string | null;
}

export default function GlassJar({ notes, newNoteId }: Props) {
  const [selectedNote, setSelectedNote] = useState<GratitudeNote | null>(null);
  const fillPercent = Math.min(95, (notes.length / 100) * 100);

  // Calculate note positions inside jar
  const notePositions = notes.map((_, i) => ({
    x: 10 + ((i * 37) % 70),
    y: 85 - (i * (70 / Math.max(notes.length, 1))),
    rotate: -20 + ((i * 23) % 40),
    scale: 0.8 + (Math.sin(i * 1.3) * 0.2),
  }));

  return (
    <>
      <div className="relative w-64 md:w-80 h-[400px] md:h-[480px] mx-auto">
        {/* Cork lid */}
        <motion.div
          className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 md:w-32 h-6 rounded-t-lg z-10"
          style={{
            background: 'linear-gradient(180deg, #c4a06a, #8a6840 40%, #7a5830)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}
          whileHover={{ y: -2 }}
        >
          <div className="absolute inset-x-0 top-1 h-px bg-white/10" />
          <div className="absolute inset-x-0 top-3 h-px bg-black/10" />
        </motion.div>

        {/* Jar neck */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-24 md:w-28 h-8"
          style={{
            background: 'rgba(255,255,255,0.05)',
            borderLeft: '2px solid rgba(255,255,255,0.15)',
            borderRight: '2px solid rgba(255,255,255,0.15)',
          }}
        />

        {/* Jar body */}
        <div
          className="absolute top-8 inset-x-0 bottom-0 rounded-b-3xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '2px solid rgba(255,255,255,0.12)',
            borderTop: 'none',
            boxShadow: 'inset 0 0 30px rgba(255,255,255,0.03), 0 10px 40px rgba(0,0,0,0.2)',
          }}
        >
          {/* Fill level gradient */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 rounded-b-3xl"
            initial={{ height: 0 }}
            animate={{ height: `${fillPercent}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{
              background: 'linear-gradient(180deg, rgba(246,211,101,0.08) 0%, rgba(245,163,181,0.12) 50%, rgba(196,181,224,0.15) 100%)',
            }}
          />

          {/* Notes inside jar */}
          <AnimatePresence>
            {notes.map((note, i) => {
              const pos = notePositions[i];
              if (!pos) return null;
              const isNew = note.id === newNoteId;

              return (
                <motion.button
                  key={note.id}
                  initial={isNew ? { y: -200, x: pos.x, opacity: 0, rotate: 0, scale: 0.5 } : false}
                  animate={{
                    x: `${pos.x}%`,
                    y: `${pos.y}%`,
                    rotate: pos.rotate,
                    scale: pos.scale,
                    opacity: 1,
                  }}
                  transition={isNew
                    ? { type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }
                    : { duration: 0.5 }
                  }
                  whileHover={{ scale: pos.scale * 1.3, zIndex: 20, rotate: 0 }}
                  onClick={() => setSelectedNote(note)}
                  className="absolute w-12 h-9 md:w-14 md:h-10 rounded-sm cursor-pointer shadow-md"
                  style={{
                    backgroundColor: NOTE_COLORS[note.color],
                    transformOrigin: 'center',
                    left: 0,
                    top: 0,
                  }}
                >
                  <div className="w-full h-full overflow-hidden px-1 py-0.5">
                    <p className="text-[6px] md:text-[7px] text-black/40 leading-tight font-handwriting truncate">
                      {note.content}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>

          {/* Glass highlight (left side) */}
          <div
            className="absolute top-0 left-3 bottom-0 w-4 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 50%, transparent 100%)',
              borderRadius: '0 0 0 20px',
            }}
          />

          {/* Glass highlight (right shimmer) */}
          <div className="absolute top-0 right-6 bottom-0 w-1 pointer-events-none opacity-40"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.1), transparent 60%)',
            }}
          />

          {/* Shimmer sweep */}
          <motion.div
            className="absolute top-0 bottom-0 w-16 pointer-events-none"
            animate={{ left: ['-20%', '120%'] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
            }}
          />

          {/* Empty state */}
          {notes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-white/15 text-sm font-serif italic text-center px-8">
                Add your first happy moment...
              </p>
            </div>
          )}
        </div>

        {/* Note count */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-text-secondary/50 text-xs font-serif">
          {notes.length} {notes.length === 1 ? 'moment' : 'moments'} collected
        </div>
      </div>

      {/* Note viewer modal */}
      <AnimatePresence>
        {selectedNote && (
          <NoteViewer note={selectedNote} onClose={() => setSelectedNote(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
