import type { Language } from '../i18n.svelte';
import type { ScreenId } from './screens';

/** where one language's text came from. */
export type Origin =
  /** minh wrote it. */
  | { by: 'minh' }
  /** minh made it with ai's help, using the project itself as the source material. */
  | { by: 'minh'; how: 'assisted'; from: 'project' }
  /** ai translated it from another language's text. */
  | { by: 'ai'; how: 'translated'; from: Language }
  /** orthography.ts respelled it by rule from another language's text. */
  | { by: 'rule'; how: 'respelled'; from: Language };

export interface DocumentRecord {
  /** when the text was first written, as precisely as known: 2026, 2026.7, or 2026.7.4. */
  birthdate?: string;
  revised?: string;
  texts: Record<Language, Origin>;
}

/** every written document: the blog posts, the project pages and guides, and the about text. the blog index is only a list. */
export type DocumentId = Exclude<ScreenId, 'blog'> | 'about';

const minh: Origin = { by: 'minh' };
const assisted: Origin = { by: 'minh', how: 'assisted', from: 'project' };
/** the localizations made so far. replace an entry in a record when minh writes that text instead. */
const translated: Pick<DocumentRecord['texts'], 'vi' | 'vi-sieuviet'> = {
  vi: { by: 'ai', how: 'translated', from: 'en' },
  'vi-sieuviet': { by: 'rule', how: 'respelled', from: 'vi' }
};

/** a page without a record fails the type check, so authorship is always stated. */
export const documents: Record<DocumentId, DocumentRecord> = {
  'about': { texts: { en: minh, ...translated } },
  'blog/10_grade_campaign': { texts: { en: minh, ...translated } },
  'blog/2026_annual_summary': { birthdate: '2026.12.31', texts: { en: minh, ...translated } },
  'blog/9_grade_campaign': { texts: { en: minh, ...translated } },
  'blog/chocolate_fondue': { texts: { en: minh, ...translated } },
  'blog/detachment': { birthdate: '2024.12.21', revised: '2024.12.29', texts: { en: minh, ...translated } },
  'blog/hag': { texts: { en: minh, ...translated } },
  'blog/happinessmaxing': { birthdate: '2026.12.31', texts: { en: minh, 'vi-sieuviet': minh, vi: { by: 'rule', how: 'respelled', from: 'vi-sieuviet' } } },
  'blog/infinity': { texts: { en: minh, ...translated } },
  'blog/nan': { texts: { en: minh, ...translated } },
  'blog/nan/proof': { texts: { en: minh, ...translated } },
  'blog/nhalang_high_abstraction': { birthdate: '2026.8.2', texts: { en: minh, ...translated } },
  'blog/nhalang_low_abstraction': { texts: { en: minh, ...translated } },
  'blog/nhsga': { texts: { en: minh, ...translated } },
  'blog/peoplelism': { birthdate: '2026.7', texts: { en: minh, ...translated } },
  'project/astro_fest_1': { texts: { en: minh, ...translated } },
  'project/astrofest': { texts: { en: minh, ...translated } },
  'project/audio_player': { texts: { en: minh, ...translated } },
  'project/net_zero_hero': { texts: { en: minh, ...translated } },
  'project/pep_website': { texts: { en: minh, ...translated } },
  'project/piano_game': { texts: { en: minh, ...translated } },
  'project/rabit': { texts: { en: assisted, ...translated } },
  'project/tallyhand': { texts: { en: assisted, ...translated } },
  'project/youtube_randomize': { texts: { en: minh, ...translated } },
  'notework': { texts: { en: assisted, ...translated } },
  'keyflow': { texts: { en: assisted, ...translated } },
  'discrete': { texts: { en: assisted, ...translated } }
};

/** a text's origin, then the origin of what it was made from, back to the original. */
export function lineage(id: DocumentId, language: Language): Origin[] {
  const chain: Origin[] = [];
  let next: Language | undefined = language;
  while (next && chain.length < 3) {
    const origin: Origin = documents[id].texts[next];
    chain.push(origin);
    next = 'from' in origin && origin.from !== 'project' ? origin.from : undefined;
  }
  return chain;
}
