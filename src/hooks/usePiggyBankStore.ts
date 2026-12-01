import { useState, useEffect, useCallback } from 'react';
import type { GratitudeNote, NoteColor } from '../types';
import { getNotesForYear, saveNote, deleteNote, getPiggyBankYears, getAllNotes } from '../lib/storage';

export function usePiggyBankYears() {
  const [years, setYears] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const y = await getPiggyBankYears();
    setYears(y);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return { years, loading, refresh };
}

export function useNotesForYear(year: number) {
  const [notes, setNotes] = useState<GratitudeNote[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const n = await getNotesForYear(year);
    setNotes(n.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setLoading(false);
  }, [year]);

  useEffect(() => { refresh(); }, [refresh]);

  const addNote = useCallback(async (content: string, color: NoteColor) => {
    const note: GratitudeNote = {
      id: crypto.randomUUID(),
      year,
      content,
      color,
      createdAt: new Date().toISOString(),
    };
    await saveNote(note);
    setNotes((prev) => [note, ...prev]);
    return note;
  }, [year]);

  const removeNote = useCallback(async (id: string) => {
    await deleteNote(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return { notes, loading, addNote, removeNote, refresh };
}

export function useNoteCountByYear() {
  const [counts, setCounts] = useState<Map<number, number>>(new Map());

  useEffect(() => {
    getAllNotes().then((notes) => {
      const map = new Map<number, number>();
      notes.forEach((n) => map.set(n.year, (map.get(n.year) || 0) + 1));
      setCounts(map);
    });
  }, []);

  return counts;
}
