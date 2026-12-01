import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus } from 'lucide-react';
import { useState, useCallback } from 'react';
import { useNotesForYear } from '../hooks/usePiggyBankStore';
import GlassJar from '../components/piggybank/GlassJar';
import AddNoteModal from '../components/piggybank/AddNoteModal';
import NoteExplosion from '../components/piggybank/NoteExplosion';
import type { NoteColor } from '../types';

export default function PiggyBank() {
  const { year: yearStr } = useParams();
  const navigate = useNavigate();
  const year = parseInt(yearStr || String(new Date().getFullYear()));
  const { notes, addNote } = useNotesForYear(year);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newNoteId, setNewNoteId] = useState<string | null>(null);
  const [explosionActive, setExplosionActive] = useState(false);
  const [explosionColor, setExplosionColor] = useState<NoteColor>('gold');

  const handleAddNote = useCallback(async (content: string, color: NoteColor) => {
    const note = await addNote(content, color);
    setNewNoteId(note.id);
    setExplosionColor(color);

    setTimeout(() => {
      setExplosionActive(true);
      setTimeout(() => setExplosionActive(false), 1000);
    }, 600);

    setTimeout(() => setNewNoteId(null), 2000);
  }, [addNote]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col items-center px-4 md:px-8"
    >
      {/* Header row */}
      <div className="w-full max-w-lg flex items-center justify-between mb-8">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/piggybank')}
          className="flex items-center gap-2 text-text-secondary hover:text-accent-gold transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span className="text-sm font-serif">Back</span>
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-xl gold-text tracking-widest"
        >
          {year}
        </motion.h1>

        <span className="text-text-secondary/35 text-xs font-serif">
          {notes.length} notes
        </span>
      </div>

      {/* Jar */}
      <div className="relative">
        <GlassJar notes={notes} newNoteId={newNoteId} />
        <NoteExplosion active={explosionActive} color={explosionColor} />
      </div>

      {/* Add note button */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        animate={{ boxShadow: ['0 0 12px rgba(200,164,85,0.15)', '0 0 28px rgba(200,164,85,0.35)', '0 0 12px rgba(200,164,85,0.15)'] }}
        transition={{ boxShadow: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } }}
        onClick={() => setShowAddModal(true)}
        className="mt-14 flex items-center gap-2.5 px-8 py-3.5 rounded-full cursor-pointer"
        style={{
          background: 'linear-gradient(135deg, #c8a455, #e8d5a0)',
          boxShadow: '0 4px 16px rgba(200,164,85,0.25)',
        }}
      >
        <Plus size={18} className="text-bg-primary" />
        <span className="text-bg-primary font-serif font-semibold text-sm tracking-wide">Add Happy Moment</span>
      </motion.button>

      <AddNoteModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddNote}
      />
    </motion.div>
  );
}
