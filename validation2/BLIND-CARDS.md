### B01 — Story
Summary: Add CSV export to the billing reports page
Description:
Finance closes the month by copying the billing reports table into a
spreadsheet by hand, which takes about an hour and has produced two
transcription errors this quarter. Add a CSV export button to the
billing reports page that downloads exactly the rows currently
shown, respecting the active filters and date range.

Acceptance criteria:
- Clicking Export CSV downloads a file whose rows match the filtered table on screen.
- Amounts are plain numbers without currency symbols so spreadsheets parse them.
- The export of a full quarter (about 40k rows) completes without a timeout.
Estimate: 3 story points
Priority: High
Assignee: Marta Chen
Labels/components: billing
Linked work: yes
Due date: 2026-12-15

---

### B02 — Story
Summary: Improve search
Description:
Search is slow and people complain. Make it better.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### B03 — Story
Summary: Retry failed webhook deliveries with exponential backoff
Description:
When a customer endpoint returns 5xx, the delivery is marked failed
and never retried, so customers silently miss events. Retry failed
deliveries up to five times with exponential backoff starting at
one minute, and surface the retry state on the delivery detail page.

Acceptance criteria:
- A delivery that fails with 5xx is retried at 1, 2, 4, 8 and 16 minutes.
- A delivery that succeeds on a retry is marked delivered with the attempt count shown.
- After the fifth failure the delivery is marked permanently failed and the owner is emailed.
Estimate: 5 story points
Priority: Medium
Assignee: Jonas Berg
Labels/components: integrations
Linked work: yes
Due date: not set

---

### B04 — Story
Summary: Dashboard widgets should refresh automatically
Description:
The operations dashboard shows data that can be an hour old because
widgets only load once when the page opens. The wall displays in
two offices therefore show stale incident counts during outages,
which has already caused one missed escalation. Widgets should
refresh their data automatically while the page stays open, and
the refresh behaviour should be consistent across widget types so
the wall display can be trusted during an incident without anyone
touching the keyboard.
Estimate: 2 story points
Priority: High
Assignee: Priya Nair
Labels/components: frontend
Linked work: yes
Due date: 2026-12-10

---

### B05 — Bug
Summary: Fix login page error
Description:
Users are reporting an error on the login page. It happens quite
often since last week. Support has several tickets about it and
users are getting frustrated because they cannot get into their
accounts. This needs fixing as soon as possible because login is
the front door of the product and every failed attempt risks a
churned customer.
Estimate: 3 story points
Priority: Highest
Assignee: Tom Alvarez
Labels/components: auth
Linked work: yes
Due date: 2026-12-05

---

### B06 — Bug
Summary: Session expires while submitting the tax form
Description:
Accountants filling in the quarterly tax form lose their work when
the session expires mid-entry; the form takes longer than the
current thirty-minute session limit for larger clients.

Steps to reproduce:
1. Sign in and open the quarterly tax form for a client with 200+ entries.
2. Enter data continuously for 31 minutes without submitting.
3. Click Save.

Expected: the form saves, or the user is warned before expiry with work preserved.
Actual: the user is redirected to login and all entered data is lost.

Acceptance criteria:
- A warning appears two minutes before session expiry on the tax form.
- Saving after re-authentication preserves the entered data.
Estimate: 5 story points
Priority: High
Assignee: Lena Fischer
Labels/components: forms
Linked work: yes
Due date: not set

---

### B07 — Story
Summary: Migrate the notification service to the new queue
Description:
Move notification sending from the legacy cron worker to the new
managed queue so we can retire the old box before its contract
ends in January. TBD: which notifications are in scope for the
first move — product to confirm. The migration must not drop or
duplicate any customer-facing notification.

Acceptance criteria:
- All in-scope notifications are sent via the new queue in production.
- No notification is sent twice during the cutover window.
Estimate: 8 story points
Priority: Medium
Assignee: Omar Haddad
Labels/components: platform
Linked work: yes
Due date: not set

---

### B08 — Story
Summary: Let workspace admins set a default currency
Description:
Multi-entity customers run one workspace across subsidiaries that
bill in different currencies, and every new invoice currently
defaults to USD regardless of the entity. Let workspace admins set
a default currency per workspace; new invoices inherit it, and it
can still be overridden per invoice.

Acceptance criteria:
- A workspace admin can choose the default currency in workspace settings.
- A new invoice starts with the workspace default currency selected.
- Changing the default does not alter existing invoices.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### B09 — Bug
Summary: Password reset link expires too quickly for some users
Description:
Some users report the password reset link has already expired when
they click it. Investigate the expiry behaviour, figure out why it
is inconsistent, and fix it so the link works as users expect.
Estimate: 2 story points
Priority: Medium
Assignee: Sara Lindqvist
Labels/components: auth
Linked work: none
Due date: not set

---

### B10 — Story
Summary: Add two-factor authentication via authenticator apps
Description:
Enterprise prospects require TOTP-based two-factor authentication
before they will sign. Add enrolment in account settings (QR code
plus manual key), require the code at sign-in once enrolled, and
issue ten one-time recovery codes at enrolment.

Acceptance criteria:
- A user can enrol with an authenticator app and sees ten recovery codes once.
- Sign-in for an enrolled user requires a valid TOTP or a recovery code.
- An admin can reset a locked-out user's 2FA from the admin console, with the reset audit-logged.
Estimate: 8 story points
Priority: High
Assignee: David Kim
Labels/components: security
Linked work: yes
Due date: 2026-12-20

---

### B11 — Story
Summary: Clean up old feature flags
Description:
Remove the flags that are fully rolled out.
Estimate: 1 story points
Priority: Low
Assignee: Jonas Berg
Labels/components: tech-debt
Linked work: none
Due date: not set

---

### B12 — Bug
Summary: Invoice PDF shows the wrong tax rate for EU customers
Description:
EU customers are charged the correct amount, but the generated PDF
invoice prints the US tax label and rate on the tax line, which
their accountants reject.

Steps to reproduce:
1. Create an invoice for a customer whose billing address is in Germany.
2. Finalise the invoice and download the PDF.
3. Read the tax line on the PDF.

Expected: the tax line shows "VAT 19%" for a German billing address.
Actual: the tax line shows "Sales tax 8.25%" while the amount matches 19% VAT.

Acceptance criteria:
- The PDF tax label and rate match the customer's billing country.
- US invoices are unchanged.
Estimate: 2 story points
Priority: High
Assignee: not set
Labels/components: billing
Linked work: yes
Due date: not set

---

### B13 — Story
Summary: Research a caching strategy for the product catalogue
Description:
The catalogue pages hit the database on every request. We suspect
caching would cut page load times significantly, but the team has
not yet agreed where the cache should live or what the
invalidation rules should be when prices change. This ticket is
to explore the options and come back with a recommendation the
team can decide on.
Estimate: 3 story points
Priority: Medium
Assignee: Priya Nair
Labels/components: performance
Linked work: yes
Due date: not set

---

### B14 — Story
Summary: Bulk-archive projects that have been inactive for a year
Description:
Project lists are cluttered with dead projects. Add a bulk action
in workspace settings that archives every project with no activity
in the last twelve months, after showing the admin a preview list
and a count. Archived projects stay restorable for thirty days.

Acceptance criteria:
- The preview lists exactly the projects inactive for 12+ months before anything is archived.
- Confirming archives them and they disappear from the default project list.
- An archived project can be restored within thirty days.
Estimate: 5 story points
Priority: Medium
Assignee: Marta Chen
Labels/components: workspace
Linked work: yes
Due date: not set

---

### B15 — Story
Summary: Update the onboarding emails
Description:
The onboarding email sequence still describes the old dashboard.
Rewrite the three emails to match the current product, using the
copy in the linked marketing doc, and update the screenshots.
TODO: confirm with marketing whether the third email should keep
the referral offer.
Estimate: 2 story points
Priority: Low
Assignee: Tom Alvarez
Labels/components: growth
Linked work: yes
Due date: not set

---

### B16 — Bug
Summary: API returns 500 when filtering orders by multiple statuses
Description:
Integrators report the orders endpoint fails when more than one
status filter is supplied.

Steps to reproduce:
1. Call GET /api/orders?status=paid&status=shipped with a valid API key.
2. Observe the response.

Expected: HTTP 200 with orders in either status.
Actual: HTTP 500 with an empty body; a single status filter works fine.
Estimate: 3 story points
Priority: High
Assignee: Omar Haddad
Labels/components: api
Linked work: yes
Due date: not set

---

### B17 — Story
Summary: Make the reports page load in under two seconds
Description:
The reports page currently takes about nine seconds to load for
accounts with a year of data, and users abandon it. Bring the
server response for the default reports view under two seconds
at the 95th percentile for an account with 100k transactions,
measured by the existing page-timing dashboard. The data shown
must stay identical; this is performance work only.

Acceptance criteria:
- p95 server response for the default view is under two seconds on the timing dashboard.
- The figures on the page match the pre-change figures for a sample account.
Estimate: 5 story points
Priority: High
Assignee: not set
Labels/components: performance
Linked work: yes
Due date: not set

---

### B18 — Bug
Summary: Something is wrong with notifications
Description:
(empty)
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### B19 — Story
Summary: Allow users to merge duplicate contacts
Description:
Support imports create duplicate contacts for the same person, and
agents waste time reconciling them by hand. Let users select two
contacts and merge them: the newer record's fields win on
conflict, notes and activities from both are kept, and the merge
is recorded in the activity timeline.

Acceptance criteria:
- Merging two contacts keeps one record with the newer field values.
- Notes and activities from both contacts appear on the merged record.
- The duplicate disappears from search results after the merge.
Estimate: 5 story points
Priority: Medium
Assignee: Lena Fischer
Labels/components: crm
Linked work: yes
Due date: not set

---

### B20 — Task
Summary: Write documentation for the public API authentication flow
Description:
The developer docs never explain how API keys are created, scoped
and revoked, so integrators open support tickets for every new
integration. Write the authentication guide for the docs site
covering key creation, the three scopes, rotation, and revocation,
with one worked curl example per operation, matching the behaviour
of the current API.

Acceptance criteria:
- The guide covers creation, scopes, rotation and revocation.
- Every curl example in the guide runs successfully against the staging API.
Estimate: 2 story points
Priority: Medium
Assignee: Sara Lindqvist
Labels/components: docs
Linked work: yes
Due date: not set

---

### B21 — Story
Summary: Reduce churn
Description:
Churn went up last quarter and leadership wants a plan. This
ticket covers figuring out why customers are leaving and doing
something about it. Exit survey data is in the analytics tool and
there are a lot of theories — pricing, onboarding, the missing
integrations. Someone should dig in and own this.
Estimate: not set
Priority: High
Assignee: David Kim
Labels/components: strategy
Linked work: none
Due date: 2026-12-31

---

### B22 — Bug
Summary: Attachments larger than 10 MB fail to upload silently
Description:
Users attaching files over the documented 10 MB limit get no
feedback: the spinner stops and the file simply never appears, so
they assume the upload worked.

Steps to reproduce:
1. Open any issue and attach a 12 MB file.
2. Wait for the spinner to stop.

Expected: an error message explains the 10 MB limit.
Actual: no message; the attachment is absent.

Acceptance criteria:
- Attaching a file over 10 MB shows the limit error immediately.
- Files under the limit still upload normally.
Estimate: 2 story points
Priority: Medium
Assignee: Jonas Berg
Labels/components: attachments
Linked work: none
Due date: not set

---

### B23 — Story
Summary: Add a dark mode toggle to the settings page
Description:
Add a dark mode toggle in settings. It should persist per user.
Designs are in the linked Figma file. Engineering note: most of
the app already uses theme tokens, so this is mostly wiring the
toggle and auditing the handful of screens that hard-code colours.
Estimate: 3 story points
Priority: Low
Assignee: Priya Nair
Labels/components: frontend
Linked work: yes
Due date: not set

---

### B24 — Story
Summary: Prepare the SOC 2 evidence export for auditors
Description:
The auditors need a single export containing the last twelve
months of admin actions, permission changes, and data-export
events, in CSV form, with timestamps in UTC. The export is
generated from the existing audit log; nothing new needs to be
recorded. Access to generate it is restricted to workspace owners.

Acceptance criteria:
- A workspace owner can generate the export from the compliance settings page.
- The export contains admin actions, permission changes and data exports for the chosen period.
- Timestamps in the export are UTC and the file opens cleanly in a spreadsheet.
Estimate: 5 story points
Priority: High
Assignee: Omar Haddad
Labels/components: compliance
Linked work: yes
Due date: 2026-12-18
