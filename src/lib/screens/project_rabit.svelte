<script lang="ts">
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/project_rabit.vi.json';
  const t = (source: string) => translate(source, vietnamese);
  import { LineText, Link } from '@legitminh/keyflow';
  import RabitExplainer from '$lib/components/RabitExplainer.svelte';
</script>

  <LineText><p>{t("a mac app that plays your computer's sound on any set of outputs at once: built-in speakers, bluetooth, usb, displays.")}</p></LineText>

  <LineText><Link href="/downloads/rabit-0.1.0-macos-arm64.dmg">{t("download for mac")} ↓</Link></LineText>
  <LineText><p>{t("version 0.1.0, 4 mb. needs an apple silicon mac with macos 14.4 or later.")}</p></LineText>

  <LineText><h2>{t("how it works")}</h2></LineText>
  <RabitExplainer />

  <LineText><h2>{t("what you can do")}</h2></LineText>
  <ul>
    <li><LineText>{t("switch outputs on and off, and set the volume, mute, pitch and delay of each.")}</LineText></li>
    <li><LineText>{t("change them all together with the mac's own volume and mute.")}</LineText></li>
    <li><LineText>{t("close the window and keep listening. rabit stays in the menu bar.")}</LineText></li>
    <li><LineText>{t("walk away with a speaker. it resumes when it reconnects.")}</LineText></li>
  </ul>

  <LineText><h2>{t("install")}</h2></LineText>
  <ol>
    <li><LineText>{t("open the downloaded file and drag rabit into applications.")}</LineText></li>
    <li><LineText>{t("open rabit. macos will block it, because it is not notarized by apple. close the message.")}</LineText></li>
    <li><LineText>{t("go to system settings → privacy & security, scroll down and choose open anyway. this is needed once for each version.")}</LineText></li>
    <li><LineText>{t("switch on your outputs, and allow system audio recording when macos asks.")}</LineText></li>
  </ol>

  <LineText><h2>{t("good to know")}</h2></LineText>
  <ul>
    <li><LineText>{t("everything stays on your mac. macos asks before rabit may capture system audio or use the microphone, and nothing is saved or sent.")}</LineText></li>
    <li><LineText>{t("the slowest output sets the pace, so one bluetooth speaker delays them all. on a macbook pro with a jbl go 4, that is about 180 ms.")}</LineText></li>
  </ul>

<style>
  li { margin-block: calc(var(--min-box) / 4); }
</style>
