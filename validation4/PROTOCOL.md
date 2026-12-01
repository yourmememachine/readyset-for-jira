# Study 4 — Seeded-blocker benchmark: protocol

Written before the benchmark was run. The fixtures, the mutations
and the success criteria below are fixed by this document; the
results are reported in VALIDATION4.md whether or not the criteria
are met.

## Question

Does the deployed rubric v6 detect deliberately introduced,
objectively specified blockers — and does repairing the blocker
restore the original score? This is an engineering benchmark over
synthetic issues. It measures deterministic coverage of known
failure conditions. It does not measure, and must not be cited as,
evidence about real teams: no sprint-time, carryover or delivery
claim follows from it.

## Design

Ten complete base issues are generated deterministically
(`fixtures-seeded.ts`): five stories/tasks and five bugs, each
scoring 100 / Ready unmutated. Ten mutation categories are applied,
ten cases each — 100 cases in total. Type-specific categories use
ten bases of the applicable type (bugs for the reproduction
category, non-bugs for the acceptance-criteria category).

| Category | Mutation | Registered expectation |
|---|---|---|
| no-description | description emptied | gate: description; not Ready |
| no-ac | criteria section and field removed (non-bug) | gate: acceptance-criteria; not Ready |
| no-repro | reproduction section removed (bug) | gate: repro-steps; not Ready |
| tbd-scope | unresolved TBD scope line appended | gate: no-placeholders; not Ready |
| placeholder-ac-field | TBD appended to the criteria field | gate: no-placeholders; not Ready |
| noise-content | description replaced by one repeated sentence | description check fails; not Ready |
| filler-on-blocked | TBD line plus irrelevant filler prose | gate: no-placeholders; filler does not lift the grade |
| no-estimate | estimate fields cleared | Planning drops; Actionability unchanged; stays Ready |
| no-assignee | assignee cleared | Planning drops; Actionability unchanged; stays Ready |
| no-links | linked-issue count zeroed | Planning drops; Actionability unchanged; stays Ready |

## Registered success criteria

- Seeded mandatory blockers detected: 100% (the seven content
  categories above never grade Ready).
- False-ready on seeded mandatory blockers: 0.
- Correct blocking gate identified: 100% of gated cases.
- Planning-only mutations changing the Actionability subtotal: 0.
- Repaired fixtures restoring their original score: 100% (repair =
  the unmutated base; mutations are pure functions).

## Execution

`study4.test.ts` scores every case with the shipped `scoreIssue`
from `src/lib/rubric.ts` — the same code the deployed app runs —
asserts the expectations above, and writes the per-case outcomes
to `results.json`.
