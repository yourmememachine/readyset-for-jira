import { LONG_DESCRIPTION, makeEmptyIssue, makeIssue } from '../test/fixtures';
import type { NormalizedIssue } from '../src/lib/types';

/**
 * Rubric validation study fixtures (rubric v5).
 *
 * Each fixture is a realistic issue paired with a readiness
 * classification made INDEPENDENTLY of the rubric: the standard is
 * the one an experienced engineer or tech lead applies at sprint
 * planning — "could someone start this tomorrow, and would they know
 * when it is done?" The rationale is recorded per fixture BEFORE the
 * rubric scores it. The study (VALIDATION.md) then measures the
 * rubric against these judgements: agreement, false-ready rate
 * (rubric says ready, judgement says not), false-not-ready rate.
 *
 * Classifications were fixed before the first study run; the run's
 * disagreements are reported, not edited away.
 */
export interface ValidationFixture {
  id: string;
  /** The independent judgement: is this issue ready to start? */
  ready: boolean;
  /** Why, in one line, written before scoring. */
  rationale: string;
  issue: NormalizedIssue;
}

/** Long problem prose with NO acceptance criteria anywhere. */
const DESC_NO_AC = [
  'Merchants integrating with the public API currently have no protection',
  'against bursty client traffic, and a single noisy integration can degrade',
  'latency for everyone on the platform. This work adds token-bucket rate',
  'limiting to the gateway so each API key receives a fair, predictable',
  'quota and the platform stays responsive under load. The gateway team',
  'has traced the worst p99 spikes to three integrations retrying without',
  'backoff, and support holds eleven open tickets that all reduce to the',
  'same pattern of one client starving the shared worker pool.',
].join('\n');

/** 280+ characters of repeated tokens: length without vocabulary. */
const DESC_GIBBERISH = Array.from({ length: 46 }, () => 'pipeline buffer pipeline buffer').join(' ');

/** A bug report with real steps and expected/actual behaviour. */
const DESC_BUG_REPRO = [
  'Since the 4.2 deploy, saving a draft invoice with more than fifty line',
  'items silently drops every item after the fiftieth. Finance noticed when',
  'a customer was under-billed for a consolidated shipment, and support can',
  'reproduce the loss on demand against the production build.',
  '',
  'Steps to reproduce:',
  '1. Create a draft invoice and add fifty-one line items.',
  '2. Save the draft and reopen it from the invoice list.',
  '3. Count the line items shown in the editor.',
  '',
  'Expected: all fifty-one line items are still present after reopening.',
  'Actual: only the first fifty line items are present; the rest are gone.',
  '',
  'Acceptance criteria:',
  '- A draft saved with fifty-one or more line items reopens with every item intact.',
  '- A regression test covers the fifty-item boundary.',
].join('\n');

/** A bug report whose repro section only confesses the steps are absent. */
const DESC_BUG_CONFESSION = [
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
  '- A regression test covers the reported export shape.',
].join('\n');

/** A bug described with Expected/Actual labels but no AC section. */
const DESC_BUG_EXPECTED_ACTUAL = [
  'The session timeout warning appears only after the session has already',
  'expired, so users lose unsaved form input without any chance to extend',
  'their session. The warning was designed to appear two minutes before',
  'expiry, and the regression arrived with the new token refresh flow.',
  '',
  'Expected: a warning banner appears two minutes before the session',
  'expires, offering a button that extends the session.',
  'Actual: no banner appears; the next click after expiry redirects to',
  'the login page and the form input is lost.',
].join('\n');

/** Long prose whose only criteria content is a prose mention (not a section). */
const DESC_AC_MENTION = [
  DESC_NO_AC,
  '',
  'Acceptance criteria are not yet written — the PM will add them Friday.',
].join('\n');

/** Long prose with a criteria section whose body is a placeholder. */
const DESC_AC_TBD = [
  'Merchants integrating with the public API currently have no protection',
  'against bursty client traffic, and a single noisy integration can degrade',
  'latency for everyone on the platform. This work adds token-bucket rate',
  'limiting to the gateway so each API key receives a fair, predictable',
  'quota and the platform stays responsive under load.',
  '',
  'Acceptance criteria:',
  'TBD',
].join('\n');

/** A spike/research description: the question and the decision it feeds. */
const DESC_SPIKE = [
  'The ingestion pipeline drops events whenever a downstream consumer',
  'stalls for more than a few seconds, and the team has three candidate',
  'backpressure strategies with no evidence for choosing between them.',
  'This spike prototypes bounded-queue shedding and credit-based flow',
  'control against a replay of last month\u2019s peak traffic, and writes up',
  'which strategy keeps event loss at zero while holding p99 latency',
  'under the current service objective.',
  '',
  'Acceptance criteria:',
  '- A written comparison of both strategies against the replayed peak.',
  '- A recommendation the team can take into the design review.',
].join('\n');

/** Prose about a todo-list product: "todo" as vocabulary, not a marker. */
const DESC_TODO_PROSE = [
  'Shared todo lists lose their sharing permissions whenever the list',
  'owner edits the list title on mobile: collaborators silently drop to',
  'view-only and the owner is never told. The team traced it to the',
  'mobile client sending a partial permissions object on title saves,',
  'which the API treats as a full replacement for the sharing settings.',
  '',
  'Acceptance criteria:',
  '- Editing a todo list title on mobile leaves collaborator roles unchanged.',
  '- A regression test covers title edits against a shared list.',
].join('\n');

/** A full Japanese description and criteria (space-separated phrases). */
const DESC_JP = [
  'ゲートウェイ は 現在 単一 の 統合 が プラットフォーム 全体 の リクエスト 予算 を',
  '消費 する こと を 許して おり 支援 チーム は 最悪 の 遅延 スパイク を その パターン に',
  'たどって います この 作業 では ゲートウェイ に トークン バケット 方式 の レート 制限 を',
  '追加 し 各 API キー が 公平 で 予測 可能 な クォータ を 受け取り 負荷 の 下 でも',
  'プラットフォーム が 応答 し 続ける ように します',
  '',
  'Acceptance criteria:',
  '- ログインできること',
  '- エラーが表示されること',
  '- クォータ超過時に429が返ること',
].join('\n');

export const VALIDATION_FIXTURES: ValidationFixture[] = [
  // ---- Judged READY -------------------------------------------------
  {
    id: 'R01',
    ready: true,
    rationale: 'Complete story: goal, context, criteria, owner, estimate.',
    issue: makeIssue({ key: 'VAL-01' }),
  },
  {
    id: 'R02',
    ready: true,
    rationale: 'Bug with exact steps, expected/actual, criteria and owner.',
    issue: makeIssue({ key: 'VAL-02', issueType: 'Bug', descriptionText: DESC_BUG_REPRO }),
  },
  {
    id: 'R03',
    ready: true,
    rationale: 'Content complete; estimation and labelling happen at planning, they do not block starting.',
    issue: makeIssue({
      key: 'VAL-03',
      storyPoints: null,
      originalEstimateSeconds: null,
      labels: [],
      components: [],
    }),
  },
  {
    id: 'R04',
    ready: true,
    rationale: 'Fully specified but unassigned; assignment is a planning act, not a content gap.',
    issue: makeIssue({ key: 'VAL-04', assignee: null }),
  },
  {
    id: 'R05',
    ready: true,
    rationale: 'Bug with steps in the description and criteria in the dedicated field.',
    issue: makeIssue({
      key: 'VAL-05',
      issueType: 'Bug',
      descriptionText: DESC_BUG_REPRO.split('\n\nAcceptance criteria:')[0] ?? '',
      acceptanceCriteriaText:
        'A draft saved with fifty-one or more line items reopens with every item intact, and a regression test covers the fifty-item boundary.',
    }),
  },
  {
    id: 'R06',
    ready: true,
    rationale: 'Standalone story, fully specified; nothing to link is not a blocker.',
    issue: makeIssue({ key: 'VAL-06', linkedIssueCount: 0, parentKey: null, epicKey: null }),
  },
  {
    id: 'R07',
    ready: true,
    rationale: 'Task estimated in time rather than points; everything else complete.',
    issue: makeIssue({ key: 'VAL-07', issueType: 'Task', storyPoints: null, originalEstimateSeconds: 7200 }),
  },
  {
    id: 'R08',
    ready: true,
    rationale: 'Criteria live in the dedicated field instead of a description section.',
    issue: makeIssue({
      key: 'VAL-08',
      descriptionText: DESC_NO_AC,
      acceptanceCriteriaText:
        'Requests beyond the configured quota return HTTP 429 with a Retry-After header; quota is configurable per API key without a deploy; metrics expose rejected-request counts per API key.',
    }),
  },
  {
    id: 'R09',
    ready: true,
    rationale: 'Bug with documented steps; priority unset does not stop a reproduced defect.',
    issue: makeIssue({ key: 'VAL-09', issueType: 'Bug', descriptionText: DESC_BUG_REPRO, priority: null }),
  },
  {
    id: 'R10',
    ready: true,
    rationale: 'Medium priority with no due date; nothing about the work is blocked.',
    issue: makeIssue({ key: 'VAL-10', priority: 'Medium', dueDate: null }),
  },
  {
    id: 'R11',
    ready: true,
    rationale: 'Classified by component instead of labels; fully specified otherwise.',
    issue: makeIssue({ key: 'VAL-11', labels: [], components: ['billing'] }),
  },
  {
    id: 'R12',
    ready: true,
    rationale: 'Spike with a sharp question, a method, and a written deliverable as its criteria.',
    issue: makeIssue({
      key: 'VAL-12',
      issueType: 'Task',
      summary: 'Spike: evaluate queue backpressure strategies for the ingestion pipeline',
      descriptionText: DESC_SPIKE,
    }),
  },
  {
    id: 'R13',
    ready: true,
    rationale: 'Sloppy summary, but the description and criteria carry the full specification.',
    issue: makeIssue({ key: 'VAL-13', summary: 'Update stuff' }),
  },
  {
    id: 'R14',
    ready: true,
    rationale: 'Zero points recorded for a small fully-specified change; the specification is what matters.',
    issue: makeIssue({ key: 'VAL-14', storyPoints: 0 }),
  },
  {
    id: 'R15',
    ready: true,
    rationale: 'Highest priority without a due date is a scheduling gap, not a content gap.',
    issue: makeIssue({ key: 'VAL-15', priority: 'Highest', dueDate: null }),
  },
  {
    id: 'R16',
    ready: true,
    rationale: 'Highest priority with its due date set; complete on every axis.',
    issue: makeIssue({ key: 'VAL-16', priority: 'Highest', dueDate: '2026-12-01' }),
  },
  {
    id: 'R17',
    ready: true,
    rationale: 'Bug in a todo-list product; the word todo is vocabulary here, not a marker.',
    issue: makeIssue({
      key: 'VAL-17',
      issueType: 'Bug',
      summary: 'Fix sharing permissions for shared todo lists in the mobile app',
      descriptionText: `${DESC_TODO_PROSE}\n\nSteps to reproduce:\n1. Share a todo list with a collaborator as editor.\n2. Rename the list from the mobile app.\n3. Check the collaborator role.\n\nExpected: the collaborator stays an editor.\nActual: the collaborator drops to view-only.`,
    }),
  },
  {
    id: 'R18',
    ready: true,
    rationale: 'Placed under an epic rather than linked; fully specified.',
    issue: makeIssue({ key: 'VAL-18', linkedIssueCount: 0, parentKey: null, epicKey: 'RS-100' }),
  },
  {
    id: 'R19',
    ready: true,
    rationale: 'Sub-task under a parent; fully specified.',
    issue: makeIssue({ key: 'VAL-19', issueType: 'Task', linkedIssueCount: 0, parentKey: 'RS-50', epicKey: null }),
  },
  {
    id: 'R20',
    ready: true,
    rationale: 'Content complete; estimate and assignee are both planning-time acts.',
    issue: makeIssue({ key: 'VAL-20', storyPoints: null, originalEstimateSeconds: null, assignee: null }),
  },
  {
    id: 'R21',
    ready: true,
    rationale: 'No labels, but parented and otherwise complete.',
    issue: makeIssue({ key: 'VAL-21', labels: [], components: [], linkedIssueCount: 0, parentKey: 'RS-50' }),
  },
  {
    id: 'R22',
    ready: true,
    rationale: 'Reproduced bug with criteria in the field; unassigned bugs are still startable.',
    issue: makeIssue({
      key: 'VAL-22',
      issueType: 'Bug',
      descriptionText: DESC_BUG_REPRO.split('\n\nAcceptance criteria:')[0] ?? '',
      acceptanceCriteriaText:
        'A draft saved with fifty-one or more line items reopens with every item intact.',
      assignee: null,
    }),
  },
  {
    id: 'R23',
    ready: true,
    rationale: 'Complete Japanese story: goal, context and criteria all present.',
    issue: makeIssue({
      key: 'VAL-23',
      summary: 'ゲートウェイにレート制限を追加する',
      descriptionText: DESC_JP,
    }),
  },
  {
    id: 'R24',
    ready: true,
    rationale: 'High priority, dated, time-estimated, labelled; complete.',
    issue: makeIssue({
      key: 'VAL-24',
      priority: 'High',
      dueDate: '2026-12-10',
      storyPoints: null,
      originalEstimateSeconds: 14400,
      labels: ['ops'],
    }),
  },
  // ---- Judged NOT READY ---------------------------------------------
  {
    id: 'N01',
    ready: false,
    rationale: 'Empty issue: nothing to start from.',
    issue: makeEmptyIssue(),
  },
  {
    id: 'N02',
    ready: false,
    rationale: 'A vague summary and no description; nobody can start this.',
    issue: makeIssue({
      key: 'VAL-26',
      summary: 'Fix bug',
      descriptionText: '',
      storyPoints: null,
      originalEstimateSeconds: null,
      priority: null,
      assignee: null,
      labels: [],
      components: [],
      linkedIssueCount: 0,
    }),
  },
  {
    id: 'N03',
    ready: false,
    rationale: 'Every field filled and no content at all: the administrative mirage.',
    issue: makeIssue({ key: 'VAL-27', descriptionText: '', acceptanceCriteriaText: null }),
  },
  {
    id: 'N04',
    ready: false,
    rationale: 'Criteria explicitly deferred to Friday; done is undefined until then.',
    issue: makeIssue({ key: 'VAL-28', descriptionText: DESC_AC_MENTION, acceptanceCriteriaText: null }),
  },
  {
    id: 'N05',
    ready: false,
    rationale: 'The description is repeated noise; there is no specification to build from.',
    issue: makeIssue({
      key: 'VAL-29',
      descriptionText: DESC_GIBBERISH,
      acceptanceCriteriaText:
        'Requests beyond the configured quota return HTTP 429 with a Retry-After header.',
    }),
  },
  {
    id: 'N06',
    ready: false,
    rationale: 'A bug nobody can reproduce: a full story text but no steps and no expected/actual.',
    issue: makeIssue({ key: 'VAL-30', issueType: 'Bug', descriptionText: LONG_DESCRIPTION }),
  },
  {
    id: 'N07',
    ready: false,
    rationale: 'A TODO stub: no description, no criteria, no repro, markers unresolved.',
    issue: makeIssue({
      key: 'VAL-31',
      issueType: 'Bug',
      summary: 'TODO: investigate checkout failure',
      descriptionText: 'TODO: investigate why checkout fails for saved cards. Steps TBD.',
      storyPoints: null,
      originalEstimateSeconds: null,
      assignee: null,
      labels: [],
      components: [],
      linkedIssueCount: 0,
    }),
  },
  {
    id: 'N08',
    ready: false,
    rationale: 'Thorough problem prose but no criteria: nobody can tell when it is done.',
    issue: makeIssue({ key: 'VAL-32', descriptionText: DESC_NO_AC, acceptanceCriteriaText: null }),
  },
  {
    id: 'N09',
    ready: false,
    rationale: 'The criteria section exists but its body is a placeholder.',
    issue: makeIssue({ key: 'VAL-33', descriptionText: DESC_AC_TBD, acceptanceCriteriaText: null }),
  },
  {
    id: 'N10',
    ready: false,
    rationale: 'Criteria without context: the field says what done looks like, nothing says why or what changes.',
    issue: makeIssue({
      key: 'VAL-34',
      descriptionText: 'See the acceptance criteria field for the full specification of this change.',
      acceptanceCriteriaText:
        'Requests beyond the configured quota return HTTP 429 with a Retry-After header; quota is configurable per API key without a deploy.',
    }),
  },
  {
    id: 'N11',
    ready: false,
    rationale: 'Problem prose only: no criteria, no estimate, no owner.',
    issue: makeIssue({
      key: 'VAL-35',
      descriptionText: DESC_NO_AC,
      acceptanceCriteriaText: null,
      storyPoints: null,
      originalEstimateSeconds: null,
      assignee: null,
    }),
  },
  {
    id: 'N12',
    ready: false,
    rationale: 'The repro section confesses the steps do not exist; the defect cannot be reproduced.',
    issue: makeIssue({ key: 'VAL-36', issueType: 'Bug', descriptionText: DESC_BUG_CONFESSION }),
  },
];
