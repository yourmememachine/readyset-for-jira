# Study 3 — Multi-model blind replication: results

Protocol: `PROTOCOL.md` (written before the fixtures were rated
or scored). Fixtures, cards, frozen v6 scores: committed in the
preregistration commit before any rater saw the set. Labels:
`labels-claude.md`, `labels-gpt.md`, `labels-gemini.md`.
Statistics: `results.json`, computed by `analyze.test.ts`.
Consensus: `consensus.json`.

## What happened

Three independent AI raters classified the 60 new payloads blind,
under the standard startability prompt. Two of them converged
closely. The third did not, and the rubric diverged from the
majority consensus far more than the registered criteria allow.
Both facts are reported here in full; nothing has been
reinterpreted after the fact.

### The raters

| Rater | READY | NOT READY |
|---|---|---|
| Claude | 33 | 27 |
| ChatGPT | 33 | 27 |
| Gemini | 0 | 60 |

Pairwise agreement: Claude–ChatGPT **96.7%**; Claude–Gemini
45.0%; ChatGPT–Gemini 45.0%. Fleiss' kappa across all three:
**0.187**.

Gemini classified every card NOT READY, including cards with
complete criteria, reproduction steps and expected/actual
behaviour. Its stated reasons consistently demand implementation
detail the prompt does not ask for — algorithms, exact error
message wording, template contents, data-source internals — where
the standard asks only whether someone could start tomorrow and
know when they are done. The labels stand as returned; the
consequence is that the two agreement criteria involving this
rater fail, and the consensus below rests on the preregistered
majority rule.

### v6 against the majority consensus

Consensus (at least 2 of 3 READY): **32 READY / 28 NOT READY**.

| Metric | Registered target | Result |
|---|---|---|
| Pairwise agreement, each pair | ≥ 80% | 96.7% / 45.0% / 45.0% — **fail** (Gemini pairs) |
| v6 agreement with consensus | ≥ 90% | **65.0%** (39/60) — **fail** |
| False-ready | 0 | **0** of 28 (Wilson 95% upper bound 12.1%) — pass |
| False-not-ready | ≤ 15% | **65.6%** (21 of 32; Wilson 95% CI 48.3–79.6%) — **fail** |

### Where v6 and the consensus split — by design category

| Category | n | Consensus READY | v6 READY | Agree |
|---|---|---|---|---|
| Clearly ready | 10 | 10 | 10 | 10 |
| Clearly not ready | 10 | 0 | 0 | 10 |
| Missing acceptance criteria | 8 | 8 | 0 | 0 |
| Unresolved TBD/TODO | 8 | 1 | 0 | 7 |
| Bugs, inadequate reproduction | 6 | 0 | 0 | 6 |
| Content complete, administratively incomplete | 6 | 6 | 0 | 0 |
| Research spikes / unusual deliverables | 6 | 4 | 0 | 2 |
| Multilingual / adversarial formatting | 6 | 3 | 1 | 4 |

The disagreements are systematic, not noise:

1. **Prose outcomes (8 cases).** Every missing-criteria case —
   detailed descriptions whose outcomes are verifiable but which
   carry no criteria section or field — was judged READY by both
   converging raters ("no formal criteria list, but the outcomes
   are verifiable") and NOT READY by v6, whose criteria gate is
   structural.
2. **Planning weight (6 cases).** Every content-complete case
   with all planning fields empty was judged READY by both
   raters (the prompt: estimates, assignees and priority are not
   prerequisites) and scored 60–64 by v6 — complete content
   (55 points) cannot reach the Ready threshold (80) without
   planning points.
3. **Spike deliverables (4 cases).** Well-specified spikes whose
   done-definition is an explicit Deliverable were judged READY;
   v6 has no deliverable equivalence, so the criteria gate held
   them at Almost.
4. **Criteria headings in other languages (2 cases).** The
   French and German cards carry full criteria sections under
   non-English headings; both raters read them as criteria, v6's
   extractor does not recognise the headings. (The Spanish card
   was judged NOT READY by both raters on its own undecided
   format question, and v6 agreed for its own reasons.)

Against that, v6's protective record is unbroken: across this
study and studies 1, 2 and 4 — 220 fixtures — it has never graded
Ready an issue the consensus judged not ready. The one consensus-
READY unresolved-TODO case (S3-36, a sandbox whose TODO covers a
subdomain and support ownership) was judged launch-time detail by
both raters; v6's placeholder gate held it, the safe direction.

## What this establishes — and what it does not

Study 3 did **not** meet its registered success criteria, and this
report does not soften that. What it establishes is precise:
rubric v6 implements a stricter, structural standard than the
startability question the raters answered. It never waves through
an unstartable issue, and it refuses issues a practitioner panel
would start — when their outcomes live in prose rather than a
criteria list, when a spike's done is a deliverable, when the
criteria are written in French or German, and whenever planning
fields are empty no matter how complete the content is.

Whether that strictness is the right product behaviour is a
design decision, not a measurement result. It is recorded here as
an open, disclosed tension — the same one study 2 first surfaced
at smaller scale — not resolved by quietly re-tuning the rubric
to this test set.
