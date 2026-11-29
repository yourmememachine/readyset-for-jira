# Privacy Policy — ReadySet for Jira

_Last updated: November 28, 2026_

ReadySet for Jira is a Forge app built and maintained by Dilip Teneti
("the developer"). This policy describes what the app stores, where,
and what the developer can and cannot see.

## What the app does

ReadySet scores Jira issues for sprint readiness, shows the scores in
an issue panel and a project dashboard, can draft improved issue
descriptions (using Atlassian's Forge LLMs, or a built-in template
when the LLM is unavailable), and offers a Rovo agent ("ReadySet
Coach") that answers questions from the stored scores on
Rovo-enabled sites.

## What the app stores, and where

All app data is stored in **Forge Key-Value Storage on the Jira site
where the app is installed**. Nothing is stored on the developer's
systems, and the developer has **no access** to any installed site's
stored data.

Per scored issue, the app stores:

- the issue key, project key, summary, and status;
- the computed readiness score and its per-check results. Check
  details are short explanations and can include a Jira user's
  **display name** (for example, "Assigned to Jane Doe.") — this is
  the only personal data the app stores;
- timestamps and internal fingerprints used to keep scores fresh.

When a user runs the Improve flow, the app additionally caches the
generated draft (derived from the issue's own summary and
description) in the same storage, keyed by a hash of the issue
content, until it is applied or superseded.

Project administrators' readiness settings (thresholds and which
checks are enabled) are stored per project in the same storage.

## The one place issue content is processed outside the app

Scoring itself is fully deterministic and runs inside the app: no
issue content leaves the app to compute a score, ever. The single
exception is the **Improve** flow, and only when a user explicitly
clicks "Improve description" (or the summary-improve action) on an
issue. Precisely:

- **What is sent:** the issue key and summary; the current
  description text; the dedicated acceptance-criteria field text
  when the site has one; and the labels and fix hints of the
  readiness checks the issue currently fails. Description and
  criteria text share one 8,000-character prompt budget (the
  criteria field is guaranteed the first 2,000 characters), so a
  long description is truncated before sending, never sent whole.
  Nothing else is sent: no comments, no attachments, no user data
  beyond any names already written inside the description text
  itself.
- **Where it goes:** Atlassian's Forge LLMs API (`chat()` from
  `@forge/llm`), model `claude-haiku-4-5-20251001`, capped at 600
  output tokens, under Atlassian's platform terms. The developer
  does not operate, see, or log this traffic; prompts and replies
  are never sent to the developer's systems.
- **What happens on failure:** the call has a 15-second ceiling.
  On any failure — timeout, error, empty or unusable reply — the
  app falls back to a built-in deterministic template draft
  generated locally. The Improve flow never blocks on the LLM and
  no partial LLM output is ever applied.
- **What is kept:** the resulting draft (from either source) is
  cached in the same Forge Key-Value Storage, keyed by a hash of
  the issue content, with a 30-day TTL, and is deleted when it is
  applied or superseded. Identical issue content reuses the cached
  draft instead of calling the LLM again.

The Rovo Coach actions are read-only over the stored score records
described above; they send no issue content anywhere new.

## What the app does not do

- It does not send data to the developer or to any third party
  other than the Forge LLMs processing described above.
- It does not track users, run analytics, or store credentials.
- It never writes to Jira except when a user clicks **Apply** on an
  Improve draft (replacing that issue's description) and posting a
  comment on that issue recording the score change.

## Data retention and removal

Stored scores are refreshed automatically as issues change, and
scores for deleted issues are removed. Uninstalling the app removes
its access; stored data is deleted by the Forge platform in
accordance with Atlassian's app-data policies.

## Contact

Questions about this policy: tdilip2501@gmail.com
