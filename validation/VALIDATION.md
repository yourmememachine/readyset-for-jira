# Rubric validation study — does the score measure readiness?

## The question

ReadySet's rubric is a weighted checklist. The standing critique of
any such rubric is that it measures proxies: assignee, estimate,
labels, due date and linking are 45 of the 100 points, and none of
them is the work itself. An issue can hold every field and still be
impossible to start; another can be fully actionable with several
fields empty. This study tests the rubric against independent
readiness judgements instead of assuming the weights are the truth.

## Method

- 36 fixtures (`validation/fixtures.ts`): realistic stories, tasks
  and bugs spanning complete, field-complete-but-content-empty,
  content-complete-but-unplanned, placeholder-ridden, unreproducible,
  and non-English cases.
- Each fixture carries a readiness classification and a one-line
  rationale written from the standard an experienced engineer applies
  at sprint planning — "could someone start this tomorrow, and would
  they know when it is done?" — fixed in the fixture file BEFORE the
  rubric scored it. The classifications are a structured self-study
  by the app's author, not external raters; that limit is stated
  here rather than dressed up, and the fixtures and rationales are
  in the repo for anyone to dispute line by line.
- Targets, registered before the first run: agreement >= 85%,
  false-ready <= 5% of judged-not-ready, false-not-ready <= 15% of
  judged-ready. "False ready" is the expensive error: it tells a
  team to pull work that is not ready.
- The study is executable: `test/validation.test.ts` re-runs it on
  every test pass and fails the suite if the targets regress.

## Round 1 — the rubric as shipped (v4 scoring, no gates)

| Metric | Result | Target |
| --- | --- | --- |
| Agreement | 30/36 = 83.3% | >= 85% |
| False ready | 6/12 = 50.0% | <= 5% |
| False not-ready | 0/24 = 0.0% | <= 15% |

Every disagreement was a false ready, and every one had the same
shape: the score reached the ready line (80) on planning completeness
while a content check that defines startability had failed —

- N04 (80): criteria explicitly deferred ("the PM will add them Friday")
- N05 (80): description is repeated noise; the length floor passed on tokens elsewhere
- N06 (91): a bug with a full story text but no reproduction path at all
- N08 (80): thorough problem prose, no acceptance criteria anywhere
- N10 (80): criteria in the field, no description context at all
- N12 (100): a bug whose "Steps to reproduce" section only confesses
  the steps do not exist — and scored a perfect 100

N12 also exposed two straight bugs, independent of the gate question:

1. The repro section extractor did not stop at an acceptance-criteria
   heading, so a confession-only repro section inherited the criteria
   bullets below it as its "evidence".
2. The confession filter worked line by line, so a confession that
   wrapped across two lines leaked its tail ("the reporter before
   triage") — four ordinary words that passed the meaningful-content
   test on their own.

## The fix (rubric v5)

Weights were NOT changed: the study gave no evidence against them —
no judged-ready fixture was scored down, and the false readies were
not near-misses but a category error (a threshold crossed without the
content that defines the category). Three changes instead:

1. **Content gates on the Ready grade.** Ready now requires, on top
   of the score: a substantial description (every type); acceptance
   criteria (non-bugs); documented reproduction (bugs — whose
   expected/actual behaviour is their acceptance bar). A gated issue
   keeps its score and shows as Almost, with the blocking check
   recorded (`gradeGate`) and named in the panel. One derivation
   (`gradeWithGate`) serves fresh scoring, the panel, the dashboard
   and the Rovo actions, so no surface can disagree about Ready.
2. **Section-boundary fix:** the repro extractor stops at a criteria
   heading, like every other section extractor.
3. **Wrapped-confession fix:** the evidence filter treats a
   confession's wrapped continuation lines as part of the confession.

Alongside, the panel breakdown now reports two subtotals —
Actionability (the issue's own content) and Planning completeness
(the fields around it) — so the 45 administrative points are visible
as their own number instead of blending into the score.

## Round 2 — v5, same fixtures, same targets

| Metric | Result | Target |
| --- | --- | --- |
| Agreement | 36/36 = 100% | >= 85% |
| False ready | 0/12 = 0.0% | <= 5% |
| False not-ready | 0/24 = 0.0% | <= 15% |

All 24 judged-ready fixtures still grade Ready (the gates cost no
true ready), and all six round-1 false readies are now Almost with
the correct gate named. Full suite at the time of writing: 345
tests, all passing, including this study as a permanent test.

## Limits, stated plainly

- The judgements are the author's structured self-assessment, fixed
  before scoring and published with rationales — they are not
  independent external raters, and a reader who disputes a fixture's
  classification can re-run the study with it flipped (the two
  borderline calls, R03 and R20 — content-complete issues missing
  estimates — are the ones reasonable engineers most often argue).
- 36 fixtures cannot cover every issue shape; the study is a floor,
  not a proof. It stays in the test suite so future rubric changes
  must keep passing it.
