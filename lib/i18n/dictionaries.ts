import en from '@/locales/en.json';
import ar from '@/locales/ar.json';
import type { Locale } from '@/types/portfolio';

export type Dictionary = typeof en;
const map: Record<Locale, Dictionary> = { en, ar };
export function getDictionary(locale: Locale): Dictionary {
  return map[locale] ?? map.en;
}
