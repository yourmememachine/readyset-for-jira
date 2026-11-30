import { describe, expect, it } from 'vitest';
import { scoreIssue } from '../src/lib/rubric';
import { makeIssue } from './fixtures';

/**
 * Regression test for the blind-study finding (validation2): a story
 * with every field set, a substantial description and acceptance
 * criteria — but an unresolved TBD about the work's scope — scored
 * 90 and graded Ready under rubric v5, while two independent blind
 * raters both judged it not ready. Rubric v6 gates Ready on the
 * no-placeholders check.
 */
describe('placeholder Ready gate (rubric v6)', () => {
  it('holds a high-scoring story at Almost while a TBD is unresolved', () => {
    const scored = scoreIssue(
      makeIssue({
        summary: 'Migrate the notification service to the new queue',
        descriptionText: [
          'Move notification sending from the legacy cron worker to the new',
          'managed queue so we can retire the old box before its contract',
          'ends in January. TBD: which notifications are in scope for the',
          'first move — product to confirm. The migration must not drop or',
          'duplicate any customer-facing notification.',
          '',
          'Acceptance criteria:',
          '- All in-scope notifications are sent via the new queue in production.',
          '- No notification is sent twice during the cutover window.',
        ].join('\n'),
        storyPoints: 8,
      }),
    );
    expect(scored.score).toBeGreaterThanOrEqual(80);
    expect(scored.grade).toBe('almost');
    expect(scored.gradeGate).toBe('no-placeholders');
  });

  it('grades the same story Ready once the placeholder is resolved', () => {
    const scored = scoreIssue(
      makeIssue({
        summary: 'Migrate the notification service to the new queue',
        descriptionText: [
          'Move notification sending from the legacy cron worker to the new',
          'managed queue so we can retire the old box before its contract',
          'ends in January. The first move covers transactional email and',
          'webhook failure notices; marketing email moves in a later phase.',
          'The migration must not drop or duplicate any notification.',
          '',
          'Acceptance criteria:',
          '- All in-scope notifications are sent via the new queue in production.',
          '- No notification is sent twice during the cutover window.',
        ].join('\n'),
        storyPoints: 8,
      }),
    );
    expect(scored.grade).toBe('ready');
    expect(scored.gradeGate).toBeNull();
  });
});
