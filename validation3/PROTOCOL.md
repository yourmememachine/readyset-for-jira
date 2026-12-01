# Study 3 — Multi-model blind replication: protocol

Written before any fixture was rated or scored. This study
replicates study 2 at larger scale and with three independent
raters. It tests whether rubric v6's readiness decisions remain
stable against a larger, independently generated set of issue
descriptions and several model families. It does not establish
agreement with human engineering judgement, and it will not be
described that way anywhere.

## Design

- **Sample:** 60 new Jira issue payloads (`fixtures3.ts`), authored
  for this study; none is a re-keyed study-2 payload.
- **Composition (design intent, hidden from raters):** 10 clearly
  ready, 10 clearly not ready, 8 missing acceptance criteria,
  8 carrying an unresolved TBD/TODO, 6 bugs with inadequate
  reproduction, 6 content-complete but administratively incomplete,
  6 research spikes / unusual deliverables, 6 multilingual or
  adversarially formatted.
- **Raters:** three independent AI reviewers (Claude, ChatGPT,
  Gemini), each in a fresh conversation, each seeing only the
  rendered cards and the standard prompt below — never the rubric,
  weights, gates, scores, or each other's labels. (If a rater is
  unavailable after a genuine attempt, the study proceeds with the
  available raters and says so.)
- **Card order:** shuffled independently per rater, seeds recorded
  in `results.json`.
- **Consensus:** majority of the raters. No author override: where
  all raters disagree (impossible with three binary raters) or a
  rater abstains, the case is reported as no-consensus.
- **Scoring freeze:** v6 scores are computed from the committed
  fixtures and committed code; scoring is deterministic, so the
  freeze is the fixture commit itself.

## Standard rater prompt

> You are independently evaluating Jira work items for sprint
> startability. You have no knowledge of the scoring system being
> evaluated. Do not invent requirements that are not present in the
> issue. For each issue, answer: "Could someone start this
> tomorrow, and would they know when it is done?" Return exactly
> one classification: READY or NOT READY. For every classification
> provide: 1. The classification. 2. The specific evidence in the
> issue. 3. The most important missing information, if any.
> Important: Do not require estimates, assignees or priority unless
> their absence makes the actual work impossible to start. An
> unresolved decision about scope is a blocker. Acceptance criteria
> must describe verifiable outcomes. Bugs need enough reproduction
> and expected/actual information to understand the defect. A
> research spike can be ready when its research question and
> expected deliverable are explicit. Do not infer missing facts.
> Do not see or request any scoring rubric. Evaluate every supplied
> issue independently.

## Registered success criteria

- Pairwise rater agreement: ≥ 80% for each pair.
- v6 agreement with the majority consensus: ≥ 90%.
- False-ready (v6 Ready where consensus says NOT READY): 0.
- False-not-ready: ≤ 15%.
- All results are published even if the criteria fail, with
  per-category breakdowns, all three pairwise agreements, Fleiss'
  kappa, and Wilson 95% intervals for the false-ready and
  false-not-ready rates.
