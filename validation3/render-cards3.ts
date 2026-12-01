import { BLIND_FIXTURES_3, type BlindFixture3 } from './fixtures3';

/** Renders the study-3 blind set as plain issue cards for external
 *  raters — same card format as study 2. The order can be shuffled
 *  deterministically per rater (PROTOCOL.md: recorded seeds). */

export function renderCard({ id, issue }: BlindFixture3): string {
  const est =
    issue.storyPoints != null
      ? `${issue.storyPoints} story points`
      : issue.originalEstimateSeconds != null
        ? `${Math.round(issue.originalEstimateSeconds / 3600)}h estimate`
        : 'not set';
  return [
    `### ${id} — ${issue.issueType}`,
    `Summary: ${issue.summary || '(empty)'}`,
    `Description:`,
    issue.descriptionText || '(empty)',
    `Estimate: ${est}`,
    `Priority: ${issue.priority ?? 'not set'}`,
    `Assignee: ${issue.assignee ?? 'not set'}`,
    `Labels/components: ${[...issue.labels, ...issue.components].join(', ') || 'none'}`,
    `Linked work: ${issue.linkedIssueCount > 0 || issue.parentKey || issue.epicKey ? 'yes' : 'none'}`,
    `Due date: ${issue.dueDate ?? 'not set'}`,
  ].join('\n');
}

/** mulberry32 — small deterministic PRNG for the recorded shuffles. */
export function shuffled<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export function renderCards3(fixtures: BlindFixture3[]): string {
  return fixtures.map(renderCard).join('\n\n---\n\n');
}
