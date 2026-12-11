<script lang="ts">
  import Card from './Card.svelte';
</script>

<div class="cards">
  <div class="interior">
    <Card href="https://github.com/" name="github" visualization="/images/github.png" />
    <Card href="https://minhn.itch.io/" name="itch.io" visualization="/images/itchio.png" />
    <Card href="https://discord.gg/gwGQM5MjmY" name="discord server" visualization="/images/discord1.webp" />
    <Card href="https://www.instagram.com/legitminh/" name="instagram" visualization="/images/instagram1.webp" />
  </div>
</div>

<style>
  .cards {
    box-sizing: border-box;
    width: 100%;
    padding: calc(var(--min-box) / 4);
  }
  .interior {
    display: flex;
    flex-wrap: wrap;
    gap: calc(var(--min-box) / 2);
    align-items: flex-start;
  }
</style>
