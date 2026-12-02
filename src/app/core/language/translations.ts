import { translationsDe } from './translations.de';
import { translationsEn } from './translations.en';
import { Lang, Translations } from './translations.types';

export type { Lang, Translations } from './translations.types';

export const translations: Record<Lang, Translations> = {
  en: translationsEn,
  de: translationsDe
};
