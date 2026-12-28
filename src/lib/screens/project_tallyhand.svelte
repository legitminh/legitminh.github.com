<script lang="ts">
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/project_tallyhand.vi.json';
  const t = (source: string) => translate(source, vietnamese);
  import { Link, LineText } from '@legitminh/keyflow';
</script>

  <LineText>{t("automated trading agents on solana. each agent trades from its own on-chain vault, and only within limits the owner sets and signs in phantom.")}</LineText>
  <LineText>{t("the vault is an anchor program: one account per owner and agent. the agent can swap only between assets the vault holds, at most a set amount per trade, once per interval. funds can only leave the vault back to the owner.")}</LineText>
  <LineText>{t("copy trading follows wallets with strong records. it ranks them on 3-month, 6-month, and 1-year results, backtests the rules against holding sol, then paper trades with a signed, hash-chained ledger before any real money moves.")}</LineText>
  <LineText>{t("the backend is a rust api server with postgres and the solana program. the frontend is a keyboard-first sveltekit app built with keyflow.")}</LineText>
  <LineText><Link href="https://github.com/legitminh/solana-trading-bot-backend">{t("backend repository")} ↗</Link></LineText>
  <LineText><Link href="https://github.com/legitminh/solana-trading-bot-frontend">{t("frontend repository")} ↗</Link></LineText>
