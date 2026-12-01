import { describe, expect, it } from 'vitest';
import { groupSubtotals, scoreIssue } from '../src/lib/rubric';
import { LONG_DESCRIPTION, makeIssue } from './fixtures';

/**
 * Invariants of rubric v6, stated as properties rather than examples:
 * the Ready grade can never be reached past a failed content gate,
 * planning fields can never manufacture Actionability, and scoring
 * is a pure function of the payload. Each test pins one property;
 * a failure here means the rubric's contract broke, not a fixture.
 */

const VALID_AC =
  'The service returns the correct response for valid requests. ' +
  'Invalid requests return a documented error and are logged.';

/** LONG_DESCRIPTION without its acceptance-criteria section, padded
 *  with further operational prose so the description itself stays
 *  substantial and diverse — only the criteria are missing. */
const NO_AC_DESCRIPTION = [
  LONG_DESCRIPTION.split('\n\nAcceptance criteria:')[0],
  'Additional operational context explains request handling,',
  'customer impact, rollout sequencing, monitoring, rollback,',
  'and ownership across production environments.',
].join(' ');

describe('rubric v6 invariants', () => {
  it('is deterministic: identical payloads score identically', () => {
    const issue = makeIssue();
    expect(scoreIssue(issue)).toEqual(scoreIssue(issue));
    expect(JSON.stringify(scoreIssue(issue))).toBe(JSON.stringify(scoreIssue(issue)));
  });

  it('never awards Ready when the description gate fails', () => {
    const result = scoreIssue(
      makeIssue({
        descriptionText: 'x'.repeat(350),
        acceptanceCriteriaText: VALID_AC,
      }),
    );
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.grade).toBe('almost');
    expect(result.gradeGate).toBe('description');
  });

  it('never awards Ready to a non-bug without acceptance criteria', () => {
    const result = scoreIssue(
      makeIssue({
        descriptionText: NO_AC_DESCRIPTION,
        acceptanceCriteriaText: null,
        issueType: 'Story',
      }),
    );
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.grade).toBe('almost');
    expect(result.gradeGate).toBe('acceptance-criteria');
  });

  it('never awards Ready to a bug without reproduction evidence', () => {
    const result = scoreIssue(
      makeIssue({
        issueType: 'Bug',
        descriptionText: LONG_DESCRIPTION,
        acceptanceCriteriaText: VALID_AC,
      }),
    );
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.grade).toBe('almost');
    expect(result.gradeGate).toBe('repro-steps');
  });

  it.each([
    ['summary', { summary: 'TBD: notification migration scope' }],
    ['description', { descriptionText: `${LONG_DESCRIPTION}\n\nTBD: deployment scope` }],
    [
      'acceptance criteria field',
      { acceptanceCriteriaText: `${VALID_AC} TBD: additional notification scope` },
    ],
  ])('gates Ready for an unresolved placeholder in the %s', (_where, overrides) => {
    const result = scoreIssue(makeIssue(overrides));
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.grade).toBe('almost');
    expect(result.gradeGate).toBe('no-placeholders');
  });

  it('applies the reproduction check to bugs only', () => {
    const story = scoreIssue(makeIssue({ issueType: 'Story' }));
    expect(story.checks.some((check) => check.id === 'repro-steps')).toBe(false);
    const bug = scoreIssue(makeIssue({ issueType: 'Bug', acceptanceCriteriaText: VALID_AC }));
    expect(bug.checks.some((check) => check.id === 'repro-steps')).toBe(true);
  });

  it('keeps Actionability unchanged when only planning fields change', () => {
    const complete = scoreIssue(makeIssue());
    const unplanned = scoreIssue(
      makeIssue({
        storyPoints: null,
        originalEstimateSeconds: null,
        assignee: null,
        priority: null,
        labels: [],
        components: [],
        linkedIssueCount: 0,
      }),
    );
    const before = groupSubtotals(complete.checks);
    const after = groupSubtotals(unplanned.checks);
    expect(after.actionability).toEqual(before.actionability);
    expect(after.planning.earned).toBeLessThan(before.planning.earned);
    expect(unplanned.score).toBeLessThan(complete.score);
  });

  it('keeps the placeholder gate in force at a high numerical score', () => {
    const result = scoreIssue(
      makeIssue({ descriptionText: `${LONG_DESCRIPTION}\n\nTBD: confirm migration scope` }),
    );
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.grade).not.toBe('ready');
    expect(result.gradeGate).toBe('no-placeholders');
  });

  it('awards Ready once the blocking defect is genuinely resolved', () => {
    const result = scoreIssue(makeIssue());
    expect(result.score).toBe(100);
    expect(result.grade).toBe('ready');
    expect(result.gradeGate).toBeNull();
  });
});
