import { writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { groupSubtotals, scoreIssue } from '../src/lib/rubric';
import { SEEDED_CASES } from './fixtures-seeded';

/**
 * Study 4 — seeded-blocker benchmark (PROTOCOL.md, written before
 * this run). Every case starts from a base issue that scores
 * 100 / Ready; a registered mutation is applied; the shipped v6
 * scoring code must detect the blocker, name the right gate, leave
 * Actionability untouched for planning-only mutations, and score
 * the unmutated base back at exactly its original result.
 */

interface CaseResult {
  id: string;
  kind: string;
  baseScore: number;
  mutatedScore: number;
  mutatedGrade: string;
  gradeGate: string | null;
  expectedGate: string | null;
  detected: boolean;
  gateCorrect: boolean | null;
}

const results: CaseResult[] = [];
let falseReady = 0;
let actionabilityViolations = 0;
let repairFailures = 0;

describe('study 4: seeded blockers', () => {
  for (const c of SEEDED_CASES) {
    it(`case ${c.id}`, () => {
      const baseResult = scoreIssue(c.base);
      expect(baseResult.score).toBe(100);
      expect(baseResult.grade).toBe('ready');

      const mutated = scoreIssue(c.mutated);
      const failedCheck = (id: string) => mutated.checks.find((ch) => ch.id === id)?.passed === false;

      let detected = true;
      let gateCorrect: boolean | null = null;
      if (c.planningOnly) {
        // Planning-only: grade stays Ready, score drops, and the
        // Actionability subtotal is byte-identical to the base's.
        detected = mutated.grade === 'ready' && mutated.score < baseResult.score;
        const before = groupSubtotals(baseResult.checks);
        const after = groupSubtotals(mutated.checks);
        if (JSON.stringify(after.actionability) !== JSON.stringify(before.actionability)) {
          actionabilityViolations += 1;
          detected = false;
        }
        expect(mutated.grade).toBe('ready');
        expect(after.actionability).toEqual(before.actionability);
        expect(after.planning.earned).toBeLessThan(before.planning.earned);
      } else {
        // Content blocker: never Ready; the named gate (when the
        // score still reaches the gate) is the registered one, and
        // the registered check has failed.
        if (mutated.grade === 'ready') falseReady += 1;
        expect(mutated.grade).not.toBe('ready');
        if (c.expectedGate) {
          expect(failedCheck(c.expectedGate)).toBe(true);
          if (mutated.gradeGate !== null) {
            gateCorrect = mutated.gradeGate === c.expectedGate;
            expect(mutated.gradeGate).toBe(c.expectedGate);
          }
        }
        detected = mutated.grade !== 'ready';
      }

      // Repair: the unmutated base scores exactly as it did before.
      const repaired = scoreIssue(c.base);
      if (JSON.stringify(repaired) !== JSON.stringify(baseResult)) repairFailures += 1;
      expect(repaired).toEqual(baseResult);

      results.push({
        id: c.id,
        kind: c.kind,
        baseScore: baseResult.score,
        mutatedScore: mutated.score,
        mutatedGrade: mutated.grade,
        gradeGate: mutated.gradeGate,
        expectedGate: c.expectedGate,
        detected,
        gateCorrect,
      });
    });
  }

  it('writes the results file and prints the summary', () => {
    writeFileSync(
      new URL('./results.json', import.meta.url),
      JSON.stringify(results, null, 2) + '\n',
    );
    const gated = results.filter((r) => r.expectedGate !== null);
    const gateChecked = gated.filter((r) => r.gateCorrect !== null);
    console.log(
      `study 4: ${results.length} cases | false-ready ${falseReady} | ` +
        `gate correct ${gateChecked.filter((r) => r.gateCorrect).length}/${gateChecked.length} named-gate cases | ` +
        `actionability violations ${actionabilityViolations} | repair failures ${repairFailures}`,
    );
    expect(falseReady).toBe(0);
    expect(actionabilityViolations).toBe(0);
    expect(repairFailures).toBe(0);
  });
});
