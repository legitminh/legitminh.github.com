<!-- what is known about a page's text: its dates, its author, and how the shown language was made -->
<script lang="ts">
  import { LineText } from '@legitminh/keyflow';
  import { language, languageNames, t } from '$lib/i18n.svelte';
  import { documents, lineage, type DocumentId } from '$lib/data/documents';

  let { id }: { id: DocumentId } = $props();
  const record = $derived(documents[id]);
  const chain = $derived(lineage(id, language.current));
  const tags = $derived([
    ...(chain.some((origin) => 'how' in origin && origin.how === 'assisted') ? [t('AI assisted')] : []),
    ...(chain.some((origin) => 'how' in origin && origin.how === 'translated') ? [t('AI translated')] : [])
  ]);
</script>

<footer>
  <LineText><h2>{t('metadata')}</h2></LineText>
  {#if record.birthdate}<LineText>{t('birthdate')}: {record.birthdate}</LineText>{/if}
  {#if record.revised}<LineText>{t('revised')}: {record.revised}</LineText>{/if}
  <LineText>{t('author')}: {t('minh')}</LineText>
  {#each chain as origin}
    {#if origin.by === 'ai'}
      <LineText>{t('translated from')}: {languageNames[origin.from]}</LineText>
    {:else if origin.by === 'rule'}
      <LineText>{t('respelled by rule from')}: {languageNames[origin.from]}</LineText>
    {/if}
  {/each}
  {#if tags.length}<LineText>{t('tags')}: {tags.join(', ')}</LineText>{/if}
</footer>
