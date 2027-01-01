<script lang="ts">
  import { ExitButton } from '@legitminh/keyflow';
  import { t } from '$lib/i18n.svelte';
  import { contentScreens, isContentScreen, type ScreenId } from '$lib/data/screens';
  import LanguageMenu from './LanguageMenu.svelte';
  let { active }: { active: ScreenId | null } = $props();
  const parentNames: Record<string, string> = { '': 'home', 'list.project': 'all projects', 'blog/nan': 'nan' };
  const parent = $derived(active && isContentScreen(active) ? contentScreens[active].parent : 'list.project');
</script>

<!-- above the document rather than in it, so it never scrolls away. -->
<div class="toolbar">
  {#if active}<ExitButton on_close={() => { window.location.hash = parent; }} label={t(parentNames[parent] ?? parent)} />{/if}
  <div class="language"><LanguageMenu /></div>
</div>

<style>
  .toolbar {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    box-sizing: border-box;
    min-height: var(--min-box);
    padding-inline: calc(var(--min-box) / 4);
    position: relative;
    z-index: 1;
  }
  .language { margin-left: auto; }
</style>
