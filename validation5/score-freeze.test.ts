import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BLIND_FIXTURES_5 } from './fixtures5';

/**
 * The frozen v7 scores are a preregistered record, committed with
 * the fixtures before any rater saw the set (see PROTOCOL.md).
 * This test guards the record's integrity — it must never
 * regenerate it.
 */
describe('study 5 frozen-score record', () => {
  it('holds one v7 score per fixture, ids aligned', () => {
    const frozen = JSON.parse(
      readFileSync(new URL('./scores-frozen.json', import.meta.url), 'utf8'),
    ) as { id: string; score: number; grade: string; ready: boolean }[];
    expect(frozen).toHaveLength(BLIND_FIXTURES_5.length);
    expect(frozen.map((s) => s.id)).toEqual(BLIND_FIXTURES_5.map((f) => f.id));
    for (const entry of frozen) {
      expect(entry.ready).toBe(entry.grade === 'ready');
    }
  });
});
