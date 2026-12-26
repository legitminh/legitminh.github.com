<script lang="ts">
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/project_audio_player.vi.json';
  const t = (source: string) => translate(source, vietnamese);
  import { onDestroy } from 'svelte';
  import { Button, LineText } from '@legitminh/keyflow';

  let mp3_url = $state<string | null>(null);
  let filename = $state<string | null>(null);
  let paused = $state(false);
  let request: AbortController | null = null;

  // the server returns { filename, data } where data is the base64 encoded mp3
  async function fetch_mp3(route: string) {
    request?.abort();
    const controller = new AbortController();
    request = controller;
    try {
      const res = await fetch(`http://0.0.0.0:8000/${route}?t=${Date.now()}`, { signal: controller.signal }); //diff request to prevent caching
      if (!res.ok) throw new Error('Failed to fetch');
      const json = await res.json();
      if (controller.signal.aborted) return;
      filename = json.filename;
      const blob = new Blob([Uint8Array.from(atob(json.data), c => c.charCodeAt(0))], { type: "audio/mpeg" });
      if (mp3_url) URL.revokeObjectURL(mp3_url);
      mp3_url = URL.createObjectURL(blob);
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error('Error fetching MP3:', error);
    }
  }
  const next = () => fetch_mp3("nextMp3");
  const previous = () => fetch_mp3("previousMp3");
  onDestroy(() => {
    request?.abort();
    if (mp3_url) URL.revokeObjectURL(mp3_url);
  });
</script>

   
  <LineText>{t("playlist1")}</LineText>
  <LineText>{t("plays a random song in my definitely-legally-acquired playlist (requires the local server on port 8000).")}</LineText>
  <LineText>
    <Button on_close={previous}>{t("prev mp3")}</Button>
    <Button on_close={next}>{t("new mp3")}</Button>
  </LineText>
  {#if mp3_url}
  <audio autoplay src={mp3_url} bind:paused onended={next}></audio>
  <LineText><Button on_close={() => { paused = !paused; }}>{t(paused ? 'play' : 'pause')}</Button></LineText>
  {/if}
  {#if filename}
  <LineText>{filename}</LineText>
  {/if}
