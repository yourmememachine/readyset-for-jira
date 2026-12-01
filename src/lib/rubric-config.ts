import type { CheckId, ProjectSettings } from './types';

/**
 * Version of the scoring rubric itself (weights, thresholds baked into
 * check logic, word lists). Part of the panel cache fingerprint
 * (cross-review A8): shipping a build with retuned checks must not
 * leave previously computed scores masquerading as fresh. Bump on any
 * scoring-behaviour change.
 *
 * v2 (cross-review round 3): acceptance-criteria section must have a
 * real body; placeholder scan covers the AC field, "TBC" and "to-do";
 * `todo` needs marker context; summary tokens are deduplicated.
 * v3 (upgrade pack): bug-type issues gain the `repro-steps` check
 * (excluded from scoring for every other issue type).
 * v4 (round 2): meaningful-content tests are conjunctive;
 * the description check gains a distinct-token floor; placeholder
 * matching normalizes zero-width/punctuation/homoglyph evasions;
 * repro credit requires transcribed evidence, never template
 * scaffolding. The bump also invalidates every cached LLM draft —
 * deliberate: drafts parsed under the old extra-section tolerance
 * may carry sections the new parser drops.
 * v5 (validation pass): every check is stamped with its group —
 * Actionability (the issue's own content) vs Planning completeness
 * (the fields around it) — and the breakdown reports a subtotal per
 * group. The 36-fixture validation study (validation/VALIDATION.md)
 * then showed the weights were not the problem — half the
 * judged-not-ready fixtures still crossed the ready line on field
 * completeness — so v5 also adds content gates to the Ready grade
 * (description for all types, criteria for non-bugs, reproduction
 * for bugs; see readyGateBlocker), fixes the repro extractor to stop
 * at a criteria heading, and makes the confession filter follow
 * wrapped lines. Round 2 of the study: 36/36 agreement, zero false
 * readies, zero false not-readies.
 * v6 (blind validation study): the 24-fixture blind study in
 * validation2/VALIDATION2.md identified a consensus false-ready —
 * a migration story scored 90 despite an unresolved question about
 * scope. The no-placeholders check now also blocks Ready when it is
 * enabled and failed, alongside the existing description,
 * acceptance-criteria and reproduction gates. The regression test
 * pins both the unresolved and the resolved cases; the original
 * 36-fixture suite is unchanged and still passes 36/36.
 * v7 (third validation study): the 60-fixture three-rater study in
 * validation3/VALIDATION3.md — preregistered, and v6 did not meet
 * its criteria (agreement 65%, false-not-ready 65.6%, false-ready
 * zero) — showed the grade conflated planning completeness with
 * readiness to start. v7 decouples them: Ready = every content
 * gate passes AND every Actionability check passes; Planning
 * moves the numeric score only. Criteria headings are recognised
 * in French, German and Spanish as well as English, and tasks and
 * spikes may define done through an explicit Deliverable section.
 * Study 3 is a development set for these changes, not independent
 * confirmation of them.
 */
export const RUBRIC_VERSION = '7';

/**
 * Rubric weights (DESIGN.md §5.3). Sum of all weights = 100. When a check
 * is disabled in project settings, the score renormalizes over the
 * remaining weights, so the scale stays 0–100.
 */
export const CHECK_WEIGHTS: Record<CheckId, number> = {
  description: 20,
  'acceptance-criteria': 20,
  estimate: 10,
  priority: 5,
  assignee: 10,
  'labels-or-components': 5,
  'linked-work': 10,
  'no-placeholders': 10,
  'summary-quality': 5,
  'due-date': 5,
  'repro-steps': 10,
};

/**
 * Which kind of readiness each check measures (rubric v5). Content
 * checks — what the issue itself says — are Actionability; field and
 * tracking checks — how the work is scheduled and owned — are
 * Planning completeness. Under the default weights Planning sums to
 * 45 of 100, which is exactly why the breakdown now shows the two
 * subtotals separately instead of letting them blend into one number.
 */
export const CHECK_GROUPS: Record<CheckId, import('./types').CheckGroup> = {
  description: 'actionability',
  'acceptance-criteria': 'actionability',
  estimate: 'planning',
  priority: 'planning',
  assignee: 'planning',
  'labels-or-components': 'planning',
  'linked-work': 'planning',
  'no-placeholders': 'actionability',
  'summary-quality': 'actionability',
  'due-date': 'planning',
  'repro-steps': 'actionability',
};

export const CHECK_GROUP_LABELS: Record<import('./types').CheckGroup, string> = {
  actionability: 'Actionability — can someone start and verify this?',
  planning: 'Planning completeness — is it scheduled, owned and tracked?',
};

export const CHECK_LABELS: Record<CheckId, string> = {
  description: 'Description is substantial',
  'acceptance-criteria': 'Acceptance criteria present',
  estimate: 'Estimate set',
  priority: 'Priority set',
  assignee: 'Assignee set',
  'labels-or-components': 'Labels or component set',
  'linked-work': 'Linked work or parent/epic',
  'no-placeholders': 'No TBD / placeholder markers',
  'summary-quality': 'Summary is specific',
  'due-date': 'Due date set (high priority)',
  'repro-steps': 'Steps to reproduce documented',
};

/**
 * Issue type names (lowercased) the bug pack applies to: only these
 * types are scored on `repro-steps`; for every other type the check
 * is excluded from the denominator entirely (upgrade pack, review #1).
 */
export const BUG_ISSUE_TYPES: ReadonlySet<string> = new Set(['bug', 'defect', 'incident']);

/** Minimum extracted-text length for the description check. */
export const DESCRIPTION_MIN_CHARS = 280;

/** Priorities (lowercased names) that require a due date. */
export const DUE_DATE_PRIORITIES: ReadonlySet<string> = new Set(['highest', 'high']);

/**
 * Unresolved placeholder markers. Matched case-insensitively as whole
 * tokens (optional plural "s"), plus a few multi-word phrases.
 * ("WIP" is deliberately absent: it is standard kanban vocabulary —
 * "WIP limit" — not an unresolved-content marker.)
 */
export const PLACEHOLDER_TOKENS: readonly string[] = [
  'tbd',
  'tbc',
  'todo',
  'fixme',
  'xxx',
];

export const PLACEHOLDER_PHRASES: readonly string[] = [
  'to be decided',
  'to be determined',
  'to be confirmed',
  // Unresolved-decision constructions in running prose (study 5,
  // C5-35: "still being decided with finance — this ticket assumes
  // yes" passed every marker above and graded Ready against all
  // three reviewers; the decision is the placeholder, however it
  // is phrased).
  'being decided',
  'still undecided',
  'yet to be decided',
  'pending decision',
  'decision pending',
  'awaiting decision',
  'awaiting a decision',
  'lorem ipsum',
  'placeholder text',
  // Rubric v7: the same unresolved-decision markers in the other
  // languages whose criteria headings the rubric recognises —
  // crediting a language's criteria while missing its pending
  // markers would wave through undecided scope (study 3, S3-59).
  'pendiente:',
  'por decidir',
  'pendiente de decisión',
  'à décider',
  'à déterminer',
  'à confirmer',
  'noch zu entscheiden',
  'noch zu bestätigen',
];

/**
 * Words that carry no information about *what* the work is. A summary made
 * only of these (plus stopwords) is not specific, however it is phrased.
 */
export const VAGUE_WORDS: ReadonlySet<string> = new Set([
  'fix',
  'fixes',
  'bug',
  'bugs',
  'issue',
  'issues',
  'update',
  'updates',
  'change',
  'changes',
  'stuff',
  'thing',
  'things',
  'misc',
  'miscellaneous',
  'various',
  'some',
  'general',
  'task',
  'tasks',
  'work',
  'improve',
  'improvement',
  'improvements',
  'enhancement',
  'enhancements',
  'feature',
  'features',
  'support',
  'handle',
  'handling',
  'look',
  'check',
  'test',
  'testing',
  'refactor',
  'cleanup',
  'clean',
  'code',
  'screen',
  'page',
]);

export const STOPWORDS: ReadonlySet<string> = new Set([
  'the',
  'a',
  'an',
  'and',
  'or',
  'of',
  'to',
  'in',
  'on',
  'for',
  'with',
  'without',
  'is',
  'are',
  'be',
  'it',
  'this',
  'that',
  'as',
  'at',
  'by',
  'from',
  'into',
  'not',
  'no',
  'do',
  'does',
]);

/** Summary check tuning: minimum raw length and minimum specific tokens. */
export const SUMMARY_MIN_CHARS = 25;
export const SUMMARY_MIN_SPECIFIC_TOKENS = 3;

/** The canonical acceptance-criteria heading (the rubric reads it). */
export const ACCEPTANCE_CRITERIA_HEADING = 'Acceptance criteria';

/** Default Improve section structure (Wave 2: now per-project). */
export const DEFAULT_IMPROVE_SECTIONS: readonly string[] = [
  'Goal',
  'Context',
  ACCEPTANCE_CRITERIA_HEADING,
  'Definition of done',
];

export const DEFAULT_SETTINGS: ProjectSettings = {
  readyThreshold: 80,
  almostThreshold: 60,
  checksEnabled: {
    description: true,
    'acceptance-criteria': true,
    estimate: true,
    priority: true,
    assignee: true,
    'labels-or-components': true,
    'linked-work': true,
    'no-placeholders': true,
    'summary-quality': true,
    'due-date': true,
    'repro-steps': true,
  },
  weights: { ...CHECK_WEIGHTS },
  improveSections: [...DEFAULT_IMPROVE_SECTIONS],
  excludedIssueTypes: [],
  excludedStatuses: [],
  donePolicy: 'exclude',
  analyticsEnabled: false,
};

/** Every check id, in rubric order (settings UI + normalization). */
export const ALL_CHECK_IDS: readonly CheckId[] = [
  'description',
  'acceptance-criteria',
  'estimate',
  'priority',
  'assignee',
  'labels-or-components',
  'linked-work',
  'no-placeholders',
  'summary-quality',
  'due-date',
  'repro-steps',
];

/**
 * Checks a project may switch off in settings. Wave 2: every check is
 * toggleable (previously only estimate / due-date / repro-steps).
 */
export const TOGGLEABLE_CHECKS: readonly CheckId[] = ALL_CHECK_IDS;
