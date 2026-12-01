import type { JournalEntry, GratitudeNote } from '../types';

const DB_NAME = 'journal-piggybank';
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('journal-entries')) {
        db.createObjectStore('journal-entries', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('gratitude-notes')) {
        const store = db.createObjectStore('gratitude-notes', { keyPath: 'id' });
        store.createIndex('year', 'year', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function tx(storeName: string, mode: IDBTransactionMode): Promise<{ store: IDBObjectStore; complete: Promise<void> }> {
  return openDB().then((db) => {
    const transaction = db.transaction(storeName, mode);
    const store = transaction.objectStore(storeName);
    const complete = new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
    return { store, complete };
  });
}

function request<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Journal
export async function getJournalEntry(id: string): Promise<JournalEntry | undefined> {
  const { store } = await tx('journal-entries', 'readonly');
  return request(store.get(id));
}

export async function deleteJournalEntry(id: string): Promise<void> {
  const { store, complete } = await tx('journal-entries', 'readwrite');
  store.delete(id);
  await complete;
}

export async function saveJournalEntry(entry: JournalEntry): Promise<void> {
  const { store, complete } = await tx('journal-entries', 'readwrite');
  store.put(entry);
  await complete;
}

export async function getAllJournalEntries(): Promise<JournalEntry[]> {
  const { store } = await tx('journal-entries', 'readonly');
  return request(store.getAll());
}

export async function getJournalYears(): Promise<number[]> {
  const entries = await getAllJournalEntries();
  const years = new Set(entries.map((e) => e.year));
  return Array.from(years).sort((a, b) => b - a);
}

export async function getEntriesForYear(year: number): Promise<JournalEntry[]> {
  const entries = await getAllJournalEntries();
  return entries.filter((e) => e.year === year);
}

// Gratitude Notes
export async function getNotesForYear(year: number): Promise<GratitudeNote[]> {
  const { store } = await tx('gratitude-notes', 'readonly');
  const index = store.index('year');
  return request(index.getAll(year));
}

export async function getAllNotes(): Promise<GratitudeNote[]> {
  const { store } = await tx('gratitude-notes', 'readonly');
  return request(store.getAll());
}

export async function saveNote(note: GratitudeNote): Promise<void> {
  const { store, complete } = await tx('gratitude-notes', 'readwrite');
  store.put(note);
  await complete;
}

export async function deleteNote(id: string): Promise<void> {
  const { store, complete } = await tx('gratitude-notes', 'readwrite');
  store.delete(id);
  await complete;
}

export async function getPiggyBankYears(): Promise<number[]> {
  const notes = await getAllNotes();
  const years = new Set(notes.map((n) => n.year));
  return Array.from(years).sort((a, b) => b - a);
}

// Export / Import
interface ExportData {
  version: 1;
  exportedAt: string;
  journalEntries: JournalEntry[];
  gratitudeNotes: GratitudeNote[];
}

export async function exportAllData(): Promise<string> {
  const journalEntries = await getAllJournalEntries();
  const gratitudeNotes = await getAllNotes();
  const data: ExportData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    journalEntries,
    gratitudeNotes,
  };
  return JSON.stringify(data, null, 2);
}

export async function importData(json: string): Promise<{ entries: number; notes: number }> {
  const data: ExportData = JSON.parse(json);
  if (data.version !== 1) throw new Error('Unsupported export version');

  let entries = 0;
  let notes = 0;

  for (const entry of data.journalEntries) {
    await saveJournalEntry(entry);
    entries++;
  }
  for (const note of data.gratitudeNotes) {
    await saveNote(note);
    notes++;
  }

  return { entries, notes };
}
