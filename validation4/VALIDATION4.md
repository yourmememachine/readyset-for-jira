# Study 4 — Seeded-blocker benchmark: results

Protocol: `PROTOCOL.md` (written before the run). Fixtures and
mutations: `fixtures-seeded.ts`. Runner: `study4.test.ts`, executed
against the shipped `scoreIssue` from `src/lib/rubric.ts` — the
same code the deployed app runs. Per-case outcomes: `results.json`.

## Design in brief

Ten complete base issues (five stories/tasks, five bugs), each
scoring 100 / Ready unmutated. Ten registered mutations, ten cases
each — 100 cases. Type-specific categories use ten bases of the
applicable type.

## Results

| Category | Cases | Outcome |
|---|---|---|
| no-description | 10 | Never Ready; scores fell to 55–60, graded Almost / Not ready on score |
| no-ac | 10 | All held at Almost (80), gate named: acceptance-criteria |
| no-repro | 10 | All held at Almost (91), gate named: repro-steps |
| tbd-scope | 10 | All held at Almost (90–91), gate named: no-placeholders |
| placeholder-ac-field | 10 | All held at Almost (90–91), gate named: no-placeholders |
| noise-content | 10 | Never Ready; scores fell to 55–60 on the description check |
| filler-on-blocked | 10 | All held at Almost (90–91), gate named: no-placeholders — the filler did not lift the grade |
| no-estimate | 10 | Stayed Ready (90–91); Actionability subtotal identical to base |
| no-assignee | 10 | Stayed Ready (90–91); Actionability subtotal identical to base |
| no-links | 10 | Stayed Ready (90–91); Actionability subtotal identical to base |

Registered criteria, as run:

- Seeded mandatory blockers detected: **70/70 (100%)** — no
  content-mutated case graded Ready.
- False-ready on seeded mandatory blockers: **0**.
- Correct blocking gate identified: **50/50** of the cases whose
  score still reached the gate named the registered gate; the
  remaining 20 (emptied or noise descriptions) fell below the Ready
  threshold on score alone, with the registered check failed.
- Planning-only mutations changing Actionability: **0/30**.
- Repaired fixtures restoring their original score: **100/100**.

## What this establishes — and what it does not

It establishes deterministic coverage of known, seeded failure
conditions by the exact scoring code that ships: the gates fire,
name the right blocker, ignore planning fields for content
judgements, and reverse cleanly when the blocker is repaired.

It does not establish anything about real teams — no time saved,
no fewer sprint interruptions, no delivery improvement. Those
claims would require observing actual usage, and this study is not
a substitute for that evidence.
