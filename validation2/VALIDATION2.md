# Blind validation study (study 2) — rubric v5 → v6

A second validation of the ReadySet rubric, designed to answer the
obvious criticism of the first study (validation/VALIDATION.md): its
classifications were made by the rubric's author. Here the
classifications come from raters who had never seen the rubric.

## Design

- **Fixtures.** 24 new issues (B01–B24, `fixtures-blind.ts`),
  spanning clear-ready, clear-not-ready, and adversarial middles:
  field-complete but content-thin, content-rich but unplanned, bugs
  with and without reproduction steps, an explicit TBD about scope,
  a research spike, a strategy goal wearing a ticket's clothes.
- **Pre-registration.** The payload file and the card renderer were
  committed to git (commit 2a54b30) *before* any rater saw the set
  and before any scoring run. Neither the set nor the rubric could
  be tuned to the labels afterwards.
- **Raters.** Two independent external reviewers, each in a fresh
  conversation, shown only the rendered issue cards
  (`BLIND-CARDS.md`) and the standard question: *"could a developer
  start this tomorrow, and would they know when it is done?"* —
  READY or NOT READY per issue, with a one-line reason. They never
  saw the rubric, its weights, its gates, or any score. Their
  verbatim labels are preserved in `labels-claude.md` and
  `labels-chatgpt.md`. Stated plainly: the raters are experienced
  AI reviewers, not human engineers; the study measures agreement
  with independent judgement under a stated standard, and its
  limits are those of its raters.
- **Consensus.** The raters agreed on 18 of 24 issues (75%). The
  six disagreements were adjudicated by one principle, stated here
  so it can be disagreed with: the standard asks whether someone
  could *start* the work and know when it is *done* — content
  questions. Estimation, priority and assignment are planning
  completeness, not startability; for bugs, reproduction steps
  plus expected/actual behaviour are the definition of done.
  Adjudicated READY: B08, B12, B13, B16, B17 (planning-only or
  repro-defined cases) — and B19 stayed READY (merge rules are
  specified; the dissenting rater's extra demands went beyond the
  ticket as written). Consensus: 14 ready, 10 not ready.

## Round 1 — rubric v5 against the blind labels

| Measure | vs Claude | vs ChatGPT | vs consensus |
|---|---|---|---|
| Agreement | 87.5% (21/24) | 79.2% (19/24) | 83.3% (20/24) |
| False-ready | 3 | 2 | 1 |
| False-not-ready | 0 | 3 | 3 |

The one consensus false-ready mattered more than the rate: **B07**,
a notification-migration story with every field set, a substantial
description and acceptance criteria — and an explicit *"TBD: which
notifications are in scope"* in its text. Both raters rejected it
on exactly that ground. Rubric v5 scored it 90 and graded it Ready:
the unresolved placeholder cost 10 points but did not gate. An
open question about what the work *is* is not a 10-point deduction;
it is the definition of not-ready. The study had found a real
defect in the gate design.

## The fix — rubric v6

`readyGateBlocker` now also blocks Ready when the no-placeholders
check is enabled and failed, alongside the existing description /
acceptance-criteria / reproduction gates. A regression test
(`test/placeholder-gate.test.ts`) pins both directions: the
B07-shaped story holds at Almost with the gate named, and grades
Ready once the placeholder is resolved. The original 36-fixture
study still passes unchanged (36/36) — its one prose-"todo"
fixture (R17, a todo-list product) is unaffected because the gate
reads the check result, not raw text.

## Round 2 — rubric v6 against the same blind labels

| Measure | vs Claude | vs ChatGPT | vs consensus |
|---|---|---|---|
| Agreement | 91.7% (22/24) | 83.3% (20/24) | 87.5% (21/24) |
| False-ready | 2 | 1 | 0 |
| False-not-ready | 0 | 3 | 3 |

- **Zero false-ready against the consensus.** Every issue the
  rubric calls Ready, the blind consensus also calls Ready.
- The two remaining "false-ready" against one rater are B12 and
  B17, rejected by that rater solely for a missing assignee —
  adjudicated planning completeness, not startability.
- The three false-not-ready are the rubric being stricter than
  the consensus, in the safe direction for a readiness tool:
  B08 (content complete, every planning field empty — 60, Almost),
  B13 (a research spike whose deliverable is a recommendation;
  the acceptance-criteria gate holds it at 80, Almost), B16 (a
  precisely reproduced bug at 77, just under the Ready line).

## Limits

24 issues is a small set; the raters are AI reviewers, not a
panel of engineers; the consensus adjudication is the author's,
under a stated principle. The study is best read the same way as
the first: a regression guard with published disagreements, not
population proof. Its disagreements are kept, not edited away —
and its first round changed the product, which is what a
validation study is for.
