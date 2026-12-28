<!-- A summary card with name and visualization -->
<script lang="ts">
  import { t } from '$lib/i18n.svelte';
  let {name, href = '', visualization = null, onselect, projectId}: {
    name: string; href?: string; visualization?: string | null;
    onselect?: () => void; projectId?: string;
  } = $props();
  import { Link, ButtonPositional, must_view, flood_covered } from '@legitminh/keyflow';
  // home has more cards than keys, so only the visible cards take a shortcut.
  // a project guide is a new display, so let the paint cover the screen before opening it, like a link does
  async function select() {
    await flood_covered();
    onselect?.();
  }
</script>
<div class="card" data-project={projectId} use:must_view>
  {#if visualization}
  <img src={visualization} alt={t(name)}/>
  {/if}
  <div class="label">
    {#if onselect}
      <ButtonPositional on_close={select} flood>{t(name)}</ButtonPositional>
    {:else}
      <Link href={href}>{t(name)}</Link>
    {/if}
  </div>
</div>

<style>
  img {
    grid-area: 1 / 1;
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    z-index: 0;
  }
  .card {
    position: relative;
    display: grid;
    width: min(calc(6 * var(--min-box)), 100%);
    height: fit-content;
    overflow: hidden;
    box-sizing: border-box;
  }
  .label {
    grid-area: 1 / 1;
    z-index: 1;
    width: 100%;
    background: hsl(from var(--background) h s l / 0.75);
  }
</style>
