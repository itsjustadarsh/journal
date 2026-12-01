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

  const refresh = useCallback(async () => {
    const list = await getEntriesForYear(year);
    const map = new Map<string, JournalEntry>();
    list.forEach((e) => map.set(e.id, e));
    setEntries(map);
    setLoading(false);
  }, [year]);

  useEffect(() => { refresh(); }, [refresh]);

  return { entries, loading, refresh };
}

export function useJournalEntry(
  year: number,
  month: number,
  day: number,
  onChanged?: () => void,
) {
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
    onChanged?.();
  }, [entry, id, year, month, day, onChanged]);

  const clear = useCallback(async () => {
    if (entry) {
      await deleteJournalEntry(id);
      setEntry(null);
      onChanged?.();
    }
  }, [entry, id, onChanged]);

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
