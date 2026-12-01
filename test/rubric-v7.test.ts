import { describe, expect, it } from 'vitest';
import { containsPlaceholder, scoreIssue } from '../src/lib/rubric';
import { DEFAULT_SETTINGS } from '../src/lib/rubric-config';
import { makeIssue } from './fixtures';

/** A long, specific description with NO criteria or deliverable
 *  section — the section under test is the only one present. */
const BASE_TEXT = [
  'Merchants integrating with the public API currently have no protection',
  'against bursty client traffic, and a single noisy integration can degrade',
  'latency for everyone on the platform. This work adds token-bucket rate',
  'limiting to the gateway so each API key receives a fair, predictable',
  'quota and the platform stays responsive under load. The change ships',
  'behind a configuration flag, applies per API key, and is observable',
  'through the existing metrics pipeline from the first deploy onward.',
].join('\n');

/**
 * Rubric v7 acceptance tests. The grade is decoupled from the
 * numeric score (Ready = content gates pass AND every
 * Actionability check passes; Planning moves the score only),
 * criteria headings are recognised in French, German and Spanish,
 * and tasks/spikes may define done through a Deliverable section.
 * Informed by validation3 (a development set for v7 — see
 * validation3/VALIDATION3.md); study 3's preregistered failure
 * under v6 stands as published.
 */

const FR_CRITERIA = [
  "Critères d'acceptation :",
  "- L'export généré correspond ligne par ligne aux écritures validées.",
  '- Un échec partiel affiche un message clair et journalise la cause.',
].join('\n');

const DE_CRITERIA = [
  'Akzeptanzkriterien:',
  '- Der generierte Export stimmt Zeile für Zeile mit den Buchungen überein.',
  '- Ein Teilfehler zeigt eine klare Meldung und protokolliert die Ursache.',
].join('\n');

const ES_CRITERIA = [
  'Criterios de aceptación:',
  '- La exportación generada coincide línea por línea con los asientos validados.',
  '- Un fallo parcial muestra un mensaje claro y registra la causa.',
].join('\n');

function acPassed(issue: ReturnType<typeof makeIssue>): boolean {
  return (
    scoreIssue(issue, DEFAULT_SETTINGS).checks.find(
      (c) => c.id === 'acceptance-criteria',
    )?.passed === true
  );
}

describe('v7 — multilingual criteria headings', () => {
  it('French heading with substantive content passes the criteria check', () => {
    expect(
      acPassed(makeIssue({ descriptionText: `${BASE_TEXT}\n\n${FR_CRITERIA}` })),
    ).toBe(true);
  });

  it('German heading with substantive content passes', () => {
    expect(
      acPassed(makeIssue({ descriptionText: `${BASE_TEXT}\n\n${DE_CRITERIA}` })),
    ).toBe(true);
  });

  it('Spanish heading with substantive content passes', () => {
    expect(
      acPassed(makeIssue({ descriptionText: `${BASE_TEXT}\n\n${ES_CRITERIA}` })),
    ).toBe(true);
  });

  it('French heading with an empty body still fails', () => {
    expect(
      acPassed(makeIssue({ descriptionText: `${BASE_TEXT}\n\nCritères d'acceptation :` })),
    ).toBe(false);
  });

  it('German heading with placeholder-only content still fails', () => {
    expect(
      acPassed(
        makeIssue({
          descriptionText: `${BASE_TEXT}\n\nAkzeptanzkriterien:\n- TBD`,
        }),
      ),
    ).toBe(false);
  });

  it('a prose sentence beginning with the localized phrase is not a heading', () => {
    expect(
      acPassed(
        makeIssue({
          descriptionText: `${BASE_TEXT}\n\nCritères d'acceptation seront ajoutés par la cheffe de produit vendredi prochain avant la revue.`,
        }),
      ),
    ).toBe(false);
  });
});

describe('v7 — Deliverable equivalence for tasks and spikes', () => {
  const DELIVERABLE = [
    'Deliverable:',
    'A comparison report covering the three candidate notification migration',
    'strategies, with compatibility findings, a recommended approach and the',
    'rollback implications of each option.',
  ].join('\n');

  it('a spike with a substantial Deliverable passes the criteria check', () => {
    expect(
      acPassed(
        makeIssue({
          issueType: 'Spike',
          descriptionText: `${BASE_TEXT}\n\n${DELIVERABLE}`,
        }),
      ),
    ).toBe(true);
  });

  it('a task with a substantial Expected output passes', () => {
    const body = DELIVERABLE.replace('Deliverable:', 'Expected output:');
    expect(
      acPassed(
        makeIssue({ issueType: 'Task', descriptionText: `${BASE_TEXT}\n\n${body}` }),
      ),
    ).toBe(true);
  });

  it('a story with a Deliverable but no criteria still fails', () => {
    expect(
      acPassed(
        makeIssue({
          issueType: 'Story',
          descriptionText: `${BASE_TEXT}\n\n${DELIVERABLE}`,
        }),
      ),
    ).toBe(false);
  });

  it('a generic deliverable ("Investigate notifications") fails', () => {
    expect(
      acPassed(
        makeIssue({
          issueType: 'Spike',
          descriptionText: `${BASE_TEXT}\n\nDeliverable:\nInvestigate notifications.`,
        }),
      ),
    ).toBe(false);
  });

  it('a bug with a Deliverable but no reproduction still fails the repro gate', () => {
    const scored = scoreIssue(
      makeIssue({
        issueType: 'Bug',
        descriptionText: `${BASE_TEXT}\n\n${DELIVERABLE}`,
      }),
      DEFAULT_SETTINGS,
    );
    expect(scored.grade).not.toBe('ready');
    expect(scored.gradeGate).toBe('repro-steps');
  });

  it('a spike whose Deliverable leaves scope TBD still trips the placeholder gate', () => {
    const scored = scoreIssue(
      makeIssue({
        issueType: 'Spike',
        descriptionText: `${BASE_TEXT}\n\nDeliverable:\nA comparison report of the candidate queues; the in-scope services are TBD.`,
      }),
      DEFAULT_SETTINGS,
    );
    expect(scored.grade).not.toBe('ready');
    expect(scored.gradeGate).toBe('no-placeholders');
  });
});

describe('v7 — grade decoupled from planning completeness', () => {
  it('complete content with zero planning fields is Ready below a score of 80', () => {
    const scored = scoreIssue(
      makeIssue({
        storyPoints: null,
        originalEstimateSeconds: null,
        priority: null,
        assignee: null,
        labels: [],
        components: [],
        dueDate: null,
        linkedIssueCount: 0,
      }),
      DEFAULT_SETTINGS,
    );
    expect(scored.checks.every((c) => c.group !== 'actionability' || c.passed)).toBe(true);
    expect(scored.score).toBeLessThan(80);
    expect(scored.grade).toBe('ready');
  });

  it('complete planning with one failing Actionability check is not Ready at any score', () => {
    const scored = scoreIssue(
      makeIssue({ summary: 'Fix it' }),
      DEFAULT_SETTINGS,
    );
    expect(
      scored.checks.find((c) => c.id === 'summary-quality')?.passed,
    ).toBe(false);
    expect(scored.grade).not.toBe('ready');
  });

  it('a bug with full reproduction and no criteria section is Ready', () => {
    const scored = scoreIssue(
      makeIssue({
        issueType: 'Bug',
        descriptionText: [
          'Finance reports that downloaded invoice PDFs occasionally show a',
          'total one cent lower than the same invoice on screen, which breaks',
          'their reconciliation export.',
          '',
          'Steps to reproduce:',
          '1. Create an invoice with three line items priced 10.10, 20.20 and 30.30, tax 20 percent.',
          '2. Open the invoice on screen: the total reads 72.72.',
          '3. Download the PDF: the total reads 72.71.',
          '',
          'Expected: the PDF total equals the on-screen total for every invoice.',
          'Actual: the PDF rounds each line before summing, the screen rounds after summing.',
        ].join('\n'),
      }),
      DEFAULT_SETTINGS,
    );
    expect(
      scored.checks.find((c) => c.id === 'acceptance-criteria')?.passed,
    ).toBe(false);
    expect(scored.grade).toBe('ready');
  });

  it('an in-prose unresolved decision ("still being decided") trips the placeholder gate', () => {
    const scored = scoreIssue(
      makeIssue({
        summary: 'Stack the new-member discount with loyalty pricing',
        descriptionText: [
          'New members get an introductory discount and loyalty members',
          'get tier pricing; today the till applies whichever is larger.',
          'Let both apply together so members see the combined saving.',
          '',
          'Acceptance criteria:',
          '- A basket qualifying for both discounts shows both as separate receipt lines.',
          '- The combined discount never exceeds the basket subtotal.',
          '- Whether stacking is allowed at all is still being decided with finance — this ticket assumes yes.',
        ].join('\n'),
      }),
      DEFAULT_SETTINGS,
    );
    expect(
      scored.checks.find((c) => c.id === 'no-placeholders')?.passed,
    ).toBe(false);
    expect(scored.grade).not.toBe('ready');
  });

  it('other unresolved-decision phrasings trip the gate; a decided scope does not', () => {
    for (const phrase of [
      'The launch date is still undecided.',
      'Regional pricing is a pending decision.',
      'We are awaiting a decision from legal on retention.',
    ]) {
      expect(containsPlaceholder(phrase)).toBe(true);
    }
    expect(
      containsPlaceholder(
        'Finance approved stacking on 12 November; both discounts apply.',
      ),
    ).toBe(false);
  });

  it('a high score with an unresolved placeholder is not Ready', () => {
    const scored = scoreIssue(
      makeIssue({
        descriptionText: `${BASE_TEXT}\n\nAcceptance criteria:\n- The export matches the ledger.\n- TBD: which regions are in scope.`,
      }),
      DEFAULT_SETTINGS,
    );
    expect(scored.grade).not.toBe('ready');
    expect(scored.gradeGate).toBe('no-placeholders');
  });
});
