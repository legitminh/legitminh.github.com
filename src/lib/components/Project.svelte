<script lang="ts">
  import Card from "$lib/components/Card.svelte";
  import { type ProjectId } from '$lib/data/projects';
  import { projectCards } from '$lib/data/cards';
  let { onselect }: { onselect: (id: ProjectId) => void } = $props();
</script>
  <div class="cards">
    <div class="interior">
      {#each projectCards as card (card.name)}
        {#if card.guide}
          {@const guide = card.guide}
          <Card name={card.name} projectId={guide} visualization={card.visualization} onselect={() => onselect(guide)} />
        {:else}
          <Card name={card.name} href={card.href} projectId={card.href?.startsWith('#') ? card.href.slice(1) : undefined} visualization={card.visualization} />
        {/if}
      {/each}
    </div>
  </div>

<style>
  .cards {
    display: block;
    width: 100%;
    max-width: var(--keyflow-page-width);
    box-sizing: border-box;
    /* ensure left and right spacing from viewport are exactly the desired value */
    padding-left: calc(var(--min-box) / 4);
    padding-right: calc(var(--min-box) / 4);
    /* padding-top: calc(var(--min-box) / 4); */
  }
  .interior {
    display: flex;
    flex-wrap: wrap;
    /* gap: calc(var(--min-box) / 2); */
    /* let content flow from the padded left edge; do not constrain width so rightmost card sits before padding-right */
    align-items: flex-start;
  }
</style>
