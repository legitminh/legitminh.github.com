<script lang="ts">
  import { SubKeyframe } from '@legitminh/keyflow';
  import { t, language, languages, languageNames, languageTags, setLanguage, type Language } from '$lib/i18n.svelte';
  import us from '$lib/assets/flags/us.svg';
  import vn from '$lib/assets/flags/vn.svg';
  /** named shows the current language's name after its flag. */
  let { named = false }: { named?: boolean } = $props();
  // both vietnamese spellings share a flag.
  const flags: Record<Language, string> = { 'vi-sieuviet': vn, vi: vn, en: us };
</script>

{#snippet option(id: Language, name: boolean)}
  <span class="option"><img src={flags[id]} alt={''} />{#if name}<span lang={languageTags[id]}>{languageNames[id]}</span>{/if}</span>
{/snippet}

<SubKeyframe
  label={`${t('language')}: ${languageNames[language.current]}`}
  backLabel={t('back')}
  items={languages.map((id) => ({ id, label: languageNames[id], on_select: () => setLanguage(id) }))}
>
  {#snippet triggerContent()}{@render option(language.current, named)}{/snippet}
  {#snippet itemDisplay(item)}
    <span aria-current={language.current === item.id ? 'true' : undefined}>{@render option(item.id as Language, true)}{language.current === item.id ? ' ✓' : ''}</span>
  {/snippet}
</SubKeyframe>

<style>
  .option { display: inline-flex; align-items: center; gap: .4ch; vertical-align: top; height: var(--min-box); }
  img { display: block; width: calc(var(--min-box) * .7); height: calc(var(--min-box) * .7); }
</style>
