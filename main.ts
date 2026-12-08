import { mkdirSync as wfMk, writeFileSync as wfWr } from "node:fs";
const formula = "06:00Z Helius(50w),Birdeye,DexScreener,Pyth,Drift;Jupiter$1k≤1.5%slip. Rug:mint/freeze✗,LP≥90%burn/lock≥180d,top10≤25%,liq≥$75k,vol24h≥$150k,holders≥400. WalkFwd90/14dOOS+3dshadow:live iff hit≥55%,Sharpe≥1.2,maxDD≤12%—strongest vetoed on OOS fail. Risk-off BTC.D≥55%|rVol7d≥90%|fund≥.08%/8h:thr×1.5,size½. 1h:35momΔ≥8%+25liqΔ≥15%+20whale≥$30k+20fund≤.05%;drop<65. Kelly½≤2%/trade,6%/d;DD-1.5%½,-3%kill:off,only liq-20%/15m→PagerDuty. ≥70→Telegram#sol-alpha,≥85→PagerDuty;dedup4h,reΔ≥10,max12/d. QuietSun:no-trade;violent:5m re-rank. 22:00Z decay+prune w<40%/7d;stale>5m fail-loud,never impute.";
if (formula.length < 1 || formula.length > 600) throw new Error("gate: formula must be 1-600 chars, got " + formula.length);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
wfMk(outDir, { recursive: true });
wfWr(outDir + "/entry.txt", formula + "\n", "utf8");
