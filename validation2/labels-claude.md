# Blind labels — Rater: Claude (fresh conversation, 2026-11-30)

Conversation: https://claude.ai/chat/e0c1d530-3dd8-411e-94fa-e252c339c681
The rater saw only the issue cards (BLIND-CARDS.md content) and the
standard question. No rubric, weights, or scores were shown.

B01: READY — Clear scope, three testable criteria (row match, plain numbers, 40k-row export without timeout), and it's estimated and assigned.
B02: NOT READY — "Make it better" has no target, no measurement of slow, no scope and no acceptance criteria.
B03: READY — Retry schedule (1/2/4/8/16 min), success handling and final-failure behaviour are all specified and testable.
B04: NOT READY — No refresh interval, no failure or stale-data behaviour and no acceptance criteria, so "consistent across widget types" can't be verified.
B05: NOT READY — No error message, repro steps, affected browsers or logs, and no definition of fixed, despite the urgency.
B06: READY — Reproducible steps, expected vs actual, and criteria for the two-minute warning and data preservation after re-auth.
B07: NOT READY — Scope is explicitly TBD pending product, so "all in-scope notifications" is undefined.
B08: NOT READY — Requirements and criteria are good, but there is no estimate, priority or assignee, so it isn't sprint-ready as written.
B09: NOT READY — It's an investigation with no repro steps, no current or expected expiry duration and no acceptance criteria.
B10: READY — Enrolment, sign-in enforcement, recovery codes and admin reset with audit logging are all specified with testable criteria.
B11: NOT READY — "The flags that are fully rolled out" isn't listed or defined, and there are no criteria for done.
B12: NOT READY — The spec is excellent, but it has no assignee, so nobody owns it for tomorrow; assign it and it's ready.
B13: NOT READY — A research spike with no timebox, no questions to answer and no defined deliverable format.
B14: READY — Preview, confirm, archive and 30-day restore are specified with testable criteria.
B15: NOT READY — An open TODO on whether the third email keeps the referral offer blocks finishing the work, and there are no acceptance criteria.
B16: NOT READY — The repro and expected result are clear, but there are no acceptance criteria (for example, how the filter should behave with other parameters or invalid values).
B17: NOT READY — The target is measurable, but there's no assignee, so nobody owns it for tomorrow.
B18: NOT READY — Empty description with no detail, repro steps or scope.
B19: READY — Merge rules, retention of notes and activities, timeline record and search behaviour are clear and testable.
B20: READY — Scope is defined (creation, scopes, rotation, revocation) and the criterion that every curl example runs against staging is verifiable.
B21: NOT READY — This is a strategy goal with no concrete deliverable or acceptance criteria, and it is too broad for a single ticket.
B22: READY — Repro steps, expected vs actual and two criteria for the limit error and normal uploads under the limit.
B23: NOT READY — Designs are linked and the scope is reasonable, but there are no acceptance criteria and "the handful of screens" with hard-coded colours isn't defined.
B24: READY — Data scope, format, UTC timestamps, access restriction and the location of the generate action are all specified and testable.
