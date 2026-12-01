import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { NOTE_COLORS, type NoteColor } from '../../types';

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (content: string, color: NoteColor) => void;
}

const COLOR_OPTIONS: NoteColor[] = ['gold', 'rose', 'sky', 'mint', 'lavender', 'peach', 'cream'];

export default function AddNoteModal({ open, onClose, onAdd }: Props) {
  const [content, setContent] = useState('');
  const [color, setColor] = useState<NoteColor>('gold');

  const handleSubmit = () => {
    if (!content.trim()) return;
    onAdd(content.trim(), color);
    setContent('');
    setColor('gold');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-full max-w-md bg-bg-secondary rounded-2xl rounded-b-none md:rounded-b-2xl p-6 shadow-2xl border border-accent-gold/10"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-accent-gold" />
                <h3 className="font-serif text-lg text-text-primary">Add a Happy Moment</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X size={18} className="text-text-secondary" />
              </button>
            </div>

            {/* Color picker */}
            <div className="flex gap-2 mb-4">
              {COLOR_OPTIONS.map((c) => (
                <motion.button
                  key={c}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-full cursor-pointer transition-all ${
                    color === c ? 'ring-2 ring-accent-gold ring-offset-2 ring-offset-bg-secondary scale-110' : 'opacity-60 hover:opacity-80'
                  }`}
                  style={{ backgroundColor: NOTE_COLORS[c] }}
                />
              ))}
            </div>

            {/* Text input */}
            <div
              className="rounded-xl p-4 mb-4 min-h-[120px]"
              style={{ backgroundColor: NOTE_COLORS[color] + '20', border: `1px solid ${NOTE_COLORS[color]}30` }}
            >
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What made you happy today?"
                spellCheck={false}
                autoCorrect="off"
                className="w-full h-28 bg-transparent text-text-primary font-handwriting text-lg resize-none outline-none placeholder:text-text-secondary/40"
                autoFocus
              />
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={!content.trim()}
              className="w-full py-3 rounded-xl font-serif font-semibold text-bg-primary cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
              style={{
                background: content.trim()
                  ? 'linear-gradient(135deg, #c8a455, #e8d5a0)'
                  : 'linear-gradient(135deg, #666, #888)',
              }}
            >
              Drop into Jar
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
