import { readFileSync, writeFileSync } from 'node:fs';
import { it } from 'vitest';
import { scoreIssue } from '../src/lib/rubric';
import { BLIND_FIXTURES_3 } from './fixtures3';

/**
 * Development-set retrospective: rubric v7 was informed by this
 * study's published disagreements, so its agreement here is NOT
 * independent confirmation — that is what the separately
 * preregistered confirmatory study (validation5) is for. This
 * file only measures how much of the systematic gap the three
 * principled changes close on the set that exposed them.
 * Report-only; asserts nothing.
 */
it('scores the study-3 set under v7 against the published consensus', () => {
  const consensus = JSON.parse(
    readFileSync(new URL('./consensus.json', import.meta.url), 'utf8'),
  ) as { ready: string[] };
  const judgedReady = new Set(consensus.ready);
  let agree = 0;
  let falseReady = 0;
  let falseNotReady = 0;
  const perFixture = BLIND_FIXTURES_3.map(({ id, issue }) => {
    const r = scoreIssue(issue);
    const ready = r.grade === 'ready';
    const judged = judgedReady.has(id);
    if (ready === judged) agree++;
    else if (ready) falseReady++;
    else falseNotReady++;
    return { id, score: r.score, grade: r.grade, ready, judgedReady: judged };
  });
  const out = {
    rubric: 'v7',
    note: 'Development-set retrospective — not independent confirmation.',
    agree,
    total: perFixture.length,
    agreement: agree / perFixture.length,
    falseReady,
    falseNotReady,
    perFixture,
  };
  writeFileSync(
    new URL('./retrospective-v7.json', import.meta.url),
    JSON.stringify(out, null, 2) + '\n',
  );
  console.log(
    `v7 on study 3 (development set): agreement ${agree}/${perFixture.length}, false-ready ${falseReady}, false-not-ready ${falseNotReady}`,
  );
});
