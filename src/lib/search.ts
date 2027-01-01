import { contentScreens, isContentScreen } from './data/screens';
import { projects, type GuideSection } from './data/projects';
import { projectCards } from './data/cards';
import vietnamese from './locales/vi.json';
import { toSieuviet } from './orthography';

export type SearchKind = 'project' | 'blog';
export const searchKinds: SearchKind[] = ['project', 'blog'];

/** a source string and the catalog that translates it, so a result shows in the current language through t(). */
export interface Phrase { source: string; local?: Record<string, string>; authored?: Record<string, string> }

export interface SearchEntry {
  href: string;
  kind: SearchKind;
  title: Phrase;
  /** a whole item's parent, or the item a section belongs to. */
  parent?: Phrase;
  /** a section is listed only for a query. */
  section: boolean;
  /** phrases by rank: title, then key words, then body text. */
  fields: Phrase[][];
}

export interface SearchResult { entry: SearchEntry; rank: number; excerpt?: Phrase }

const catalog: Record<string, string> = vietnamese;
const normalize = (text: string) => text.replace(/\s+/g, ' ').trim();

/** folds case and marks on both sides, so `truyen kieu` finds `Truyện Kiều`. */
export function fold(text: string): string {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').replace(/[đĐ]/g, 'd').toLowerCase();
}

/** every spelling of a phrase the site shows: english, quốc ngữ, and siêw việt. */
const folded = new Map<Phrase, string>();
function spellings(phrase: Phrase): string {
  let result = folded.get(phrase);
  if (result !== undefined) return result;
  const vietnamese = phrase.local?.[normalize(phrase.source)] ?? catalog[normalize(phrase.source)];
  result = fold([phrase.source, vietnamese, vietnamese && toSieuviet(vietnamese), phrase.authored?.[normalize(phrase.source)]].filter(Boolean).join(' \n '));
  folded.set(phrase, result);
  return result;
}

const sectionText = (section: GuideSection) =>
  [section.text, ...(section.steps ?? []), ...(section.items ?? []), section.link?.label].filter((x): x is string => !!x);

/** strings a screen passes to t(), in order. */
function screenStrings(source: string): string[] {
  const strings: string[] = [];
  for (const match of source.matchAll(/\bt\(\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')\s*\)/g)) {
    const literal = match[1];
    try { strings.push(literal.startsWith('"') ? JSON.parse(literal) : literal.slice(1, -1).replace(/\\(.)/g, '$1')); }
    catch { /* a literal json cannot read stays out of the index. */ }
  }
  return strings;
}

const screenSources = import.meta.glob<string>('./screens/*.svelte', { query: '?raw', import: 'default' });
const screenCatalogs = import.meta.glob<Record<string, string>>('./locales/screens/*.vi.json', { import: 'default' });
const authoredCatalogs = import.meta.glob<Record<string, string>>('./locales/sieuviet/*.json', { import: 'default' });

let index: Promise<SearchEntry[]> | undefined;
/** builds the index the first time search opens, so the home page loads no screen text. */
export function loadSearchIndex(): Promise<SearchEntry[]> {
  return index ??= build();
}

async function build(): Promise<SearchEntry[]> {
  const entries: SearchEntry[] = [];
  const screens = await Promise.all(Object.entries(contentScreens).map(async ([id, screen]) => {
    const file = id.replace(/\//g, '_');
    const [source, local, authored] = await Promise.all([
      screenSources[`./screens/${file}.svelte`]?.() ?? '',
      screenCatalogs[`./locales/screens/${file}.vi.json`]?.() ?? {},
      authoredCatalogs[`./locales/sieuviet/${file}.json`]?.()
    ]);
    return { id, screen, body: screenStrings(source).map((text) => ({ source: text, local, authored })) };
  }));
  const byHref = new Map(screens.map((entry) => [`#${entry.id}`, entry]));

  // projects, in the cards' order.
  for (const card of projectCards) {
    const title = { source: card.name };
    const guide = card.guide && projects.find((project) => project.id === card.guide);
    if (guide) {
      const tabs = [['usage', guide.usage], ['configuration', guide.configuration]] as const;
      entries.push({ href: `#project/${guide.id}/usage`, kind: 'project', title, section: false, fields: [
        [title], [{ source: guide.summary }, { source: guide.goal }],
        tabs.flatMap(([, sections]) => sections.flatMap((section) => [section.title, ...sectionText(section)].map((source) => ({ source }))))
      ] });
      for (const [tab, sections] of tabs) for (const section of sections) {
        const heading = { source: section.title };
        entries.push({ href: `#project/${guide.id}/${tab}`, kind: 'project', title: heading, parent: title, section: true,
          fields: [[heading], [], sectionText(section).map((source) => ({ source }))] });
      }
      continue;
    }
    const screen = card.href && byHref.get(card.href);
    entries.push({ href: card.href ?? '', kind: 'project', title, section: false, fields: [[title], [], screen ? screen.body : []] });
  }

  // blog posts, in the site's order.
  for (const { id, screen, body } of screens) {
    if (!id.startsWith('blog/')) continue;
    const parent = isContentScreen(screen.parent) && screen.parent !== 'blog' ? { source: contentScreens[screen.parent].name } : undefined;
    const title = { source: screen.name };
    entries.push({ href: `#${id}`, kind: 'blog', title, parent, section: false, fields: [[title], [], body] });
  }
  return entries;
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** every word of the query matches from the start of a word, in any order; the best rank comes first. */
export function search(entries: SearchEntry[], query: string, kinds: ReadonlySet<SearchKind>): SearchResult[] {
  const allowed = entries.filter((entry) => !kinds.size || kinds.has(entry.kind));
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return allowed.filter((entry) => !entry.section).map((entry) => ({ entry, rank: 0 }));
  const patterns = words.map((word) => new RegExp(`(?:^|[^\\p{L}\\p{N}])${escape(word)}`, 'u'));
  const results: SearchResult[] = [];
  for (const entry of allowed) {
    // the lowest rank whose text, with every rank above it, holds every word.
    let text = '';
    for (let rank = 0; rank < entry.fields.length; rank++) {
      text += ' \n ' + entry.fields[rank].map(spellings).join(' \n ');
      if (!patterns.every((pattern) => pattern.test(text))) continue;
      // within a rank, an entry with one phrase holding every word comes first.
      let best: Phrase | undefined, most = 0;
      for (const phrase of entry.fields.slice(0, rank + 1).flat()) {
        const found = patterns.filter((pattern) => pattern.test(spellings(phrase))).length;
        if (found > most) { best = phrase; most = found; }
      }
      const excerpt = rank > 0 && best && !entry.fields[0].includes(best) ? best : undefined;
      results.push({ entry, rank: rank * 2 + (most === patterns.length ? 0 : 1), excerpt });
      break;
    }
  }
  return results.sort((a, b) => a.rank - b.rank);
}
