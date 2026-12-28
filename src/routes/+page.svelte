<script lang="ts">
  import { LineText, min_box, lockstep_scrolling, ButtonPositional, SubKeyframe, themes, state_theme, set_theme_id, Link, Document, KeypathToggle } from '@legitminh/keyflow';
  import { t, language, languages, languageNames, languageTags, setLanguage, type Language } from '$lib/i18n.svelte';
  import Grid from '$lib/components/Grid.svelte';
  import ScreenBrowser from '$lib/components/ScreenBrowser.svelte';
  import SettingsLink from '$lib/components/SettingsLink.svelte';
  import SectionLink from '$lib/components/SectionLink.svelte';
  import About from '$lib/screens/about.svelte';
  import Contacts from '$lib/components/Contacts.svelte';
  import Search from '$lib/components/Search.svelte';
  import { boxSize, scrollKeys } from '$lib/preferences';
  import type { ScreenId } from '$lib/data/screens';
  let active = $state<ScreenId | null>(null);
  const themeIds = [...themes.keys(), 'system'] as const;
  const themeName = (id: (typeof themeIds)[number]) => id === 'system' ? 'system' : themes[id].name;
  const scale = (factor: number) => min_box.set(Math.min(boxSize.most, Math.max(boxSize.least, Math.round(min_box.value * factor))));
</script>
<!-- the home page has more controls than keys, so only the visible ones take a shortcut (the positional variants). -->
<Document {scrollKeys}>
  {#if !active}
  <div class="content">
    <LineText> <h1>minh.website</h1> </LineText>
    <LineText><Search /></LineText>
    <nav class="home-nav" aria-label={t("main navigation")}>
    <LineText><SectionLink id="list.contact">{t("contacts")}</SectionLink></LineText>
    <LineText><SectionLink id="list.project">{t("list.project")}</SectionLink></LineText>
    <LineText><Link href="#blog">{t("blog")}</Link></LineText>
    <LineText><SettingsLink inPage /></LineText>
    </nav>
  </div>
  <div id="about">
    <LineText><h2>{t("about")}</h2></LineText>
    <About />
  </div>
  <div id="list.project">
    <LineText><h2>{t("list.project")}</h2></LineText>
  </div>
  {/if}
  <ScreenBrowser bind:active />
  {#if !active}
  <div id="list.contact">
    <LineText><h2>{t("contacts")}</h2></LineText>
    <Contacts />
  </div>
  <div id="list.setting">
    <LineText><h2 aria-label={t('settings')}>⚙</h2></LineText>
    <LineText><SubKeyframe
      label={`${t('language')}: ${languageNames[language.current]} ▾`}
      backLabel={t('back')}
      items={languages.map((id) => ({ id, label: languageNames[id], on_select: () => setLanguage(id) }))}
    >
      {#snippet itemDisplay(item)}
        <span lang={languageTags[item.id as Language]} aria-current={language.current === item.id ? 'true' : undefined}>{item.label}{language.current === item.id ? ' ✓' : ''}</span>
      {/snippet}
    </SubKeyframe></LineText>
    <LineText><p aria-live="polite">{t('choose the site language. your choice is saved on this device.')}</p></LineText>
    <LineText><div class="choices" role="group" aria-label={t('theme')}>
      {#each themeIds as id}
        <ButtonPositional on_close={() => set_theme_id(id)}>{t(themeName(id))}{state_theme.theme_id === id ? ' ✓' : ''}</ButtonPositional>
      {/each}
    </div></LineText>

    <LineText><KeypathToggle shown_label={t('hide key labels')} hidden_label={t('show key labels')} /></LineText>

    <LineText><ButtonPositional on_close={() => {
      lockstep_scrolling.set(!lockstep_scrolling.enabled);
    }}>{t(lockstep_scrolling.enabled ? 'deactivate mouse lockstep scroll' : 'activate mouse lockstep scroll')}</ButtonPositional></LineText>

    <LineText><div class="choices" role="group" aria-label={t('size')}>
      <ButtonPositional on_close={() => scale(0.75)}>{t("zoom out")}</ButtonPositional>
      <span role="status">{`${min_box.value} px`}</span>
      <ButtonPositional on_close={() => scale(1.25)}>{t("zoom in")}</ButtonPositional>
      <ButtonPositional on_close={() => min_box.set(boxSize.initial)}>{t("reset size")}</ButtonPositional>
    </div></LineText>
  </div>
  {/if}
</Document>
{#if !active}<Grid />{/if}
<style>
  .content {
    display: flex;
    flex-direction: column;
  }
  .home-nav { display: flex; flex-wrap: wrap; }
  .choices { display: flex; flex-wrap: wrap; gap: 0 calc(var(--min-box) / 4); }
</style>
