import { z } from 'zod';

export const PROCESSING_AVAILABLE = false;
export const PROCESSING_MODES = ['quick', 'color'] as const;
export type ProcessingMode = (typeof PROCESSING_MODES)[number];

const linkSchema = z.string().trim().min(1).max(2048).url().refine((value) => {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password;
  } catch { return false; }
});

export function validateLink(value: string): string | null {
  return linkSchema.safeParse(value).success ? null : 'צריך קישור מלא ותקין שמתחיל ב־https://';
}

export function validateFile(file: Pick<File, 'name' | 'size' | 'type'>): string | null {
  if (!file.size) return 'הקובץ ריק. נסו קובץ אחר.';
  if (!/\.(mp3|wav|m4a|aac|ogg|flac|mp4|mov|webm)$/i.test(file.name)) return 'בחרו קובץ אודיו או וידאו.';
  if (file.type && !file.type.startsWith('audio/') && !file.type.startsWith('video/')) return 'סוג הקובץ אינו אודיו או וידאו.';
  return null;
}

export function formatTime(seconds: number) {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(safe / 60).toString().padStart(2, '0')}:${(safe % 60).toString().padStart(2, '0')}`;
}