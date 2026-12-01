import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS } from '../src/lib/rubric-config';
import { gradeForScore, nextFixFor, projectedScoreIfFixed, scoreIssue } from '../src/lib/rubric';
import type { CheckId, ProjectSettings } from '../src/lib/types';
import { LONG_DESCRIPTION, makeEmptyIssue, makeIssue } from './fixtures';

function check(score: ReturnType<typeof scoreIssue>, id: CheckId) {
  const found = score.checks.find((candidate) => candidate.id === id);
  if (!found) throw new Error(`check ${id} missing from result`);
  return found;
}

function settings(overrides: Partial<ProjectSettings> = {}): ProjectSettings {
  return {
    ...DEFAULT_SETTINGS,
    ...overrides,
    checksEnabled: { ...DEFAULT_SETTINGS.checksEnabled, ...(overrides.checksEnabled ?? {}) },
  };
}

describe('scoreIssue — headline cases', () => {
  it('scores a fully specified issue at exactly 100, grade ready, all checks passing', () => {
    const result = scoreIssue(makeIssue());
    expect(result.score).toBe(100);
    expect(result.grade).toBe('ready');
    expect(result.checks).toHaveLength(10);
    expect(result.checks.every((candidate) => candidate.passed)).toBe(true);
  });

  it('scores an empty issue at 15 (only the two vacuous checks pass)', () => {
    const result = scoreIssue(makeEmptyIssue());
    expect(result.score).toBe(15);
    expect(result.grade).toBe('not-ready');
    expect(check(result, 'description').passed).toBe(false);
    expect(check(result, 'acceptance-criteria').passed).toBe(false);
    expect(check(result, 'estimate').passed).toBe(false);
    expect(check(result, 'priority').passed).toBe(false);
    expect(check(result, 'assignee').passed).toBe(false);
    expect(check(result, 'labels-or-components').passed).toBe(false);
    expect(check(result, 'linked-work').passed).toBe(false);
    expect(check(result, 'summary-quality').passed).toBe(false);
    // Nothing written yet -> nothing can contain a placeholder, and a due
    // date is not required without a high priority. Both pass vacuously.
    expect(check(result, 'no-placeholders').passed).toBe(true);
    expect(check(result, 'due-date').passed).toBe(true);
  });

  it('is deterministic: the same issue scores identically twice', () => {
    const issue = makeIssue({ storyPoints: null, labels: [] });
    expect(scoreIssue(issue)).toEqual(scoreIssue(issue));
  });
});

describe('description check', () => {
  // Acceptance criteria are supplied via the dedicated field in these
  // tests so the description check is measured in isolation.
  const AC_FIELD =
    'Given a valid API key, when the quota is exceeded, then the gateway returns 429.';

  it('passes at exactly 280 characters and fails at 279', () => {
    // Varied vocabulary (the round-2 token floor is measured
    // separately below): 32 distinct words cycled to length.
    const words =
      'alpha bravo charlie delta echo foxtrot golf hotel india juliet kilo lima mango november oscar papa quebec romeo sierra tango uniform victor whisky xray yankee zulu apple banana cherry dragon eagle falcon'.split(
        ' ',
      );
    const varied = (length: number): string => {
      let out = '';
      for (let i = 0; out.length < length; i += 1) {
        out = out ? `${out} ${words[i % words.length]}` : (words[i % words.length] as string);
      }
      const sliced = out.slice(0, length);
      return sliced.endsWith(' ') ? `${sliced.slice(0, -1)}x` : sliced;
    };
    const at = scoreIssue(
      makeIssue({ descriptionText: varied(280), acceptanceCriteriaText: AC_FIELD }),
    );
    expect(check(at, 'description').passed).toBe(true);
    const below = scoreIssue(
      makeIssue({ descriptionText: varied(279), acceptanceCriteriaText: AC_FIELD }),
    );
    expect(check(below, 'description').passed).toBe(false);
    expect(below.score).toBe(80);
  });

  it('round 2 (E #8): 280 characters of one repeated token fail the distinct-token floor', () => {
    const padded = scoreIssue(
      makeIssue({ descriptionText: 'x'.repeat(280), acceptanceCriteriaText: AC_FIELD }),
    );
    const description = check(padded, 'description');
    expect(description.passed).toBe(false);
    expect(description.detail).toMatch(/distinct words/);
  });

  it('ignores surrounding whitespace when measuring length', () => {
    const result = scoreIssue(
      makeIssue({ descriptionText: `   ${'x'.repeat(279)}   ` }),
    );
    expect(check(result, 'description').passed).toBe(false);
  });
});

describe('acceptance criteria check', () => {
  it('passes via a section in the description', () => {
    const result = scoreIssue(makeIssue());
    expect(check(result, 'acceptance-criteria').passed).toBe(true);
  });

  it('passes via a dedicated field even without a description section', () => {
    const result = scoreIssue(
      makeIssue({
        descriptionText: 'y'.repeat(300),
        acceptanceCriteriaText: 'Given a valid API key, when the quota is exceeded, then the gateway returns 429.',
      }),
    );
    expect(check(result, 'acceptance-criteria').passed).toBe(true);
  });

  it('fails when the field holds only a token amount of text', () => {
    const result = scoreIssue(
      makeIssue({ descriptionText: 'y'.repeat(300), acceptanceCriteriaText: 'ok' }),
    );
    expect(check(result, 'acceptance-criteria').passed).toBe(false);
  });
});

describe('estimate check', () => {
  it('fails when no estimate is set (score 90)', () => {
    const result = scoreIssue(makeIssue({ storyPoints: null, originalEstimateSeconds: null }));
    expect(check(result, 'estimate').passed).toBe(false);
    expect(result.score).toBe(90);
  });

  it('passes on a time estimate alone', () => {
    const result = scoreIssue(makeIssue({ storyPoints: null, originalEstimateSeconds: 7200 }));
    expect(check(result, 'estimate').passed).toBe(true);
  });

  it('treats zero story points as unset', () => {
    const result = scoreIssue(makeIssue({ storyPoints: 0 }));
    expect(check(result, 'estimate').passed).toBe(false);
  });
});

describe('linked work check', () => {
  it('fails with no links, parent, or epic (score 90)', () => {
    const result = scoreIssue(makeIssue({ linkedIssueCount: 0 }));
    expect(check(result, 'linked-work').passed).toBe(false);
    expect(result.score).toBe(90);
  });

  it('passes on a parent alone', () => {
    const result = scoreIssue(makeIssue({ linkedIssueCount: 0, parentKey: 'RS-10' }));
    expect(check(result, 'linked-work').passed).toBe(true);
  });

  it('passes on an epic alone', () => {
    const result = scoreIssue(makeIssue({ linkedIssueCount: 0, epicKey: 'RS-20' }));
    expect(check(result, 'linked-work').passed).toBe(true);
  });
});

describe('placeholder check', () => {
  it('fails on TBD in the description', () => {
    const result = scoreIssue(
      makeIssue({ descriptionText: `${LONG_DESCRIPTION}\n\nOwner: TBD` }),
    );
    const placeholderCheck = check(result, 'no-placeholders');
    expect(placeholderCheck.passed).toBe(false);
    expect(placeholderCheck.detail).toContain('TBD');
    expect(result.score).toBe(90);
  });

  it('fails on a TODO marker in the summary', () => {
    const result = scoreIssue(
      makeIssue({ summary: 'TODO: wire up the gateway rate limiter properly' }),
    );
    expect(check(result, 'no-placeholders').passed).toBe(false);
  });

  it('fails on the phrase "to be decided"', () => {
    const result = scoreIssue(
      makeIssue({ descriptionText: `${LONG_DESCRIPTION}\n\nRollout date to be decided.` }),
    );
    expect(check(result, 'no-placeholders').passed).toBe(false);
  });

  it('does not false-positive on words that merely contain a marker', () => {
    const result = scoreIssue(
      makeIssue({ summary: 'Integrate Todoist sync for gateway quota alerts' }),
    );
    expect(check(result, 'no-placeholders').passed).toBe(true);
  });

  it('does not flag standard kanban vocabulary ("WIP limit")', () => {
    const result = scoreIssue(
      makeIssue({
        descriptionText: `${LONG_DESCRIPTION}\n\nThis also lowers the WIP limit on the review column from six to four.`,
      }),
    );
    expect(check(result, 'no-placeholders').passed).toBe(true);
  });
});

describe('summary quality check', () => {
  it('fails on a short vague summary', () => {
    const result = scoreIssue(makeIssue({ summary: 'Fix bug' }));
    expect(check(result, 'summary-quality').passed).toBe(false);
  });

  it('fails on a long summary built only from vague words', () => {
    const result = scoreIssue(makeIssue({ summary: 'Update the thing for stuff' }));
    expect(check(result, 'summary-quality').passed).toBe(false);
  });

  it('passes on a specific summary', () => {
    const result = scoreIssue(
      makeIssue({ summary: 'Improve login page performance for Safari users' }),
    );
    expect(check(result, 'summary-quality').passed).toBe(true);
  });
});

describe('due date check', () => {
  it('fails for Highest priority without a due date (score 95)', () => {
    const result = scoreIssue(makeIssue({ priority: 'Highest', dueDate: null }));
    expect(check(result, 'due-date').passed).toBe(false);
    expect(result.score).toBe(95);
  });

  it('passes for High priority with a due date', () => {
    const result = scoreIssue(makeIssue({ priority: 'High', dueDate: '2026-12-01' }));
    expect(check(result, 'due-date').passed).toBe(true);
    expect(result.score).toBe(100);
  });

  it('is not applicable at Medium priority', () => {
    const result = scoreIssue(makeIssue({ priority: 'Medium', dueDate: null }));
    expect(check(result, 'due-date').passed).toBe(true);
  });
});

describe('labels/components and ownership checks', () => {
  it('passes labels-or-components on components alone', () => {
    const result = scoreIssue(makeIssue({ labels: [], components: ['Gateway'] }));
    expect(check(result, 'labels-or-components').passed).toBe(true);
  });

  it('fails priority when unset, while due-date stays not-applicable', () => {
    const result = scoreIssue(makeIssue({ priority: null }));
    expect(check(result, 'priority').passed).toBe(false);
    expect(check(result, 'due-date').passed).toBe(true);
    expect(result.score).toBe(95);
  });
});

describe('cross-review round 3 — rubric regressions', () => {
  it('A5: a bare "acceptance criteria" mention mid-sentence is not a section', () => {
    const result = scoreIssue(
      makeIssue({
        descriptionText:
          'We discussed the acceptance criteria with the team last week and everyone agrees they matter a lot for this rollout.',
      }),
    );
    expect(check(result, 'acceptance-criteria').passed).toBe(false);
  });

  it('A5: an "Acceptance criteria: TBD" heading with no real body fails', () => {
    const result = scoreIssue(makeIssue({ descriptionText: 'Acceptance criteria: TBD' }));
    expect(check(result, 'acceptance-criteria').passed).toBe(false);
  });

  it('A5: a real acceptance criteria section still passes', () => {
    const result = scoreIssue(
      makeIssue({
        descriptionText:
          'Some context first.\n\nAcceptance criteria:\n- Returns 429 when the limit is exceeded.\n- Retry-After header is set.',
      }),
    );
    expect(check(result, 'acceptance-criteria').passed).toBe(true);
  });

  it('A12: placeholder text in the dedicated AC field fails no-placeholders', () => {
    const result = scoreIssue(
      makeIssue({ acceptanceCriteriaText: 'TBD — write these later' }),
    );
    const placeholderCheck = check(result, 'no-placeholders');
    expect(placeholderCheck.passed).toBe(false);
    expect(placeholderCheck.detail).toContain('Acceptance criteria field');
  });

  it('A13: "todo" as product vocabulary does not trip the placeholder check', () => {
    const result = scoreIssue(
      makeIssue({ summary: 'Add todo list sharing to the mobile app' }),
    );
    expect(check(result, 'no-placeholders').passed).toBe(true);
  });

  it('A14: "Owner: TBC" fails the placeholder check', () => {
    const result = scoreIssue(makeIssue({ descriptionText: 'Owner: TBC' }));
    expect(check(result, 'no-placeholders').passed).toBe(false);
  });

  it('A14: hyphenated "to-do" is detected as a marker', () => {
    const result = scoreIssue(
      makeIssue({ descriptionText: 'Still to-do: write the migration' }),
    );
    expect(check(result, 'no-placeholders').passed).toBe(false);
  });

  it('A15: repeating one specific token does not fake summary specificity', () => {
    const result = scoreIssue(makeIssue({ summary: 'Cache cache cache cache' }));
    expect(check(result, 'summary-quality').passed).toBe(false);
  });
});

describe('settings: toggles and thresholds', () => {
  it('renormalizes to 100 when the only failing check is disabled', () => {
    const issue = makeIssue({ storyPoints: null, originalEstimateSeconds: null });
    const result = scoreIssue(issue, settings({ checksEnabled: { ...DEFAULT_SETTINGS.checksEnabled, estimate: false, 'due-date': true, 'repro-steps': true } }));
    expect(result.score).toBe(100);
    expect(result.checks.find((candidate) => candidate.id === 'estimate')).toBeUndefined();
    expect(result.checks).toHaveLength(9);
  });

  it('renormalizes the due-date check the same way', () => {
    const issue = makeIssue({ priority: 'Highest', dueDate: null });
    const result = scoreIssue(issue, settings({ checksEnabled: { ...DEFAULT_SETTINGS.checksEnabled, estimate: true, 'due-date': false, 'repro-steps': true } }));
    expect(result.score).toBe(100);
  });

  it('applies custom grade thresholds', () => {
    // Rubric v7: thresholds no longer gate Ready — the grade is
    // content-derived. A complete issue missing only an estimate
    // (planning) is Ready even under a strict readyThreshold.
    const issue = makeIssue({ storyPoints: null, originalEstimateSeconds: null }); // scores 90
    expect(scoreIssue(issue, settings({ readyThreshold: 95 })).grade).toBe('ready');
    // Thresholds still split Almost from Not ready for issues whose
    // content blocks Ready: the same blocked issue is Almost at the
    // default almostThreshold and Not ready under a stricter one.
    const blocked = makeIssue({
      descriptionText: [
        'Merchants integrating with the public API currently have no protection',
        'against bursty client traffic, and a single noisy integration can degrade',
        'latency for everyone on the platform. This work adds token-bucket rate',
        'limiting to the gateway so each API key receives a fair, predictable',
        'quota and the platform stays responsive under load.',
      ].join('\n'),
    });
    expect(scoreIssue(blocked, settings({})).grade).toBe('almost');
    expect(
      scoreIssue(blocked, settings({ readyThreshold: 95, almostThreshold: 92 })).grade,
    ).toBe('not-ready');
  });

  it('gradeForScore respects boundary values', () => {
    expect(gradeForScore(80, DEFAULT_SETTINGS)).toBe('ready');
    expect(gradeForScore(79, DEFAULT_SETTINGS)).toBe('almost');
    expect(gradeForScore(60, DEFAULT_SETTINGS)).toBe('almost');
    expect(gradeForScore(59, DEFAULT_SETTINGS)).toBe('not-ready');
  });
});

describe('bug pack: repro-steps (upgrade pack, rubric v3)', () => {
  const REPRO_SECTION = [
    '',
    'Steps to reproduce:',
    '1. Send 200 requests per second with a single API key.',
    '2. Observe the gateway latency for other tenants.',
    'Expected: other tenants stay fast. Actual: latency degrades for everyone.',
  ].join('\n');

  it('stories are never scored on repro steps: the check is absent, score stays 100', () => {
    const result = scoreIssue(makeIssue());
    expect(result.checks.find((check) => check.id === 'repro-steps')).toBeUndefined();
    expect(result.score).toBe(100);
  });

  it('a bug without reproduction steps fails the check and renormalizes to 91', () => {
    const result = scoreIssue(makeIssue({ issueType: 'Bug' }));
    const repro = result.checks.find((check) => check.id === 'repro-steps');
    expect(repro?.passed).toBe(false);
    // 100 of 110 possible points: the bug pack adds its weight only for bugs.
    expect(result.score).toBe(91);
  });

  it('a bug with a steps-to-reproduce section passes and scores 100', () => {
    const result = scoreIssue(
      makeIssue({ issueType: 'Bug', descriptionText: LONG_DESCRIPTION + REPRO_SECTION }),
    );
    expect(result.checks.find((check) => check.id === 'repro-steps')?.passed).toBe(true);
    expect(result.score).toBe(100);
  });

  it('a bug with an expected/actual pairing (no heading) also passes', () => {
    const result = scoreIssue(
      makeIssue({
        issueType: 'bug',
        descriptionText:
          LONG_DESCRIPTION + '\n\nExpected: quota errors are per key.\nActual: one key throttles all tenants.',
      }),
    );
    expect(result.checks.find((check) => check.id === 'repro-steps')?.passed).toBe(true);
  });

  it('defects and incidents are bug-pack types; tasks are not', () => {
    for (const issueType of ['Defect', 'Incident']) {
      const result = scoreIssue(makeIssue({ issueType }));
      expect(result.checks.some((check) => check.id === 'repro-steps')).toBe(true);
    }
    const task = scoreIssue(makeIssue({ issueType: 'Task' }));
    expect(task.checks.some((check) => check.id === 'repro-steps')).toBe(false);
  });

  it('the project toggle removes the check for bugs too', () => {
    const result = scoreIssue(
      makeIssue({ issueType: 'Bug' }),
      settings({ checksEnabled: { ...DEFAULT_SETTINGS.checksEnabled, estimate: true, 'due-date': true, 'repro-steps': false } }),
    );
    expect(result.checks.some((check) => check.id === 'repro-steps')).toBe(false);
    expect(result.score).toBe(100);
  });

  it('an empty steps heading does not pass: the section needs a real body', () => {
    const result = scoreIssue(
      makeIssue({ issueType: 'Bug', descriptionText: LONG_DESCRIPTION + '\n\nSteps to reproduce:\n' }),
    );
    expect(result.checks.find((check) => check.id === 'repro-steps')?.passed).toBe(false);
  });
});

describe('nextFixFor (upgrade pack, review #6)', () => {
  it('returns the highest-weight failing check; ties break by rubric order', () => {
    const messy = scoreIssue(makeEmptyIssue());
    const fix = nextFixFor(messy.checks);
    // Description (20) and acceptance criteria (20) both fail; description is first.
    expect(fix?.id).toBe('description');
    expect(fix?.weight).toBe(20);
  });

  it('returns the only failing check when there is exactly one', () => {
    const result = scoreIssue(makeIssue({ storyPoints: null, originalEstimateSeconds: null }));
    expect(nextFixFor(result.checks)?.id).toBe('estimate');
  });

  it('returns null when nothing is failing', () => {
    expect(nextFixFor(scoreIssue(makeIssue()).checks)).toBeNull();
  });
});

describe('repro-steps strictness (upgrade cross-review A3/A4)', () => {
  it('a prose sentence beginning with the phrase is not a steps section', () => {
    const result = scoreIssue(
      makeIssue({
        issueType: 'Bug',
        descriptionText:
          LONG_DESCRIPTION +
          '\n\nSteps to reproduce the issue are unknown; the reporter has been asked for details.',
      }),
    );
    expect(result.checks.find((check) => check.id === 'repro-steps')?.passed).toBe(false);
  });

  it('the words expected/actual scattered in prose do not pass the pairing branch', () => {
    const result = scoreIssue(
      makeIssue({
        issueType: 'Bug',
        descriptionText:
          LONG_DESCRIPTION +
          '\n\nThe gateway returns the expected quota headers, but the actual limiting never engages under load.',
      }),
    );
    expect(result.checks.find((check) => check.id === 'repro-steps')?.passed).toBe(false);
  });

  it('a markdown steps heading passes', () => {
    const result = scoreIssue(
      makeIssue({
        issueType: 'Bug',
        descriptionText:
          LONG_DESCRIPTION + '\n\n## Steps to reproduce\n1. Send 200 rps with one key.\n2. Watch tenant latency climb.',
      }),
    );
    expect(result.checks.find((check) => check.id === 'repro-steps')?.passed).toBe(true);
  });
});

describe('projectedScoreIfFixed (upgrade cross-review A2)', () => {
  it('reports the real renormalized gain on a bug denominator (110)', () => {
    const result = scoreIssue(makeIssue({ issueType: 'Bug' }));
    expect(result.score).toBe(91);
    expect(projectedScoreIfFixed(result.checks, 'repro-steps')).toBe(100);
  });

  it('matches scoreIssue math on the standard denominator', () => {
    const result = scoreIssue(makeEmptyIssue());
    expect(result.score).toBe(15);
    expect(projectedScoreIfFixed(result.checks, 'description')).toBe(35);
  });
});

describe('custom weights (Wave 2)', () => {
  it('scores renormalize over admin-set weights', () => {
    const settings: ProjectSettings = {
      ...DEFAULT_SETTINGS,
      weights: { ...DEFAULT_SETTINGS.weights, description: 60, 'acceptance-criteria': 60 },
    };
    // Full issue still scores 100 regardless of weights.
    expect(scoreIssue(makeIssue(), settings).score).toBe(100);
    // Empty issue: passing checks are no-placeholders (10) + due-date
    // (5) of a 190 total -> 8.
    expect(scoreIssue(makeEmptyIssue(), settings).score).toBe(8);
  });

  it('a zero-weighted failing check costs nothing', () => {
    const settings: ProjectSettings = {
      ...DEFAULT_SETTINGS,
      weights: { ...DEFAULT_SETTINGS.weights, estimate: 0 },
    };
    const result = scoreIssue(makeIssue({ storyPoints: null }), settings);
    expect(result.checks.find((check) => check.id === 'estimate')?.weight).toBe(0);
    expect(result.score).toBe(100);
  });

  it('any check can be disabled, not just the original three', () => {
    const settings: ProjectSettings = {
      ...DEFAULT_SETTINGS,
      checksEnabled: { ...DEFAULT_SETTINGS.checksEnabled, description: false },
    };
    const result = scoreIssue(makeEmptyIssue(), settings);
    expect(result.checks.some((check) => check.id === 'description')).toBe(false);
    // Remaining passing: no-placeholders 10 + due-date 5 of 80 -> 19.
    expect(result.score).toBe(19);
  });

  it('nextFixFor follows the admin weights, not the defaults', () => {
    const settings: ProjectSettings = {
      ...DEFAULT_SETTINGS,
      weights: { ...DEFAULT_SETTINGS.weights, 'linked-work': 50 },
    };
    const result = scoreIssue(makeEmptyIssue(), settings);
    expect(nextFixFor(result.checks)?.id).toBe('linked-work');
  });
});

describe('rubric fixes (2026-11-18)', () => {
  it('B14: non-English criteria text counts as meaningful content instead of stripping to nothing', () => {
    // The dedicated field filled with real Japanese criteria: before
    // the fix, hasMeaningfulContent stripped everything but a-z0-9
    // and the text measured ~0, failing the check by construction.
    const viaField = makeIssue({
      acceptanceCriteriaText: 'ログインできること。エラーが表示されること。',
    });
    expect(check(scoreIssue(viaField), 'acceptance-criteria').passed).toBe(true);
    // Same for a criteria section written in Japanese under the
    // (English) section heading.
    const viaSection = makeIssue({
      acceptanceCriteriaText: null,
      descriptionText: [
        'The gateway currently lets any single integration consume the full request budget for the whole platform, and support traces the worst latency spikes to that pattern.',
        '',
        '## Acceptance criteria',
        '- ログインできること',
        '- エラーが表示されること',
      ].join('\n'),
    });
    expect(check(scoreIssue(viaSection), 'acceptance-criteria').passed).toBe(true);
  });

  it('B15: "Todo list" is ordinary prose, not a placeholder; TBD still fails', () => {
    const ok = scoreIssue(
      makeIssue({ descriptionText: `${LONG_DESCRIPTION}\n\nRollout order lives in the team Todo list.` }),
    );
    expect(check(ok, 'no-placeholders').passed).toBe(true);
    const bad = scoreIssue(
      makeIssue({ descriptionText: `${LONG_DESCRIPTION}\n\nOwner: TBD` }),
    );
    expect(check(bad, 'no-placeholders').passed).toBe(false);
  });

  it('B16: a prose sentence naming acceptance criteria is not a criteria section', () => {
    const issue = makeIssue({
      acceptanceCriteriaText: null,
      descriptionText: [
        'The gateway currently lets any single integration consume the full request budget for the whole platform.',
        'Support tickets trace the worst latency spikes to exactly that pattern during partner launches.',
        'Acceptance criteria are tracked in the linked design epic and reviewed weekly by the team.',
        'The change must stay backwards compatible for existing API keys and roll out behind a flag.',
      ].join('\n\n'),
    });
    expect(check(scoreIssue(issue), 'acceptance-criteria').passed).toBe(false);
  });
});
