import { computed, Injectable, signal } from '@angular/core';
import { Lang, translations, Translations } from './translations';

const STORAGE_KEY = 'portfolio-lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(this.readStoredLang());
  readonly t = computed<Translations>(() => translations[this.lang()]);

  /**
   * Switches the active language and persists it in localStorage.
   * @param lang - The language code to activate
   */
  setLang(lang: Lang): void {
    this.lang.set(lang);
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }

  /**
   * Reads the stored language or falls back to English.
   * @returns The language code used for the current session
   */
  private readStoredLang(): Lang {
    const stored = localStorage.getItem(STORAGE_KEY);
    const lang: Lang = stored === 'de' ? 'de' : 'en';
    document.documentElement.lang = lang;
    return lang;
  }
}
