import { format, getDaysInMonth, isToday, parseISO } from 'date-fns';

export function dateId(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function parseDateId(id: string): { year: number; month: number; day: number } {
  const d = parseISO(id);
  return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
}

export function formatDateHeader(year: number, month: number, day: number): string {
  const d = new Date(year, month - 1, day);
  return format(d, 'EEEE, MMMM do');
}

export function getDaysInMonthCount(year: number, month: number): number {
  return getDaysInMonth(new Date(year, month - 1));
}

export function isTodayDate(year: number, month: number, day: number): boolean {
  return isToday(new Date(year, month - 1, day));
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const MONTH_ABBR = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
