export interface JournalEntry {
  id: string; // "YYYY-MM-DD"
  year: number;
  month: number; // 1-12
  day: number;
  content: string;
  mood?: 'great' | 'good' | 'okay' | 'rough' | 'terrible';
  createdAt: string;
  updatedAt: string;
}

export type BookCoverColor = 'burgundy' | 'navy' | 'forest' | 'chocolate' | 'black';

export interface GratitudeNote {
  id: string;
  year: number;
  content: string;
  color: NoteColor;
  createdAt: string;
}

export type NoteColor = 'gold' | 'rose' | 'sky' | 'mint' | 'lavender' | 'peach' | 'cream';

export const NOTE_COLORS: Record<NoteColor, string> = {
  gold: '#f6d365',
  rose: '#f5a3b5',
  sky: '#89cff0',
  mint: '#98e4c8',
  lavender: '#c4b5e0',
  peach: '#fcc89b',
  cream: '#f5f0e6',
};

export const BOOK_COLORS: Record<BookCoverColor, string> = {
  burgundy: '#5c1a1a',
  navy: '#1a2a4a',
  forest: '#1a3a2a',
  chocolate: '#3a2010',
  black: '#1a1a1a',
};

export const MOOD_EMOJIS: Record<string, string> = {
  great: '😄',
  good: '🙂',
  okay: '😐',
  rough: '😔',
  terrible: '😢',
};
