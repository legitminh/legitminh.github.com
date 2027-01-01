import vietnamese from './locales/vi.json';
import { toSieuviet, unmarked } from './orthography';

/** vi is vietnamese in quốc ngữ, the standard spelling; vi-sieuviet is the same text in siêw việt, converted by rule. */
export type Language = 'vi-sieuviet' | 'vi' | 'en';
export const languages: Language[] = ['vi-sieuviet', 'vi', 'en'];
/** each language is named in itself. */
export const languageNames: Record<Language, string> = { 'vi-sieuviet': 'siêw việt', vi: 'quốc ngữ', en: 'english' };
/** lang attributes; siêw việt is a private-use variant of vietnamese. */
export const languageTags: Record<Language, string> = { 'vi-sieuviet': 'vi-x-sieuviet', vi: 'vi', en: 'en' };
const stored = (value: string | null): Language => languages.find((entry) => entry === value) ?? 'en';
export const language = $state<{ current: Language }>({ current: 'en' });
export const languageStorageKey = 'minh.website.language';
const catalog: Record<string, string> = vietnamese;

const converted = new Map<string, string>();
/** the interface's vietnamese spelling of a quốc ngữ string. siêw việt is not written by hand, except a text minh wrote in it (locales/sieuviet); ⟦…⟧ keeps a quoted quốc ngữ word. */
function spelled(text: string): string {
  if (language.current !== 'vi-sieuviet') return unmarked(text);
  let result = converted.get(text);
  if (result === undefined) converted.set(text, result = toSieuviet(text));
  return result;
}

/** Source-language strings also form the English catalog. Code and URLs stay intact. authored holds siêw việt that minh wrote, shown as written. */
export function t(source: string, local: Record<string, string> = {}, authored: Record<string, string> = {}): string {
  if (language.current === 'en') return source;
  const key = source.replace(/\s+/g, ' ').trim();
  if (language.current === 'vi-sieuviet' && authored[key] !== undefined) return authored[key];
  const translated = local[key] ?? catalog[key];
  if (translated === undefined) return source;
  return `${/^\s/.test(source) ? ' ' : ''}${spelled(translated)}${/\s$/.test(source) ? ' ' : ''}`;
}

export function setLanguage(value: Language): void {
  language.current = value;
  try { localStorage.setItem(languageStorageKey, value); } catch { /* Current tab still works without storage. */ }
}

export function initializeLanguage(): () => void {
  try {
    language.current = stored(localStorage.getItem(languageStorageKey));
  } catch { language.current = 'en'; }
  const sync = (event: StorageEvent) => {
    if (event.key === languageStorageKey || event.key === null) language.current = stored(event.newValue);
  };
  window.addEventListener('storage', sync);
  return () => window.removeEventListener('storage', sync);
}

export function localizedImage(source: string): string {
  return language.current !== 'en' && source.startsWith('/images/guides/')
    ? source.replace(/\.svg$/, `.${language.current}.svg`) : source;
}
