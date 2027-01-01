**english** · [tiếng việt](README.vi.md)

# minh.website

a sveltekit portfolio using the **keyflow** interaction system for keyboard-routed buttons, theme and zoom settings, color-flood transitions, and paged scrolling.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
```

the production build is a static site in `build/`. github pages deployment remains in `.github/workflows/svelte.yml`.

## shared interaction package

keyflow's standalone local repository is at `../keyflow`. this website consumes `@legitminh/keyflow` through the versioned archive in `vendor/`, so a clean checkout can build without the sibling repository or an npm publication.

the site uses **keyflow 0.44.0**, vendored from its [github release](https://github.com/legitminh/keyflow/releases/tag/v0.44.0). text and shortcut labels use noto sans, keyflow's default font, which the package bundles.

`src/routes/+layout.svelte` imports the package stylesheet and mounts `Keyflow`. it also supplies the sveltekit navigation hook. preferences are saved under `minh.website:`, apart from the other apps on legitminh.com; `src/lib/preferences.ts` copies the ones saved earlier without a prefix, and holds the fixed paging keys (`j`/`k`). `keypathVisible: 'auto'` shows shortcut key labels on computers and hides them on phones and tablets (key colors stay as an indicator); the settings list exposes keyflow's `KeypathToggle` so visitors can switch either way, and their choice is saved. `key_presets.alphanumeric` assigns shortcuts from all 36 alphanumeric keys, in the order `abcdefghijklmnopqrstuvwxyz0123456789`. the layout sets keyflow's `--keyflow-page-width` to 30 boxes; menus and the project cards fill the viewport up to it, and the cards wrap only when the next one would pass it. pages import the shared `Document`, buttons, links, and layout primitives (`LineText`, `Indent`, and `Image`) directly from the package.

`Button` is the default control: its shortcut stays the same while the page scrolls. the home page has more controls than keys, so its cards and settings use the positional variants, which take a shortcut only while visible. a toolbar above the document holds the language menu and, on every screen but home, an `ExitButton` (⎋, escape), so both stay reachable while the page scrolls. keyboard paging remains available and smoothly animated whenever the document overflows. both pointer modes use the same native scroll position. screen restoration uses keyflow’s `scroll_to()` api. the pointer preference only changes wheel/touch paging.

site content, project cards, media, navigation destinations, and the decorative `Grid` effect stay in this repository.

## project guides

all internal navigation opens hash-based screens within the home page, including about, the blog index and posts, older projects, and the recent project guides. the old path urls remain as redirects. `src/lib/components/ScreenBrowser.svelte` loads screen modules on demand; one shared keyflow document stays mounted. the grid background runs only on the main screen. hashes such as `#project/notework/installation/ios` support direct links, reloads, and browser back without separate content pages. each page's dates and the origin of its text in each language (minh, ai assisted from the project, ai translation, or respelled by rule) are recorded in `src/lib/data/documents.ts` and shown in a metadata section below the page. legacy screen metadata lives in `src/lib/data/screens.ts`, and extracted content lives in `src/lib/screens/`. usage, configuration, and installation are separate screens. content lives in `src/lib/data/projects.ts`. the project cards share one list in `src/lib/data/cards.ts`. search (`/` on the home page) indexes those cards, the project guides' sections, and every blog post in english, quốc ngữ, and siêw việt; `src/lib/search.ts` builds the index the first time search opens.

siêu việt downloads read public assets from `legitminh/vietmoi` github releases, including development prereleases, and select the newest matching build. ubuntu `.deb` files are recognized alongside other linux naming schemes. if the api is unavailable, `publishedRelease` retains verified, versioned release-asset links. update that fallback only after the corresponding release is published.

to update keyflow from a published release, download its installable archive into `vendor/` (use the new version):

```sh
curl -fL https://github.com/legitminh/keyflow/releases/download/v0.44.0/legitminh-keyflow-0.44.0.tgz -o vendor/legitminh-keyflow-0.44.0.tgz
```

install the published archive from this website's directory (use its new version):

```sh
pnpm add ./vendor/legitminh-keyflow-0.44.0.tgz
pnpm check
pnpm build
```

commit the archive, `package.json`, and `pnpm-lock.yaml` together. keyflow's readme contains the integration api, customization options, runnable demo, and browser-test instructions for other svelte 5 projects.

## project conventions

read `skills/minh-website-maintenance/SKILL.md` before editing. visitor-facing prose is lowercase; executable code and destination urls retain their required case. interactions use keyflow, and any exception requires the user’s approval. project screens share the site’s typography and layout primitives.

## languages

english is the default. visitors choose siêw việt, quốc ngữ (standard vietnamese) or english from the language dropdown under ⚙ on the home screen; the choice persists in `localStorage` under `minh.website.language`, independently of keyflow session preferences. `src/lib/i18n.svelte.ts` owns the language state. source strings supply english; the vietnamese catalog, written in quốc ngữ, is in `src/lib/locales/`. siêw việt is never written by hand: `src/lib/orthography.ts` converts the same catalog by rule (put ⟦…⟧ around a word that must stay in quốc ngữ), and `pnpm sieuviet:images` converts the guide images. `orthography.ts` is a copy from sieuviet.site; edit it there and run `pnpm orthography:sync`. article catalogs are imported by their lazy screen modules. the document language, metadata, captions, image variants, and accessibility labels follow the selected language. urls, filenames, code and existing media are preserved.

run `pnpm check:i18n`, `pnpm check`, and `pnpm build`. browser verification covers keyboard-only language selection, persistent preferences, both scroll modes, offscreen escape/back, hash reloads, api-unavailable download links, translated articles and narrow layouts.
