# Blind labels — Rater: Gemini (fresh conversation, 2026-11-30)

Conversation: https://gemini.google.com/app/ddbb4b22a9e180c1
The rater saw only the issue cards (cards-gemini.md, shuffled with
seed 977, from the preregistration commit — its file fetch returned
a truncated snippet, so the browser pasted the remaining cards in
batches until all 60 were classified in the same conversation) and
the standard prompt in PROTOCOL.md. No rubric, weights, gates or
scores were shown.

**This rater classified all 60 cards NOT READY (0 READY).** Its
stated reasons consistently demand implementation detail beyond
the prompt's startability standard — algorithms, exact error
message wording, template contents, data-source internals — for
example on S3-01 (how the QR code is generated and displayed),
S3-03 (specific tax rates and ledger data) and S3-44 (the text of
the documented rounding rule). The labels are recorded exactly as
returned; the analysis in VALIDATION3.md reports the agreement
consequences without altering them.

S3-01: NOT READY — How enrolment is initiated and how QR/manual key and recovery codes are generated, presented and stored is not stated.
S3-02: NOT READY — Inventory data source, exact threshold definitions and notify-me storage not stated.
S3-03: NOT READY — Specific invoice examples, tax rates and ledger data not provided.
S3-04: NOT READY — Compression algorithm/quality settings and the exact failure error message not stated.
S3-05: NOT READY — Which endpoints are write endpoints and how scope is stored not stated.
S3-06: NOT READY — The string list and glossary terms themselves are not included.
S3-07: NOT READY — Bucket location, archive format and the alert channel not stated.
S3-08: NOT READY — Reset-link generation/validation logic not described.
S3-09: NOT READY — The complete shortcut list and selection display not stated.
S3-10: NOT READY — The IBAN validation algorithm and exact error message not stated.
S3-11: NOT READY — No metrics, affected screens or measurable criteria.
S3-12: NOT READY — The login defect itself is not described.
S3-13: NOT READY — No flow, stakeholders or criteria.
S3-14: NOT READY — No options, load problem or deliverable.
S3-15: NOT READY — Nothing is specified at all.
S3-16: NOT READY — Parity scope undefined.
S3-17: NOT READY — No page, conditions or error identified.
S3-18: NOT READY — Revamp contents and workshop outcomes missing.
S3-19: NOT READY — Inconsistent errors and the standard both undefined.
S3-20: NOT READY — Protocol and criteria missing.
S3-21: NOT READY — Chunk size and streaming implementation details not stated.
S3-22: NOT READY — Restore/deletion behaviour and formal criteria not stated.
S3-23: NOT READY — Notification format and device determination not stated.
S3-24: NOT READY — Partition key and archive cluster details not stated.
S3-25: NOT READY — The guest flow and claiming mechanics not stated.
S3-26: NOT READY — Exact fields and backfill process not stated.
S3-27: NOT READY — Exact theme variables and persistence mechanics not stated.
S3-28: NOT READY — No explicit verifiable acceptance criteria section defining completion.
S3-29: NOT READY — The French/German scope TBD is unresolved.
S3-30: NOT READY — The guest-membership TODO is unresolved.
S3-31: NOT READY — The payment provider is undecided.
S3-32: NOT READY — The event-volume cap is still TBD.
S3-33: NOT READY — Finance has not confirmed which reports are used.
S3-34: NOT READY — The virtual-appointment TBD is unresolved.
S3-35: NOT READY — The stacking decision is unmade.
S3-36: NOT READY — Subdomain and sandbox support owner unpicked.
S3-37: NOT READY — No reproduction, figures or criteria.
S3-38: NOT READY — Triggering attachments and reproduction missing.
S3-39: NOT READY — No reproduction, latency target or criteria; "a while" is undefined.
S3-40: NOT READY — No reproduction conditions or triggering notification types.
S3-41: NOT READY — Causing pattern, reproduction and criteria missing.
S3-42: NOT READY — Confirmed reproduction conditions missing.
S3-43: NOT READY — Email template and banner display mechanics not stated.
S3-44: NOT READY — The text of the documented rounding rule not included.
S3-45: NOT READY — The "documented formats" are not specified in the card.
S3-46: NOT READY — The carrier calendar data and reference address set are not identified.
S3-47: NOT READY — DELETE case-sensitivity and in-scope screens not stated.
S3-48: NOT READY — The twelve templates and the glossary are not included.
S3-49: NOT READY — The three candidate queues and the harness location are not identified in the card.
S3-50: NOT READY — No targets or deliverable.
S3-51: NOT READY — The agreed checklist and compliance folder location not stated.
S3-52: NOT READY — The shortlisted vendors and labelled set are not identified in the card.
S3-53: NOT READY — The signals, steps, contacts and templates themselves are not included.
S3-54: NOT READY — Competitors, aspects and deliverable undefined.
S3-55: NOT READY — Order-number format and translation verification not stated.
S3-56: NOT READY — In-scope service accounts and rotation mechanics not stated.
S3-57: NOT READY — Failing export, conditions and the referenced screenshot all missing.
S3-58: NOT READY — The watermark wording from legal is undecided.
S3-59: NOT READY — CSV versus Excel undecided.
S3-60: NOT READY — Behaviour for assertions missing required attributes and the default-role determination not stated.

Summary: 0 READY, 60 NOT READY.
