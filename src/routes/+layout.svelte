<script lang="ts">
  import { tick, onMount } from 'svelte';
  import { language, languageTags, initializeLanguage } from '$lib/i18n.svelte';
  import { afterNavigate } from '$app/navigation';
  import { Keyflow, key_presets, scroll_to_hash } from '@legitminh/keyflow';
  import '@legitminh/keyflow/styles.css';
  import '@fontsource-variable/noto-sans';
  import { adoptOldPreferences, boxSize, storagePrefix } from '$lib/preferences';
  import favicon from '$lib/assets/favicon.svg';

  let { children } = $props();
  adoptOldPreferences();
  onMount(initializeLanguage);
  $effect(() => { document.documentElement.lang = languageTags[language.current]; });

  // Router integration belongs to the host; Keyflow also supports plain Svelte apps.
  afterNavigate(async () => {
    await tick();
    scroll_to_hash();
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<Keyflow options={{ storagePrefix, keys: key_presets.alphanumeric, keypathVisible: 'auto', themeId: 'system', minBox: boxSize.initial, fonts: { text: 'Noto Sans Variable', keypath: 'Noto Sans Variable' } }}>
  {@render children()}
</Keyflow>

<style>
  /* keyflow's page width: menus and the project cards fill the viewport up to it. */
  :global(:root) { --keyflow-page-width: calc(var(--min-box) * 30); }
  /* Headings inherit the body's one-box line-height, which is shorter than their
     font size, so wrapped lines overlap. Give them two boxes per line and take the
     extra half box off each margin, so a one-line heading sits exactly where it did. */
  :global(h1) {
    line-height: calc(var(--min-box) * 2);
    margin-block: calc(0.67em - var(--min-box) / 2);
  }
  :global(h2) {
    line-height: calc(var(--min-box) * 2);
    margin-block: calc(0.83em - var(--min-box) / 2);
  }
</style>
