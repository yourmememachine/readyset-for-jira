import { describe, expect, it } from 'vitest';
import { scoreIssue } from '../src/lib/rubric';
import { VALIDATION_FIXTURES } from '../validation/fixtures';

/**
 * The rubric validation study, kept executable: every fixture carries
 * a readiness judgement made independently of the rubric (see
 * validation/fixtures.ts), and this test measures the rubric against
 * those judgements. Targets, set before the first run: agreement
 * >= 85%, false-ready <= 5% of judged-not-ready, false-not-ready
 * <= 15% of judged-ready. The recorded rounds live in
 * validation/VALIDATION.md.
 */
describe('rubric validation study', () => {
  it('meets the pre-registered agreement targets against independent judgements', () => {
    let tp = 0;
    let tn = 0;
    let falseReady = 0;
    let falseNotReady = 0;
    const rows: string[] = [];
    for (const fixture of VALIDATION_FIXTURES) {
      const scored = scoreIssue(fixture.issue);
      const rubricReady = scored.grade === 'ready';
      if (rubricReady && fixture.ready) tp += 1;
      else if (!rubricReady && !fixture.ready) tn += 1;
      else if (rubricReady && !fixture.ready) falseReady += 1;
      else falseNotReady += 1;
      rows.push(
        `${fixture.id} judged=${fixture.ready ? 'READY' : 'NOT  '} rubric=${scored.grade} score=${scored.score}`,
      );
    }
    const judgedReady = VALIDATION_FIXTURES.filter((f) => f.ready).length;
    const judgedNotReady = VALIDATION_FIXTURES.length - judgedReady;
    const agreement = (tp + tn) / VALIDATION_FIXTURES.length;
    const falseReadyRate = falseReady / judgedNotReady;
    const falseNotReadyRate = falseNotReady / judgedReady;
    // The full table is the study's raw output; it prints on every run.
    console.log(
      [
        '--- rubric validation study ---',
        ...rows,
        `agreement=${agreement.toFixed(3)} falseReady=${falseReady}/${judgedNotReady} (${falseReadyRate.toFixed(3)}) falseNotReady=${falseNotReady}/${judgedReady} (${falseNotReadyRate.toFixed(3)})`,
      ].join('\n'),
    );
    expect(agreement).toBeGreaterThanOrEqual(0.85);
    expect(falseReadyRate).toBeLessThanOrEqual(0.05);
    expect(falseNotReadyRate).toBeLessThanOrEqual(0.15);
  });
});
