import { readFileSync, writeFileSync } from 'node:fs';
import { it } from 'vitest';
import { BLIND_FIXTURES_5 } from './fixtures5';

/**
 * Study 5 analysis. Reads the three published label files and the
 * frozen v7 scores, computes the preregistered statistics
 * (pairwise agreements, Fleiss' kappa, majority consensus, the
 * confusion matrix against v7, Wilson 95% intervals, per-category
 * breakdown) and writes results.json. Report-only; asserts
 * nothing. The label files are the source of truth.
 */

function readySet(path: string): Set<string> {
  const text = readFileSync(new URL(path, import.meta.url), 'utf8');
  const out = new Set<string>();
  for (const m of text.matchAll(/^(C5-\d+): READY/gm)) out.add(m[1]!);
  return out;
}

function wilson(k: number, n: number): [number, number] {
  if (n === 0) return [0, 0];
  const z = 1.96;
  const p = k / n;
  const d = 1 + (z * z) / n;
  const c = p + (z * z) / (2 * n);
  const w = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return [Math.max(0, (c - w) / d), Math.min(1, (c + w) / d)];
}

it('computes the study-5 statistics', () => {
  const claude = readySet('./labels-claude.md');
  const gpt = readySet('./labels-gpt.md');
  const gemini = readySet('./labels-gemini.md');
  const frozen = JSON.parse(readFileSync(new URL('./scores-frozen.json', import.meta.url), 'utf8')) as {
    id: string;
    ready: boolean;
  }[];
  const v7 = new Set(frozen.filter((s) => s.ready).map((s) => s.id));
  const ids = BLIND_FIXTURES_5.map((f) => f.id);
  const design = new Map(BLIND_FIXTURES_5.map((f) => [f.id, f.design]));

  const raters = { claude, gpt, gemini };
  const names = Object.keys(raters) as (keyof typeof raters)[];
  const pairwise: Record<string, number> = {};
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const a = raters[names[i]!]!;
      const b = raters[names[j]!]!;
      const agree = ids.filter((id) => a.has(id) === b.has(id)).length;
      pairwise[`${names[i]}-${names[j]}`] = agree / ids.length;
    }
  }

  let pSum = 0;
  const catTotals = [0, 0];
  for (const id of ids) {
    const r = names.filter((n) => raters[n].has(id)).length;
    catTotals[1]! += r;
    catTotals[0]! += 3 - r;
    pSum += (r * (r - 1) + (3 - r) * (2 - r)) / (3 * 2);
  }
  const pBar = pSum / ids.length;
  const pCat = catTotals.map((t) => t / (ids.length * 3));
  const pE = pCat.reduce((s, p) => s + p * p, 0);
  const kappa = (pBar - pE) / (1 - pE);

  const consensus = new Set(
    ids.filter((id) => names.filter((n) => raters[n].has(id)).length >= 2),
  );

  let tp = 0,
    tn = 0,
    fr = 0,
    fnr = 0;
  for (const id of ids) {
    const judged = consensus.has(id);
    const mine = v7.has(id);
    if (mine && judged) tp++;
    else if (!mine && !judged) tn++;
    else if (mine && !judged) fr++;
    else fnr++;
  }
  const frDenom = ids.filter((id) => !consensus.has(id)).length;
  const fnrDenom = ids.filter((id) => consensus.has(id)).length;

  const byCategory: Record<string, { n: number; consensusReady: number; v7Ready: number; agree: number }> = {};
  for (const id of ids) {
    const c = (byCategory[design.get(id)!] ??= { n: 0, consensusReady: 0, v7Ready: 0, agree: 0 });
    c.n++;
    if (consensus.has(id)) c.consensusReady++;
    if (v7.has(id)) c.v7Ready++;
    if (consensus.has(id) === v7.has(id)) c.agree++;
  }

  const results = {
    raters: { claudeReady: claude.size, gptReady: gpt.size, geminiReady: gemini.size },
    pairwiseAgreement: pairwise,
    fleissKappa: Number(kappa.toFixed(3)),
    consensusReady: consensus.size,
    v7Ready: v7.size,
    v7VsConsensus: {
      agreement: (tp + tn) / ids.length,
      agree: tp + tn,
      falseReady: fr,
      falseReadyDenominator: frDenom,
      falseReadyWilson95: wilson(fr, frDenom).map((x) => Number(x.toFixed(3))),
      falseNotReady: fnr,
      falseNotReadyDenominator: fnrDenom,
      falseNotReadyWilson95: wilson(fnr, fnrDenom).map((x) => Number(x.toFixed(3))),
    },
    byCategory,
    consensusReadyIds: [...consensus].sort(),
    v7ReadyIds: [...v7].sort(),
  };
  writeFileSync(new URL('./results.json', import.meta.url), JSON.stringify(results, null, 2) + '\n');
  writeFileSync(
    new URL('./consensus.json', import.meta.url),
    JSON.stringify(
      {
        rule: 'majority of the three raters (at least 2 of 3 READY)',
        ready: [...consensus].sort(),
        notReady: ids.filter((id) => !consensus.has(id)),
      },
      null,
      2,
    ) + '\n',
  );
  console.log(JSON.stringify(results, null, 2));
});
