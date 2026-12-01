import { useState, useEffect, useCallback } from 'react';
import type { JournalEntry } from '../types';
import {
  getJournalEntry,
  saveJournalEntry,
  deleteJournalEntry,
  getEntriesForYear,
  getJournalYears,
  getAllJournalEntries,
} from '../lib/storage';
import { dateId } from '../lib/dates';

export function useJournalYears() {
  const [years, setYears] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const y = await getJournalYears();
    setYears(y);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return { years, loading, refresh };
}

export function useJournalEntriesForYear(year: number) {
  const [entries, setEntries] = useState<Map<string, JournalEntry>>(new Map());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEntriesForYear(year).then((list) => {
      const map = new Map<string, JournalEntry>();
      list.forEach((e) => map.set(e.id, e));
      setEntries(map);
      setLoading(false);
    });
  }, [year]);

  return { entries, loading };
}

export function useJournalEntry(year: number, month: number, day: number) {
  const id = dateId(year, month, day);
  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getJournalEntry(id).then((e) => {
      setEntry(e || null);
      setLoading(false);
    });
  }, [id]);

  const save = useCallback(async (content: string, mood?: JournalEntry['mood']) => {
    const now = new Date().toISOString();
    const updated: JournalEntry = entry
      ? { ...entry, content, mood, updatedAt: now }
      : { id, year, month, day, content, mood, createdAt: now, updatedAt: now };
    await saveJournalEntry(updated);
    setEntry(updated);
  }, [entry, id, year, month, day]);

  const clear = useCallback(async () => {
    if (entry) {
      await deleteJournalEntry(id);
      setEntry(null);
    }
  }, [entry, id]);

  return { entry, loading, save, clear };
}

export function useJournalEntryCount() {
  const [counts, setCounts] = useState<Map<number, number>>(new Map());

  useEffect(() => {
    getAllJournalEntries().then((entries) => {
      const map = new Map<number, number>();
      entries.forEach((e) => map.set(e.year, (map.get(e.year) || 0) + 1));
      setCounts(map);
    });
  }, []);

  return counts;
}
