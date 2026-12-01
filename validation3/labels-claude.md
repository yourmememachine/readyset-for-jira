# Blind labels — Rater: Claude (fresh conversation, 2026-11-30)

Conversation: https://claude.ai/chat/437802f9-a474-43db-bd66-e1e6652fb249
The rater saw only the issue cards (cards-claude.md, shuffled with
seed 311, fetched from the preregistration commit) and the standard
prompt in PROTOCOL.md. No rubric, weights, gates or scores were
shown. Reasons below condense the rater's own evidence/missing
lines without changing any classification.

S3-01: READY — Problem statement plus four verifiable criteria (enrolment, login challenge, recovery codes, re-authentication to disable).
S3-02: READY — Three stock states defined with the low-stock threshold, out-of-stock behaviour and the one-minute update window.
S3-03: READY — Bug with reproduction steps, expected/actual, and criteria tying the PDF total to the ledger.
S3-04: READY — Criteria give the 500 KB threshold, 1600px limit, EXIF handling, byte-identical storage below threshold, rejection on failure.
S3-05: READY — GET succeeds and writes return 403, existing tokens unchanged, scope shown on the token screen.
S3-06: READY — Every checkout string in fr-FR with no English fallbacks, French formatting, approved glossary, existing framework.
S3-07: READY — Archives over two years, deletes only after verified archive write, API shape kept, alerts and deletes nothing on failure.
S3-08: READY — Bug with steps (Safari 17/macOS), expected/actual, criteria keeping expiry and other browsers unchanged.
S3-09: READY — Keys defined (j/k, Enter, ?), help dialog, shortcuts never fire while typing.
S3-10: READY — Wrong check digit rejected with a field-level error, DE/FR/GB/ES test IBANs accepted, validation on save, stored invalid values flagged.
S3-11: NOT READY — "Make it faster": no screens, baseline, target or definition of done.
S3-12: NOT READY — No symptom, reproduction, expected/actual or affected environment.
S3-13: NOT READY — Scope, goals and criteria missing; marketing input is an unmet prerequisite.
S3-14: NOT READY — No research question, candidates or deliverable.
S3-15: NOT READY — Empty description; what to update, where and to what outcome all missing.
S3-16: NOT READY — Scope explicitly deferred to a planning meeting; no verifiable outcomes.
S3-17: NOT READY — No page, reproduction, environment or expected/actual.
S3-18: NOT READY — Requirements only arrive after a future workshop.
S3-19: NOT READY — Scope, the standard itself and verification all undefined.
S3-20: NOT READY — Protocol, providers, tenant model, provisioning and criteria all missing.
S3-21: READY — Streaming in fixed-size chunks, authorisation checks preserved, range behaviour preserved; no formal criteria list, but the outcomes are verifiable.
S3-22: READY — Behaviour specified end to end: trash with contents intact, 30-day restore, nightly purge, Trash view for owners/admins.
S3-23: READY — Mention sends a push via the existing service, opens at the comment, per-project muting honoured.
S3-24: READY — Partition by year, current/previous on primary, routing rule merges two-year spans; the two-year constraint is stated.
S3-25: READY — Guest rules explicit: under fifty dollars, email and payment only, emailed receipt, claim by email verification, fraud screening on, gift cards excluded.
S3-26: READY — Fields named (timestamp, source, wording version), backfill marked as estimate, compliance export exposes them.
S3-27: READY — Light/dark/system setting persisted per account, tokens converted, status colours keep meaning in both themes.
S3-28: READY — Limits stated (3 per account/hour, 10 per IP/hour), generic response either way, throttled attempts logged.
S3-29: NOT READY — Whether the French and German articles are in this migration is explicitly TBD; English-first does not settle it.
S3-30: NOT READY — Guest membership undecided (TODO); it determines the membership model.
S3-31: NOT READY — The payment provider itself is TBD in the title; the integration cannot be built without it.
S3-32: NOT READY — The free tier's defining event-volume cap is still TBD.
S3-33: NOT READY — Which of the fourteen legacy reports are in scope is unconfirmed (TODO).
S3-34: NOT READY — Whether virtual appointments get the two-hour reminder is TBD.
S3-35: NOT READY — Partner/loyalty stacking undecided; the rule engine requires that rule.
S3-36: READY — Criteria complete (credential separation, ten seeded scenarios, nightly reset); the TODO covers subdomain and support ownership, which are launch-time, not build-scope.
S3-37: NOT READY — No reproduction, no amounts, no criteria; which total is correct is unknown.
S3-38: NOT READY — No reproduction details (attachment types, OS, version); triage of the unreviewed crash reports is a prerequisite.
S3-39: NOT READY — No reproduction or freshness target; "for a while" is not a criterion.
S3-40: NOT READY — Not reproducible on demand; no affected notification types or stated outcome — currently an undefined investigation.
S3-41: NOT READY — Pattern unknown; no reproduction conditions (timezone, settings, event types) or criteria.
S3-42: NOT READY — Affected accounts unknown, plan dependency unconfirmed, done undefined.
S3-43: READY — Warnings at 30/7/1 days, no warnings without an expiry date, banner lists exactly the keys expiring within seven days.
S3-44: READY — Concrete reproduction (EUR store, USD payment, three items at 3.33), expected/actual, single-currency unchanged.
S3-45: READY — Four data sets in the archive, link expires after 48 hours, duplicate request returns in-progress status.
S3-46: READY — Carrier working-day calendar with destination holidays, must match carrier quotes on the reference set, fallback defined.
S3-47: READY — Confirmation shows the exact count, action disabled until DELETE is typed, cancel leaves everything untouched.
S3-48: READY — Twelve templates in German with the approved glossary, localised placeholders, English fallback.
S3-49: READY — Spike compares three queues against stated traffic with the load harness; deliverable is a scored decision document with results attached.
S3-50: NOT READY — No research question, scope or deliverable.
S3-51: READY — WCAG 2.2 AA audit of production checkout with the agreed checklist and keyboard/screen-reader passes; deliverable is the filed report with a ticket per failure.
S3-52: READY — Two vendors versus in-house on the labelled address set; deliverable memo states match rate, annual cost and a recommendation.
S3-53: READY — Runbook contents listed, published in the ops wiki, walked through in a tabletop exercise with corrections applied.
S3-54: NOT READY — No competitors named, nothing to compare, no output format or timeframe.
S3-55: READY — French card with criteria: valid number shows status, unknown number shows a clear message revealing nothing, page fully in French.
S3-56: READY — German card: 90-day expiry with automatic rotation, 14-day warning, no downtime for running integrations, alarm on failed rotation.
S3-57: NOT READY — Reproduction too vague to locate the defect (which export, which accounts, screenshot not attached).
S3-58: READY — Watermark with email and date on every shared page, absent in the private view, survives printing; only the final wording from legal is open, which can be supplied without changing the build.
S3-59: NOT READY — Spanish card: the attachment format (CSV or Excel) is explicitly undecided, and it determines what is built.
S3-60: READY — User story plus three criteria (SAML configuration, enforced redirect, JIT provisioning); group mapping explicitly deferred to a follow-up ticket.

Summary: 33 READY, 27 NOT READY (counted from the lines above;
the rater's own closing summary said 38/22, which does not match
its per-card lines — the lines are the record).
