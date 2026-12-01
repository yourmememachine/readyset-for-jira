# Validation study 5 — confirmatory study for rubric v7

**Result: the study does not meet its preregistered criteria.**
Three of the four registered thresholds fail. Per the protocol,
the failure is published as it landed; the criteria were not
changed after the fact. The full numbers are in `results.json`
and `consensus.json`, computed by `analyze.test.ts` from the
three label files and the frozen scores.

## Design

Sixty fresh issue payloads (`fixtures5.ts`), written for this
study and disjoint from studies 1–3, in the same eight
composition categories as study 3. The payloads, this protocol,
the per-rater shuffled cards and the frozen rubric-v7 scores
(25/60 Ready) were committed and pushed (commit `f3e0fc6`)
**before any rater saw the set**. One rubric amendment landed
between the fixtures and the freeze — a bug-applicability
consistency fix in the v7 grade rule — and is recorded in
PROTOCOL.md; the fixtures were not changed by it.

Three independent AI reviewers (Claude, ChatGPT, Gemini), each
in a fresh conversation, saw only their shuffled cards and the
standard prompt (reproduced in PROTOCOL.md): could someone
start this tomorrow, and would they know when it is done? No
rubric, weights, gates or scores were shown. They are AI
reviewers, not human engineers, and are labelled as such.

## Registered criteria vs outcome

| Criterion | Registered | Outcome |
|---|---|---|
| Pairwise rater agreement, every pair | ≥ 80% | **96.7% / 98.3% / 98.3% — met** |
| v7 vs consensus agreement | ≥ 90% | **83.3% (50/60) — not met** |
| False-ready | 0 | **1 (C5-35) — not met** |
| False-not-ready rate | ≤ 15% | **27.3% (9/33) — not met** |

Fleiss' kappa across the three raters: **0.955** (study 3:
0.187 — that panel never cohered; this one did). Raters marked
34 / 32 / 33 of 60 Ready; majority consensus: 33 Ready.
Wilson 95% intervals: false-ready 1/27 → [0.7%, 18.3%];
false-not-ready 9/33 → [15.1%, 44.2%].

Two raters' own closing tallies disagreed with their per-card
lines (ChatGPT said 35 Ready, its lines say 32; Claude said 33,
its lines say 34). The lines are the record, and the label
files say so.

## Where v7 and the consensus agree

Perfect agreement in five of eight categories: clearly-ready
10/10, clearly-not-ready 10/10, inadequate-reproduction bugs
6/6, admin-incomplete 6/6 (content-complete issues with every
planning field empty — v7's headline change, confirmed), and
research spikes 6/6 (well-specified deliverable sections pass;
generic ones fail, on both sides).

## Where they disagree

**Prose outcomes (8 cases, all false-not-ready).** Issues whose
descriptions state verifiable outcomes in prose, with no
criteria section and no deliverable section, are Ready to the
consensus and not Ready to v7. This is the same standards
question study 3 exposed. v7's position is deliberate and was
kept after review: a readiness grade should rest on a
definition of done the team has written down as such — a
criteria section or an explicit deliverable — not on a scorer's
reading of prose. The disagreement is recorded, not resolved in
v7's favour by assertion: reasonable reviewers applying a pure
startability standard land on the other side, consistently.

**One false-ready (C5-35).** A story whose third criterion says
stacking "is still being decided with finance — this ticket
assumes yes". All three raters called it not ready; v7 graded
it Ready, because the placeholder scan recognises "to be
decided" and its localised equivalents but not the "still being
decided" construction. This is a genuine miss in the safe
direction's one job — no unresolved scope should pass — and it
is recorded as a defect against v7, not explained away. (The
other seven unresolved-scope cases were all caught.)

**One multilingual miss (C5-57).** A bug reported in Spanish
prose with steps, expected and actual behaviour, but no
structural markers the reproduction extractor recognises. All
three raters read it as ready; v7 does not. The v7 language
work covered criteria headings and pending markers, not
free-prose reproduction in other languages.

## What this study establishes

The panel was coherent (kappa 0.955, pairwise ≥ 96.7%), so
unlike study 3 this disagreement is a real measurement, not
panel noise. Against that panel, v7 is exact on clear cases,
bugs, planning-incomplete content and spikes; it is stricter
than the consensus on prose-defined work by design; and it has
one demonstrated false-ready hole in natural-language
unresolved-scope phrasing. The preregistered bar — set for a
rubric that matches the startability standard almost exactly —
is not met, and this file does not pretend otherwise.
