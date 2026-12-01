import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BLIND_FIXTURES_3 } from './fixtures3';

/**
 * The frozen v6 scores are a preregistered record: they were
 * computed under rubric v6 and committed BEFORE any rater saw the
 * set (see PROTOCOL.md). This test guards the record's integrity —
 * it must never regenerate it. Later rubrics are evaluated against
 * the study separately (a development-set retrospective), never by
 * rewriting the freeze.
 */
describe('study 3 frozen-score record', () => {
  it('holds one v6 score per fixture, ids aligned', () => {
    const frozen = JSON.parse(
      readFileSync(new URL('./scores-frozen.json', import.meta.url), 'utf8'),
    ) as { id: string; score: number; grade: string; ready: boolean }[];
    expect(frozen).toHaveLength(BLIND_FIXTURES_3.length);
    expect(frozen.map((s) => s.id)).toEqual(BLIND_FIXTURES_3.map((f) => f.id));
    for (const entry of frozen) {
      expect(entry.score).toBeGreaterThanOrEqual(0);
      expect(entry.score).toBeLessThanOrEqual(100);
      expect(entry.ready).toBe(entry.grade === 'ready');
    }
  });
});
