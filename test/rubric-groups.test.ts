import { describe, expect, it } from 'vitest';
import { groupSubtotals, scoreIssue } from '../src/lib/rubric';
import { CHECK_GROUPS } from '../src/lib/rubric-config';
import { LONG_DESCRIPTION, makeEmptyIssue, makeIssue } from './fixtures';

/**
 * Rubric v5 group split: every check is stamped Actionability or
 * Planning completeness, and the subtotals expose how much of a score
 * is the issue's own content versus the fields around it.
 */
describe('check groups', () => {
  it('stamps the content checks as actionability', () => {
    for (const id of [
      'description',
      'acceptance-criteria',
      'no-placeholders',
      'summary-quality',
      'repro-steps',
    ] as const) {
      expect(CHECK_GROUPS[id]).toBe('actionability');
    }
  });

  it('stamps the field/tracking checks as planning', () => {
    for (const id of [
      'estimate',
      'priority',
      'assignee',
      'labels-or-components',
      'linked-work',
      'due-date',
    ] as const) {
      expect(CHECK_GROUPS[id]).toBe('planning');
    }
  });

  it('planning sums to 45 of 100 under the default weights (the critique the split answers)', () => {
    const scored = scoreIssue(makeIssue());
    const subtotals = groupSubtotals(scored.checks);
    expect(subtotals.planning.total).toBe(45);
    expect(subtotals.actionability.total).toBe(55);
  });

  it('a fully specified story scores 100% in both groups', () => {
    const subtotals = groupSubtotals(scoreIssue(makeIssue()).checks);
    expect(subtotals.actionability.percent).toBe(100);
    expect(subtotals.planning.percent).toBe(100);
  });

  it('a field-complete but content-empty issue shows planning full, actionability low', () => {
    // Every planning field filled, no description content at all: the
    // exact shape that used to read as one blended number. The split
    // exposes it: planning 100%, actionability 27% (only the specific
    // summary and the no-placeholders pass survive), total 60 — the
    // "almost" line, never the ready line.
    const issue = makeIssue({ descriptionText: '', acceptanceCriteriaText: null });
    const scored = scoreIssue(issue);
    const subtotals = groupSubtotals(scored.checks);
    expect(subtotals.planning.percent).toBe(100);
    expect(subtotals.actionability.percent).toBe(27);
    expect(scored.score).toBe(60);
    expect(scored.grade).toBe('almost');
  });

  it('a content-complete but unplanned issue shows the mirror image', () => {
    const issue = makeIssue({
      storyPoints: null,
      originalEstimateSeconds: null,
      priority: null,
      assignee: null,
      labels: [],
      components: [],
      linkedIssueCount: 0,
      parentKey: null,
      epicKey: null,
    });
    const subtotals = groupSubtotals(scoreIssue(issue).checks);
    expect(subtotals.actionability.percent).toBe(100);
    // Not 0: the due-date check passes vacuously when no high
    // priority is set ("not required"), worth 5 of the 45.
    expect(subtotals.planning.percent).toBe(11);
  });

  it("a bug's repro-steps weight joins actionability (denominator 110)", () => {
    const bug = makeIssue({ issueType: 'Bug' });
    const subtotals = groupSubtotals(scoreIssue(bug).checks);
    expect(subtotals.actionability.total).toBe(65);
    expect(subtotals.planning.total).toBe(45);
  });

  it('the Ready grade is gated on acceptance criteria for stories', () => {
    // Full fields, thorough prose, no criteria anywhere: scores 80
    // (the ready line) but done is undefined, so the grade caps.
    const issue = makeIssue({
      descriptionText: [
        'Merchants integrating with the public API currently have no protection',
        'against bursty client traffic, and a single noisy integration can degrade',
        'latency for everyone on the platform. This work adds token-bucket rate',
        'limiting to the gateway so each API key receives a fair, predictable',
        'quota and the platform stays responsive under load. The gateway team',
        'has traced the worst p99 spikes to three integrations retrying without',
        'backoff, and support holds eleven open tickets that all reduce to the',
        'same pattern of one client starving the shared worker pool.',
      ].join('\n'),
      acceptanceCriteriaText: null,
    });
    const scored = scoreIssue(issue);
    expect(scored.score).toBe(80);
    expect(scored.grade).toBe('almost');
    expect(scored.gradeGate).toBe('acceptance-criteria');
  });

  it('the Ready grade is gated on reproduction steps for bugs', () => {
    // A full story text on a bug: everything passes except repro.
    const scored = scoreIssue(makeIssue({ issueType: 'Bug', descriptionText: LONG_DESCRIPTION }));
    expect(scored.score).toBe(91);
    expect(scored.grade).toBe('almost');
    expect(scored.gradeGate).toBe('repro-steps');
  });

  it('a repro section that only confesses missing steps earns no repro credit', () => {
    // Regression for the study's N12: the section body must stop at
    // the criteria heading instead of inheriting its bullets.
    const issue = makeIssue({
      issueType: 'Bug',
      descriptionText: [
        'Customers report that the monthly usage export sometimes arrives with',
        'the totals column shifted one row down, so the numbers no longer line',
        'up with the account names beside them. Two enterprise accounts have',
        'flagged it this quarter, and finance cannot reconcile their invoices',
        'until the export is trustworthy again.',
        '',
        'Steps to reproduce:',
        'The steps were not documented in the issue. They are to be provided by',
        'the reporter before triage.',
        '',
        'Acceptance criteria:',
        '- The exported totals align with the account names on every row.',
      ].join('\n'),
    });
    const scored = scoreIssue(issue);
    expect(scored.checks.find((c) => c.id === 'repro-steps')?.passed).toBe(false);
    expect(scored.gradeGate).toBe('repro-steps');
  });

  it('a complete issue is Ready with no gate', () => {
    const scored = scoreIssue(makeIssue());
    expect(scored.grade).toBe('ready');
    expect(scored.gradeGate).toBeNull();
  });

  it('an empty issue still reports both groups without dividing by zero', () => {
    const subtotals = groupSubtotals(scoreIssue(makeEmptyIssue()).checks);
    expect(subtotals.actionability.total).toBeGreaterThan(0);
    expect(subtotals.planning.total).toBeGreaterThan(0);
    // Only the vacuous passes remain: no-placeholders (10/55 = 18%)
    // on actionability, due-date (5/45 = 11%) on planning.
    expect(subtotals.actionability.percent).toBe(18);
    expect(subtotals.planning.percent).toBe(11);
  });
});
