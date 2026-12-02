<!-- links to a section on the current display: scrolls there instead of flooding the screen like a new display -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import { ButtonPositional, state_viewport, scroll_to } from '@legitminh/keyflow';
  let { children, id }: { children?: Snippet; id: string } = $props();

  function go() {
    const target = document.getElementById(id);
    const viewport = state_viewport.viewport;
    if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
    if (!target || !viewport) return;
    const offset = target.getBoundingClientRect().top - viewport.getBoundingClientRect().top;
    scroll_to(state_viewport.y + offset - state_viewport.inset_top);
  }
</script>

<ButtonPositional on_close={go}>
  {@render children?.()}
</ButtonPositional>
