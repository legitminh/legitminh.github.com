<script lang="ts">
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/project_pomodoro.vi.json';
  const t = (source: string) => translate(source, vietnamese);
  import { LineText } from '@legitminh/keyflow';
</script>

  <LineText>{t("one pomodoro: 28 min focus + 4 min break.")}</LineText>
  <LineText>{t("not yet started.")}</LineText>
