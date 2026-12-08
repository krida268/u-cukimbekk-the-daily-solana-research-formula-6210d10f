import { mkdirSync as solMk, writeFileSync as solWr } from "node:fs";
const line = "06:00Z ingest Helius(50 wallets:net flow), Birdeye(OHLCV/vol), DexScreener(new pools/liq), Pyth(price), Drift(funding); Jupiter slippage≤1.5%/$1k. Filter liq≥$75k, vol24h≥$150k, holders≥400, mint/freeze revoked. Hourly rank: 35 momentum(Δ1h≥8%)+25 liqΔ≥15%/1h+20 whale-buy≥$30k/1h+20 funding≤0.05%/8h; GPT-4o-mini tags narrative, drops<60. Alert ≥70→Telegram #sol-alpha, ≥85 or liq-20%/15m→PagerDuty; dedup 4h/token, re-alert Δ≥10, max20/d. Log JSONL; 22:00Z review hit-rate, prune wallets<40%/7d. 429:backoff 1/2/4s×3+60s cache, $4/day cap; stale>5m fail-loud ops, skip token—never impute.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
solMk(dir, { recursive: true });
solWr(dir + "/entry.txt", line + "\n", "utf8");
