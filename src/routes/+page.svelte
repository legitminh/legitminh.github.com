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
  import type { ScreenId } from '$lib/data/screens';
  let active = $state<ScreenId | null>(null);
  let themeName = $derived(state_theme.theme_id === 'system' ? 'system' : themes[state_theme.theme_id]?.colorScheme ?? 'system');
  function toggleTheme() {
    const current = state_theme.theme_id;
    set_theme_id(current === 'system' ? 0 : current + 1 < themes.length ? current + 1 : 'system');
  }
</script>
<Document>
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
    <LineText><div class="language-selector"><SubKeyframe
      label={`${t('language')}: ${languageNames[language.current]} ▾`}
      backLabel={t('back')}
      items={languages.map((id) => ({ id, label: languageNames[id], on_select: () => setLanguage(id) }))}
    >
      {#snippet itemDisplay(item)}
        <span lang={languageTags[item.id as Language]} aria-current={language.current === item.id ? 'true' : undefined}>{item.label}{language.current === item.id ? ' ✓' : ''}</span>
      {/snippet}
    </SubKeyframe></div></LineText>
    <LineText><p aria-live="polite">{t('choose the site language. your choice is saved on this device.')}</p></LineText>
    <LineText><ButtonPositional on_close={toggleTheme}>{t('theme')}: {t(themeName)}</ButtonPositional></LineText>

    <LineText><KeypathToggle shown_label={t('hide key labels')} hidden_label={t('show key labels')} /></LineText>

    <LineText><ButtonPositional on_close={() => {
      lockstep_scrolling.set(!lockstep_scrolling.enabled);
    }}>{t(lockstep_scrolling.enabled ? 'deactivate mouse lockstep scroll' : 'activate mouse lockstep scroll')}</ButtonPositional></LineText>

    <LineText><ButtonPositional on_close={() => {
      min_box.set(min_box.value * 0.8);
    }}>{t("zoom out")}</ButtonPositional></LineText>

    <LineText><ButtonPositional on_close={() => {
      min_box.set(min_box.value * 1.25);
    }}>{t("zoom in")}</ButtonPositional></LineText>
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
  .language-selector :global(.subkeyframe-panel) {
    position: absolute;
    z-index: 2;
    box-sizing: border-box;
    min-width: 100%;
    max-width: calc(100vw - var(--min-box) / 2);
  }
</style>
