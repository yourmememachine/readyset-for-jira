import { makeIssue } from '../test/fixtures';
import type { NormalizedIssue } from '../src/lib/types';

/**
 * Study 4 fixtures: complete base issues, generated deterministically
 * from the ten domains below, plus the ten registered mutations from
 * PROTOCOL.md. Mutations are pure: the unmutated base is the repaired
 * state, so repair-restoration is checked against the base itself.
 */

interface Domain {
  summary: string;
  intro: string;
  detail: string;
  criteria: [string, string, string];
}

const DOMAINS: Domain[] = [
  {
    summary: 'Add token-bucket rate limiting to the public API gateway',
    intro:
      'Merchants integrating with the public API currently have no protection against bursty client traffic, and a single noisy integration can degrade latency for everyone on the platform.',
    detail:
      'This work adds token-bucket rate limiting to the gateway so each API key receives a fair, predictable quota and the platform stays responsive under sustained load from many concurrent integrations.',
    criteria: [
      'Requests beyond the configured quota return HTTP 429 with a Retry-After header.',
      'Quota is configurable per API key without a deploy.',
      'Metrics expose rejected-request counts per API key.',
    ],
  },
  {
    summary: 'Persist dashboard layout preferences per user',
    intro:
      'Support agents rearrange their dashboard panels every morning because the layout resets whenever the browser session ends, which wastes the first minutes of every shift.',
    detail:
      'This work stores each user\u2019s panel layout on the server, restores it at sign-in on any device, and falls back to the current default layout for users who have never saved one.',
    criteria: [
      'A saved layout is restored after signing in on a different browser.',
      'Resetting to defaults restores the shipped layout in one action.',
      'Layouts saved before this change keep working without migration errors.',
    ],
  },
  {
    summary: 'Retry failed webhook deliveries with exponential backoff',
    intro:
      'Webhook deliveries that meet a transient receiver error are dropped today, so downstream systems silently miss order and payment events until someone reconciles them by hand.',
    detail:
      'This work retries failed deliveries on an exponential backoff schedule for up to twenty-four hours, records every attempt, and surfaces permanently failing endpoints in the operations view.',
    criteria: [
      'A delivery that fails twice and then succeeds is marked delivered with three attempts recorded.',
      'Attempts stop after twenty-four hours and the endpoint is flagged.',
      'Duplicate delivery of the same event is prevented by the event identifier.',
    ],
  },
  {
    summary: 'Add CSV export to the billing reports page',
    intro:
      'Finance closes the month by copying billing tables into spreadsheets by hand, a slow process that has already produced two reporting errors this quarter.',
    detail:
      'This work adds a CSV export to the billing reports page that streams the currently filtered rows, respects the viewer\u2019s currency and date-range selections, and names the file with the report period.',
    criteria: [
      'The exported file contains exactly the rows visible under the active filters.',
      'Amounts are formatted in the viewer\u2019s selected currency.',
      'Exports over ten thousand rows complete without a browser timeout.',
    ],
  },
  {
    summary: 'Introduce cursor pagination on the audit log endpoint',
    intro:
      'The audit log endpoint returns the full history in one response, and compliance reviews now wait several seconds for the first page while memory usage climbs on the server.',
    detail:
      'This work introduces cursor-based pagination with a stable ordering, keeps the existing filters working unchanged, and documents the cursor contract for the two internal consumers.',
    criteria: [
      'Pages of one hundred entries can be walked to the end with no duplicates or gaps.',
      'Existing filter parameters return the same subsets as before the change.',
      'An expired cursor returns a documented 410 response instead of wrong data.',
    ],
  },
  {
    summary: 'Cache permission lookups in the session service',
    intro:
      'Every authenticated request performs three permission database queries, and profiling shows they account for a fifth of the median request latency on the busiest services.',
    detail:
      'This work caches permission lookups in the session service with a sixty-second lifetime, invalidates entries immediately when an administrator changes a role, and records cache hit rates as metrics.',
    criteria: [
      'Repeated requests within the lifetime perform at most one permission query.',
      'A role change takes effect on the very next request.',
      'Cache hit rate is visible on the service metrics dashboard.',
    ],
  },
  {
    summary: 'Support bulk import of contacts from spreadsheet files',
    intro:
      'New customers arrive with contact lists in spreadsheets and currently retype them one by one, which delays onboarding and introduces spelling errors in email addresses.',
    detail:
      'This work accepts spreadsheet uploads, validates every row before importing anything, reports per-row errors in a downloadable file, and imports valid rows in a single transaction.',
    criteria: [
      'A file with three invalid rows imports nothing and reports exactly those rows.',
      'Duplicate email addresses are flagged rather than imported twice.',
      'A ten-thousand-row file imports within the documented time budget.',
    ],
  },
  {
    summary: 'Add delivery-window selection to the checkout flow',
    intro:
      'Customers can only accept whatever delivery day the carrier assigns, and support receives daily complaints from buyers who were away when parcels arrived.',
    detail:
      'This work offers the available delivery windows at checkout, reserves the chosen window with the carrier when the order is placed, and shows the confirmed window on the order page and in the confirmation email.',
    criteria: [
      'Only windows the carrier reports as available are offered.',
      'The chosen window appears on the order page and in the confirmation email.',
      'If reservation fails, checkout explains the problem and offers the remaining windows.',
    ],
  },
  {
    summary: 'Index the events table for tenant-scoped queries',
    intro:
      'Tenant-scoped queries on the events table scan millions of rows, so the analytics page times out for the largest tenants while smaller tenants see normal response times.',
    detail:
      'This work adds the composite index the query planner needs, ships it as a background migration that does not lock the table, and records before-and-after timings for the five heaviest tenants.',
    criteria: [
      'The analytics query for the largest tenant completes inside the agreed budget.',
      'The migration finishes without blocking writes to the events table.',
      'Query plans show the new index being used for tenant-scoped filters.',
    ],
  },
  {
    summary: 'Send a weekly digest email to workspace administrators',
    intro:
      'Workspace administrators learn about failed imports and expiring integrations only when end users complain, because no summary ever reaches them.',
    detail:
      'This work sends a weekly digest covering import failures, integration health and member changes, honours each administrator\u2019s notification preferences, and includes an unsubscribe link that takes effect immediately.',
    criteria: [
      'The digest lists the week\u2019s import failures with links to the affected imports.',
      'Administrators who opted out receive nothing.',
      'Unsubscribing stops the next digest without affecting other notifications.',
    ],
  },
];

function storyDescription(d: Domain): string {
  return [
    d.intro,
    d.detail,
    '',
    'Acceptance criteria:',
    ...d.criteria.map((c) => `- ${c}`),
  ].join('\n');
}

function bugDescription(d: Domain): string {
  return [
    d.intro,
    '',
    'Steps to reproduce:',
    '1. Open the affected screen with a standard customer account.',
    '2. Perform the primary action described above during normal load.',
    '3. Watch the result over the following minute.',
    `Expected: ${d.criteria[0]} Actual: the behaviour intermittently fails under load and the error is only visible in the server log.`,
    '',
    'Acceptance criteria:',
    ...d.criteria.map((c) => `- ${c}`),
  ].join('\n');
}

export function baseIssue(index: number, type: 'Story' | 'Bug'): NormalizedIssue {
  const d = DOMAINS[index % DOMAINS.length]!;
  return makeIssue({
    key: `S4-${index + 1}`,
    summary: type === 'Bug' ? `${d.summary} — intermittent failure under load` : d.summary,
    descriptionText: type === 'Bug' ? bugDescription(d) : storyDescription(d),
    issueType: type,
  });
}

export type MutationKind =
  | 'no-description'
  | 'no-ac'
  | 'no-repro'
  | 'tbd-scope'
  | 'placeholder-ac-field'
  | 'noise-content'
  | 'filler-on-blocked'
  | 'no-estimate'
  | 'no-assignee'
  | 'no-links';

export interface SeededCase {
  id: string;
  kind: MutationKind;
  base: NormalizedIssue;
  mutated: NormalizedIssue;
  /** The gate the rubric must name, for content-gated categories. */
  expectedGate: 'description' | 'acceptance-criteria' | 'repro-steps' | 'no-placeholders' | null;
  /** True when the mutation may only move Planning, never Actionability. */
  planningOnly: boolean;
}

const NOISE =
  'The system should work correctly and handle the relevant cases in a reasonable way for all users at all times.';
const FILLER =
  'Release note: this sprint also includes routine dependency maintenance, minor copy edits on the settings screens, and the usual housekeeping of dashboards and alerts across the platform.';

function mutate(kind: MutationKind, base: NormalizedIssue): NormalizedIssue {
  switch (kind) {
    case 'no-description':
      return { ...base, descriptionText: '' };
    case 'no-ac':
      return {
        ...base,
        descriptionText: base.descriptionText.split('\n\nAcceptance criteria:')[0]!,
        acceptanceCriteriaText: null,
      };
    case 'no-repro':
      return {
        ...base,
        descriptionText: base.descriptionText
          .split('\n\nSteps to reproduce:')[0]!
          .concat('\n\nAcceptance criteria:', base.descriptionText.split('Acceptance criteria:')[1]!),
      };
    case 'tbd-scope':
      return {
        ...base,
        descriptionText: `${base.descriptionText}\n\nTBD: confirm the final scope with the requester before starting.`,
      };
    case 'placeholder-ac-field':
      return {
        ...base,
        acceptanceCriteriaText:
          'Requests beyond the configured quota return HTTP 429 with a Retry-After header. TBD: confirm the remaining criteria with the requester.',
      };
    case 'noise-content':
      return { ...base, descriptionText: Array(12).fill(NOISE).join(' ') };
    case 'filler-on-blocked':
      return {
        ...base,
        descriptionText: `${base.descriptionText}\n\nTBD: confirm the final scope with the requester before starting.\n\n${FILLER}`,
      };
    case 'no-estimate':
      return { ...base, storyPoints: null, originalEstimateSeconds: null };
    case 'no-assignee':
      return { ...base, assignee: null };
    case 'no-links':
      return { ...base, linkedIssueCount: 0 };
  }
}

const GATE_BY_KIND: Record<MutationKind, SeededCase['expectedGate']> = {
  'no-description': 'description',
  'no-ac': 'acceptance-criteria',
  'no-repro': 'repro-steps',
  'tbd-scope': 'no-placeholders',
  'placeholder-ac-field': 'no-placeholders',
  'noise-content': 'description',
  'filler-on-blocked': 'no-placeholders',
  'no-estimate': null,
  'no-assignee': null,
  'no-links': null,
};

const PLANNING_ONLY: MutationKind[] = ['no-estimate', 'no-assignee', 'no-links'];

function baseTypeFor(kind: MutationKind, i: number): 'Story' | 'Bug' {
  if (kind === 'no-repro') return 'Bug';
  if (kind === 'no-ac') return 'Story';
  return i % 2 === 0 ? 'Story' : 'Bug';
}

export const SEEDED_CASES: SeededCase[] = (Object.keys(GATE_BY_KIND) as MutationKind[]).flatMap(
  (kind) =>
    Array.from({ length: 10 }, (_, i) => {
      const base = baseIssue(i, baseTypeFor(kind, i));
      return {
        id: `${kind}-${i + 1}`,
        kind,
        base,
        mutated: mutate(kind, base),
        expectedGate: GATE_BY_KIND[kind],
        planningOnly: PLANNING_ONLY.includes(kind),
      };
    }),
);
