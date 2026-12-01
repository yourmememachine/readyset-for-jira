import { writeFileSync } from 'node:fs';
import { it } from 'vitest';
import { scoreIssue } from '../src/lib/rubric';
import { BLIND_FIXTURES_3 } from './fixtures3';

/**
 * Study 3 scoring freeze. Runs the shipped v6 rubric over the
 * committed fixtures and writes scores-frozen.json. This file is
 * committed in the same preregistration commit as the fixtures —
 * before any rater saw the set — so the scores cannot be tuned to
 * the labels. Report-only; asserts nothing.
 */
it('freezes the v6 scores for the study-3 set', () => {
  const scores = BLIND_FIXTURES_3.map(({ id, issue }) => {
    const r = scoreIssue(issue);
    return { id, score: r.score, grade: r.grade, gradeGate: r.gradeGate, ready: r.grade === 'ready' };
  });
  writeFileSync(new URL('./scores-frozen.json', import.meta.url), JSON.stringify(scores, null, 2) + '\n');
  console.log(`study 3 freeze: ${scores.filter((s) => s.ready).length}/${scores.length} Ready under v6`);
});
