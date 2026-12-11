<script lang="ts">
  import { Indent, LineText } from '@legitminh/keyflow';
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/about.vi.json';

  const t = (source: string) => translate(source, vietnamese);
</script>

<LineText><p>{t("i am a cs student at cornell university aiming to understand reality through a unified language and make the world a better place through technology")}</p></LineText>
<Indent>
  <LineText><p>{t("rawlings cornell presidential research scholar doing compling research with dr. mats rooth")}</p></LineText>
  <LineText><p>{t("i play piano, pingpong, badminton, chess, go, role playing games, digital art, and singing")}</p></LineText>
  <LineText><p>{t("i love building and reinventing things")}</p></LineText>
</Indent>
