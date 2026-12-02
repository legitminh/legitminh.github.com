<script lang="ts">
  import { Link } from '@legitminh/keyflow';
  import { t } from '$lib/i18n.svelte';
  import SectionLink from './SectionLink.svelte';
  // on the home display the settings are further down the same page, so scroll instead of flooding
  let { inPage = false }: { inPage?: boolean } = $props();
</script>

{#snippet label()}<span aria-hidden="true">⚙</span><span class="sr-only">{t('settings')}</span>{/snippet}
{#if inPage}
  <SectionLink id="list.setting">{@render label()}</SectionLink>
{:else}
  <Link href="#list.setting">{@render label()}</Link>
{/if}

<style>
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
</style>
