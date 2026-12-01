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
        initial={{ scale: 0.3, y: 100, rotate: -10 }}
        animate={{ scale: 1, y: 0, rotate: 0 }}
        exit={{ scale: 0.3, y: 100, rotate: 10, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-xl p-8 shadow-2xl"
        style={{
          backgroundColor: NOTE_COLORS[note.color],
          boxShadow: `0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px ${NOTE_COLORS[note.color]}40`,
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full bg-black/10 hover:bg-black/20 transition-colors cursor-pointer"
        >
          <X size={16} className="text-black/40" />
        </button>

        <p className="font-handwriting text-2xl text-ink leading-relaxed">
          {note.content}
        </p>

        <div className="mt-6 pt-4 border-t border-black/10">
          <p className="text-ink/40 text-sm font-serif italic">
            {format(new Date(note.createdAt), 'MMMM do, yyyy')}
          </p>
          <p className="text-ink/30 text-xs mt-1">
            {format(new Date(note.createdAt), 'h:mm a')}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
