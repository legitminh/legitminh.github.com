<script lang="ts">
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/project_rabit.vi.json';
  const t = (source: string) => translate(source, vietnamese);
  import { LineText } from '@legitminh/keyflow';
  import RabitExplainer from '$lib/components/RabitExplainer.svelte';
</script>

  <LineText><p>{t("a mac app that plays your computer's sound on any set of outputs at once: built-in speakers, bluetooth, usb, displays.")}</p></LineText>

  <LineText><h2>{t("how it works")}</h2></LineText>
  <RabitExplainer />

  <LineText><h2>{t("what you can do")}</h2></LineText>
  <ul>
    <li><LineText>{t("switch outputs on and off, and set the volume, mute, pitch and delay of each.")}</LineText></li>
    <li><LineText>{t("change them all together with the mac's own volume and mute.")}</LineText></li>
    <li><LineText>{t("close the window and keep listening. rabit stays in the menu bar.")}</LineText></li>
    <li><LineText>{t("walk away with a speaker. it resumes when it reconnects.")}</LineText></li>
  </ul>

  <LineText><h2>{t("good to know")}</h2></LineText>
  <ul>
    <li><LineText>{t("everything stays on your mac. macos asks before rabit may capture system audio or use the microphone, and nothing is saved or sent.")}</LineText></li>
    <li><LineText>{t("the slowest output sets the pace, so one bluetooth speaker delays them all. on a macbook pro with a jbl go 4, that is about 180 ms.")}</LineText></li>
    <li><LineText>{t("rabit needs macos 14.4 or later. there is no public download yet.")}</LineText></li>
  </ul>

<style>
  li { margin-block: calc(var(--min-box) / 4); }
</style>
