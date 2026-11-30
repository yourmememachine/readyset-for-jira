import { it } from 'vitest';
import { scoreIssue } from '../src/lib/rubric';
import { BLIND_FIXTURES } from './fixtures-blind';

/**
 * Study 2 scoring run (report-only; asserts nothing). The labels were
 * produced blind by two external raters who never saw the rubric or
 * any scores (labels-claude.md, labels-chatgpt.md). The consensus
 * column adjudicates the six disagreements by one stated principle:
 * the standard asks whether someone could START the work tomorrow
 * and know when it is DONE — content questions. Estimation, priority
 * and assignment are planning completeness, not startability; for
 * bugs, reproduction steps plus expected/actual behaviour are the
 * definition of done.
 */
const CLAUDE_READY = new Set(['B01', 'B03', 'B06', 'B10', 'B14', 'B19', 'B20', 'B22', 'B24']);
const CHATGPT_READY = new Set([
  'B01', 'B03', 'B06', 'B08', 'B10', 'B12', 'B13', 'B14', 'B16', 'B17', 'B20', 'B22', 'B24',
]);
const CONSENSUS_READY = new Set([
  'B01', 'B03', 'B06', 'B08', 'B10', 'B12', 'B13', 'B14', 'B16', 'B17', 'B19', 'B20', 'B22', 'B24',
]);

function matrix(name: string, labels: Set<string>, rubric: Map<string, boolean>) {
  let tp = 0, tn = 0, fr = 0, fnr = 0;
  for (const { id } of BLIND_FIXTURES) {
    const judged = labels.has(id);
    const r = rubric.get(id)!;
    if (r && judged) tp += 1;
    else if (!r && !judged) tn += 1;
    else if (r && !judged) fr += 1;
    else fnr += 1;
  }
  const n = BLIND_FIXTURES.length;
  console.log(
    `${name}: agreement ${(tp + tn)}/${n} = ${(((tp + tn) / n) * 100).toFixed(1)}% | false-ready ${fr} | false-not-ready ${fnr}`,
  );
}

it('scores the blind set and prints the study table', () => {
  const rubric = new Map<string, boolean>();
  const rows: string[] = [];
  for (const { id, issue } of BLIND_FIXTURES) {
    const scored = scoreIssue(issue);
    const ready = scored.grade === 'ready';
    rubric.set(id, ready);
    rows.push(
      `${id} rubric=${scored.grade} score=${scored.score} | claude=${CLAUDE_READY.has(id) ? 'READY' : 'NOT'} chatgpt=${CHATGPT_READY.has(id) ? 'READY' : 'NOT'} consensus=${CONSENSUS_READY.has(id) ? 'READY' : 'NOT'}`,
    );
  }
  console.log(['--- blind study table ---', ...rows].join('\n'));
  matrix('vs Claude    ', CLAUDE_READY, rubric);
  matrix('vs ChatGPT   ', CHATGPT_READY, rubric);
  matrix('vs consensus ', CONSENSUS_READY, rubric);
  const agree = BLIND_FIXTURES.filter(
    ({ id }) => CLAUDE_READY.has(id) === CHATGPT_READY.has(id),
  ).length;
  console.log(`inter-rater agreement: ${agree}/${BLIND_FIXTURES.length}`);
});
