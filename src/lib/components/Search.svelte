<!-- search: a page over the home page that finds projects, project guides, and blog posts by keyword -->
<script lang="ts">
  import { Button, LineText, SubKeyframe, TextBox, type SubKeyframeContext, type TextBoxController } from '@legitminh/keyflow';
  import { t } from '$lib/i18n.svelte';
  import { loadSearchIndex, search, searchKinds, type Phrase, type SearchEntry, type SearchKind, type SearchResult } from '$lib/search';

  let query = $state('');
  let kinds = $state(new Set<SearchKind>());
  let entries = $state<SearchEntry[]>([]);
  let loading = $state(false);
  let box = $state<TextBoxController>();
  const results = $derived(search(entries, query, kinds));
  const total = $derived(entries.filter((entry) => !entry.section && (!kinds.size || kinds.has(entry.kind))).length);
  const say = (phrase: Phrase) => t(phrase.source, phrase.local, phrase.authored);
  const kindNames: Record<SearchKind, string> = { project: 'projects', blog: 'blog' };

  function load() {
    if (entries.length || loading) return;
    loading = true;
    void loadSearchIndex().then((loaded) => { entries = loaded; }).finally(() => { loading = false; });
  }

  function toggle(kind: SearchKind) {
    const next = new Set(kinds);
    if (!next.delete(kind)) next.add(kind);
    kinds = next;
  }

  function go(menu: SubKeyframeContext, result: SearchResult) {
    menu.exit();
    window.location.href = result.entry.href;
  }

  let pane: SubKeyframeContext | undefined;
  // Enter opens the first match instead of adding a line.
  $effect(() => {
    if (!query.includes('\n')) return;
    query = query.replace(/\n/g, '');
    const first = query.trim() ? results[0] : undefined;
    void box?.exit().then(() => { if (first && pane) go(pane, first); });
  });
</script>

<SubKeyframe label={t('search')} enterTrigger="/" backLabel={t('back')} onopen={(menu) => { pane = menu; load(); }} closeOnSelect={false}>
  {#snippet children(menu)}
    <div class="search">
      <LineText><TextBox bind:this={box} bind:value={query} label={t('search projects and blog')} placeholder={t('search projects and blog')}
        rows={1} wrap="off" enterTrigger="/" /></LineText>
      <LineText><div class="kinds" role="group" aria-label={t('kinds')}>
        {#each searchKinds as kind (kind)}
          <Button disabled={!menu.active} on_close={() => toggle(kind)}>{kinds.has(kind) ? '✓ ' : ''}{t(kindNames[kind])}</Button>
        {/each}
      </div></LineText>
      <LineText><p role="status">{loading ? t('loading…') : t('{count} of {total}').replace('{count}', String(results.length)).replace('{total}', String(total))}</p></LineText>
      {#if results.length}
        <ul>
          {#each results as result (result.entry.href + result.entry.title.source)}
            <li><LineText><Button disabled={!menu.active} on_close={() => go(menu, result)}>{#if result.entry.parent}<span class="muted parent">{say(result.entry.parent)} ·</span>{/if}{say(result.entry.title)}</Button></LineText>
              {#if result.excerpt}<LineText><span class="excerpt muted">{say(result.excerpt)}</span></LineText>{/if}
            </li>
          {/each}
        </ul>
      {:else if !loading}
        <LineText><p>{t('nothing matches. try fewer words or another kind.')}</p></LineText>
      {/if}
    </div>
  {/snippet}
</SubKeyframe>

<style>
  .search { width: 100%; }
  .search :global(textarea) { width: 100%; }
  ul { list-style: none; margin: 0; padding: 0; }
  p { margin: 0; }
  .muted { opacity: 0.7; }
  .parent { margin-inline-end: 1ch; }
  .kinds { display: flex; flex-wrap: wrap; gap: 1ch; }
  .excerpt { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
</style>
