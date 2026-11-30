import { BLIND_FIXTURES } from './fixtures-blind';

/** Renders the blind set as plain issue cards for external raters. */
export function renderCards(): string {
  const blocks: string[] = [];
  for (const { id, issue } of BLIND_FIXTURES) {
    const est =
      issue.storyPoints != null
        ? `${issue.storyPoints} story points`
        : issue.originalEstimateSeconds != null
          ? `${Math.round(issue.originalEstimateSeconds / 3600)}h estimate`
          : 'not set';
    blocks.push(
      [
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
      ].join('\n'),
    );
  }
  return blocks.join('\n\n---\n\n');
}
