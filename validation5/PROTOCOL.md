# Study 5 — Confirmatory blind study for rubric v7: protocol

Written after rubric v7's specification was frozen and its
implementation committed (1744f00), and before any fixture in
this set was rated or scored. This study confirms or refutes
v7's readiness decisions on a fresh set. Study 3
(`validation3/`) was v7's development set: its preregistered
failure under v6 stands as published, and agreement on that set
is not evidence for v7. This set is the evidence.

## Design

- **Sample:** 60 new Jira issue payloads (`fixtures5.ts`),
  authored for this study after the v7 freeze; none is a re-keyed
  payload from studies 1–4. Examples differ from study 3's in
  domain, wording and structure.
- **Composition (design intent, hidden from raters):** 10 clearly
  ready, 10 clearly not ready, 8 missing acceptance criteria,
  8 carrying an unresolved TBD/TODO, 6 bugs with inadequate
  reproduction, 6 content-complete but administratively
  incomplete, 6 research spikes / unusual deliverables (authored
  against v7's published contract: a headed Deliverable section),
  6 multilingual or adversarially formatted (including criteria
  headings in French, German and Spanish, and one unresolved
  decision stated with a localized pending marker).
- **Raters:** three independent AI reviewers (Claude, ChatGPT,
  Gemini), each in a fresh conversation, each seeing only the
  rendered cards and the standard prompt below — never the rubric,
  weights, gates, scores, or each other's labels. If a rater
  classifies in a way that contradicts the prompt's standard, its
  labels are still reported as returned; no rater is excluded
  silently, and the primary result includes every rater.
- **Card order:** shuffled independently per rater (seeds 421,
  857, 1291).
- **Consensus:** majority of the raters. No author override.
- **Scoring freeze:** v7 scores are computed from the committed
  fixtures and committed code, written to `scores-frozen.json`
  and committed in the same preregistration commit as the
  fixtures — before any rater saw the set.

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
- v7 agreement with the majority consensus: ≥ 90%.
- False-ready (v7 Ready where consensus says NOT READY): 0.
- False-not-ready: ≤ 15%.
- All results are published even if the criteria fail, with
  per-category breakdowns, all three pairwise agreements, Fleiss'
  kappa, and Wilson 95% intervals for the false-ready and
  false-not-ready rates. If the criteria fail, the failure is
  reported as the result; the criteria are not revised after the
  fact.

## Amendment recorded before the preregistration commit

The first freeze run exposed a v7 inconsistency: the grade's
"every Actionability check" limb made the acceptance-criteria
check mandatory for bugs, although the gates have treated
reproduction as a bug's definition of done since v5. The grade
now applies the same applicability (criteria not mandatory where
a repro-steps check is present; the check still runs and scores).
The amendment was implemented, regression-tested and committed
(before this study's preregistration commit and before any
rating) for that consistency reason; the fixtures were not
changed, and the freeze below is computed from the amended code.
