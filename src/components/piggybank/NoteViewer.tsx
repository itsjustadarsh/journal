import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { GratitudeNote } from '../../types';
import { NOTE_COLORS } from '../../types';
import { format } from 'date-fns';

interface Props {
  note: GratitudeNote;
  onClose: () => void;
}

export default function NoteViewer({ note, onClose }: Props) {
  const color = NOTE_COLORS[note.color];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Note card */}
      <motion.div
        initial={{ scale: 0.2, y: 150, rotate: -15 }}
        animate={{ scale: 1, y: 0, rotate: 0 }}
        exit={{ scale: 0.2, y: 150, rotate: 12, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm"
      >
        {/* Paper with realistic texture */}
        <div
          className="relative rounded-lg p-8 pb-6"
          style={{
            backgroundColor: color,
            backgroundImage: `
              radial-gradient(ellipse at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 20%, rgba(0,0,0,0.03) 0%, transparent 40%)
            `,
            boxShadow: `
              0 25px 60px rgba(0,0,0,0.3),
              0 0 0 1px rgba(0,0,0,0.05),
              inset 0 1px 0 rgba(255,255,255,0.3),
              inset 0 -1px 0 rgba(0,0,0,0.05)
            `,
          }}
        >
          {/* Paper fold corner */}
          <div
            className="absolute top-0 right-0 w-0 h-0"
            style={{
              borderStyle: 'solid',
              borderWidth: '0 28px 28px 0',
              borderColor: 'transparent rgba(26,20,16,0.85) transparent transparent',
              borderRadius: '0 8px 0 0',
            }}
          />
          <div
            className="absolute top-0 right-0"
            style={{
              width: 28,
              height: 28,
              background: `linear-gradient(135deg, ${color} 40%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.04) 100%)`,
              borderRadius: '0 8px 0 0',
            }}
          />

          <button
            onClick={onClose}
            className="absolute top-3 left-3 p-1.5 rounded-full bg-black/8 hover:bg-black/15 transition-colors cursor-pointer"
          >
            <X size={14} className="text-black/35" />
          </button>

          <p className="font-handwriting text-2xl text-ink leading-relaxed mt-2">
            {note.content}
          </p>

          <div className="mt-8 pt-4 border-t border-black/8">
            <p className="text-ink/35 text-sm font-serif italic">
              {format(new Date(note.createdAt), 'MMMM do, yyyy')}
            </p>
            <p className="text-ink/25 text-xs mt-1 font-serif">
              {format(new Date(note.createdAt), 'h:mm a')}
            </p>
          </div>

          {/* Subtle paper grain overlay */}
          <div
            className="absolute inset-0 pointer-events-none rounded-lg opacity-[0.03]"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
