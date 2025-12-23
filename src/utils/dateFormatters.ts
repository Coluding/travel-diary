import { format, formatDistanceToNow } from 'date-fns';
import { de } from 'date-fns/locale';

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'dd. MMMM yyyy', { locale: de });
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'dd. MMMM yyyy, HH:mm', { locale: de });
}

export function formatRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { 
    addSuffix: true, 
    locale: de 
  });
}

export function formatShortDate(date: string | Date): string {
  return format(new Date(date), 'dd.MM.yyyy', { locale: de });
}

export function formatMonthYear(date: string | Date): string {
  return format(new Date(date), 'MMMM yyyy', { locale: de });
}

