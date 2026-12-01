### S3-11 — Story
Summary: Improve performance
Description:
The app feels slow lately. Make it faster.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-01 — Story
Summary: Add two-factor authentication via authenticator apps
Description:
Account takeovers traced to reused passwords are our largest support
and trust problem this year. Add TOTP-based two-factor authentication
so users can enrol an authenticator app as a second factor at login.

Acceptance criteria:
- Enrolment shows a QR code and a manual key; a correct code confirms enrolment.
- Login challenges for the second factor after a correct password.
- Ten single-use recovery codes are issued at enrolment and can be regenerated.
- Disabling two-factor requires re-authentication within the last ten minutes.
Estimate: 5 story points
Priority: High
Assignee: Priya Nair
Labels/components: security
Linked work: yes
Due date: 2027-01-20

---

### S3-36 — Story
Summary: Build the partner API sandbox
Description:
Partners test against production today because there is no
sandbox. Build a sandbox environment with seeded test data,
the same API surface as production, and isolated credentials.

Acceptance criteria:
- Sandbox credentials cannot call production endpoints and vice versa.
- Seeded data covers the ten documented integration scenarios.
- Sandbox data resets nightly.

TODO: pick the subdomain and who owns sandbox support before launch.
Estimate: 8 story points
Priority: Medium
Assignee: Ada Lovelace
Labels/components: api
Linked work: yes
Due date: not set

---

### S3-55 — Story
Summary: Ajouter la recherche par numéro de commande
Description:
Les clients demandent régulièrement où se trouve leur colis, et
le support doit chercher les commandes à la main dans l’outil
d’expédition. Ajouter une recherche par numéro de commande sur
la page de suivi publique.

Critères d’acceptation :
- La recherche avec un numéro valide affiche le statut actuel de la commande.
- Un numéro inconnu affiche un message clair sans révéler d’informations sur d’autres commandes.
- La page reste entièrement en français, y compris les messages d’erreur.
Estimate: 3 story points
Priority: Medium
Assignee: Claire Dubois
Labels/components: support
Linked work: yes
Due date: not set

---

### S3-54 — Story
Summary: Spike: research what competitors do about onboarding
Description:
Competitors seem to onboard users well. Research their flows
and bring ideas to the design review at some point.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: spike
Linked work: none
Due date: not set

---

### S3-35 — Story
Summary: Consolidate the three coupon systems
Description:
Marketing, loyalty and partner coupons live in three separate
systems with overlapping rules, and checkout applies them in an
order nobody fully documents. Consolidate them into the
promotions service with one rule engine.

Acceptance criteria:
- All active coupons from the three systems validate in the promotions service.
- Stacking rules are evaluated in the documented priority order.

To be confirmed: whether partner coupons may stack with loyalty coupons — commercial has not decided.
Estimate: 13 story points
Priority: Medium
Assignee: Tom Becker
Labels/components: promotions
Linked work: yes
Due date: not set

---

### S3-10 — Story
Summary: Validate IBAN check digits at account creation
Description:
Payout failures caused by mistyped IBANs cost the operations team
a manual review per failure. Validate IBAN structure and check
digits when a seller saves payout details, before any payout runs.

Acceptance criteria:
- An IBAN with a wrong check digit is rejected with a field-level error naming the problem.
- Valid IBANs from DE, FR, GB and ES test sets are accepted.
- Validation happens on save, not on payout, and stored invalid values from before this change are flagged in the admin view.
Estimate: 3 story points
Priority: Medium
Assignee: Jonas Weber
Labels/components: payments
Linked work: yes
Due date: not set

---

### S3-13 — Story
Summary: New onboarding flow
Description:
We should redo onboarding at some point. Marketing has opinions.
Talk to them first.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-58 — Story
Summary: Add watermark to shared report links
Description:
Reports shared through public links have been screenshotted and
circulated outside customer organisations. Add a visible
watermark with the sharing user’s email and the date to every
page of a shared report view.

Acceptance criteria:
- Shared report views show the watermark on every page.
- The watermark does not appear in the owner’s private view.
- Printed shared reports keep the watermark.

Note: final wording of the watermark text is tbd by legal.
Estimate: 3 story points
Priority: Medium
Assignee: Priya Nair
Labels/components: reporting
Linked work: yes
Due date: not set

---

### S3-50 — Story
Summary: Spike: look into making the app faster
Description:
Performance could be better in a few places. Spend some time
looking at options and report back to the team.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: spike
Linked work: none
Due date: not set

---

### S3-51 — Story
Summary: Produce the accessibility conformance report for the checkout flow
Description:
The enterprise contract signed in October requires an
accessibility conformance report for the checkout flow against
WCAG 2.2 AA before renewal. Run the agreed audit checklist
against the production checkout, including keyboard-only and
screen-reader passes.

Deliverable: the completed conformance report in the compliance
folder, listing every checkpoint as pass, fail or not applicable,
with a remediation ticket filed for each failure.
Estimate: 5 story points
Priority: High
Assignee: Claire Dubois
Labels/components: compliance
Linked work: yes
Due date: not set

---

### S3-33 — Story
Summary: Replace the legacy reporting engine
Description:
The legacy reporting engine is unmaintained and its queries time
out on large accounts. Replace it with the new engine behind a
feature flag, report by report, keeping outputs identical.

Acceptance criteria:
- Each migrated report produces byte-identical output on the reference accounts.
- The flag can roll back a single report without a deploy.

TODO: confirm with finance which of the fourteen legacy reports are actually still used.
Estimate: 13 story points
Priority: High
Assignee: Jonas Weber
Labels/components: reporting
Linked work: yes
Due date: not set

---

### S3-27 — Story
Summary: Add dark mode to the customer portal
Description:
The customer portal is the last surface without dark mode, and
it is the most requested theme option in portal feedback. Add a
theme setting with light, dark and system options, persist it
per account, and convert the portal’s colour tokens to the
shared theme variables the rest of the product already uses.
Charts and status colours must keep their meaning in both
themes, including the red/amber/green health indicators.
Estimate: 5 story points
Priority: Low
Assignee: Tom Becker
Labels/components: frontend
Linked work: none
Due date: not set

---

### S3-47 — Story
Summary: Add a confirmation step before bulk deletion
Description:
Bulk deletion in the admin console executes immediately after
the selection, and one misclick removed two hundred records
last month. Insert a confirmation step that states the exact
number of selected records and requires typing DELETE before
the action runs.

Acceptance criteria:
- The confirmation shows the exact count of selected records.
- The delete action stays disabled until DELETE is typed correctly.
- Cancelling leaves every selected record untouched.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-31 — Story
Summary: TBD: which payment provider handles the new subscriptions
Description:
Subscriptions launch next quarter and need a payment provider
integration for recurring billing, proration and dunning.

Acceptance criteria:
- A customer can start, pause and cancel a subscription.
- Failed payments retry with dunning emails.
- Proration is applied when a plan changes mid-cycle.
Estimate: 8 story points
Priority: High
Assignee: Marta Chen
Labels/components: payments
Linked work: yes
Due date: not set

---

### S3-49 — Story
Summary: Spike: choose a queue technology for the notification service
Description:
The notification service needs a queue decision before its
build starts next sprint. Compare the three candidate queues
against our measured traffic (peak 4k messages per minute,
24-hour retention, at-least-once delivery) using the load
harness in the platform repo.

Deliverable: a decision document in the team wiki that scores
each candidate on throughput, operational cost and failure
behaviour, and recommends one with the harness results attached.
Estimate: 3 story points
Priority: Medium
Assignee: Sam Ortiz
Labels/components: spike
Linked work: yes
Due date: not set

---

### S3-06 — Story
Summary: Localise the checkout flow into French
Description:
French-speaking customers abandon checkout at twice the rate of
English-speaking ones, and the flow is the last untranslated part
of the store. Translate every checkout string into French using
the existing localisation framework and the approved glossary.

Acceptance criteria:
- Every checkout screen renders fully in French when the locale is fr-FR, with no English fallbacks.
- Prices, dates and addresses follow French formatting conventions.
- The approved glossary terms are used for payment and delivery wording.
Estimate: 5 story points
Priority: Medium
Assignee: Claire Dubois
Labels/components: i18n, storefront
Linked work: yes
Due date: 2027-02-01

---

### S3-42 — Bug
Summary: Bug: export button does nothing on the settings page
Description:
Clicking Export on the settings page has no visible effect for
some accounts. No error is shown. The export on the reports
page works. It may depend on the account’s plan, but that is
unconfirmed.
Estimate: 2 story points
Priority: Low
Assignee: Tom Becker
Labels/components: settings
Linked work: none
Due date: not set

---

### S3-15 — Story
Summary: Update the thing on the server
Description:
(empty)
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-03 — Bug
Summary: Bug: invoice PDF totals drop the tax line for credit notes
Description:
Finance reports that credit-note PDFs show a grand total that omits
the tax line, so the printed total disagrees with the ledger.

Steps to reproduce:
1. Create an invoice with at least one taxed line.
2. Issue a credit note against it.
3. Download the credit-note PDF.
Expected: the PDF lists the tax line and the grand total matches the ledger. Actual: the tax line is missing and the total is understated by the tax amount.

Acceptance criteria:
- Credit-note PDFs include the tax line with the correct amount.
- The PDF grand total equals the ledger total for the same credit note.
- Regular invoice PDFs are unchanged.
Estimate: 2 story points
Priority: High
Assignee: Marta Chen
Labels/components: billing
Linked work: yes
Due date: not set

---

### S3-09 — Story
Summary: Add keyboard shortcuts to the issue list
Description:
Power users triage hundreds of issues a day with the mouse, and
the most requested improvement in the last survey was keyboard
navigation. Add shortcuts to the issue list screen.

Acceptance criteria:
- j/k move the selection down and up; Enter opens the selected issue.
- Pressing ? opens a dialog listing every shortcut.
- Shortcuts never fire while the user is typing in a text field.
Estimate: 2 story points
Priority: Low
Assignee: Tom Becker
Labels/components: frontend
Linked work: none
Due date: not set

---

### S3-46 — Story
Summary: Show delivery estimates that account for holidays
Description:
Delivery estimates shown at checkout count calendar days, so
orders placed before long weekends promise dates the carrier
cannot meet. Compute estimates from the carrier’s working-day
calendar for the destination country, including its public
holidays.

Acceptance criteria:
- An estimate spanning a destination-country holiday excludes that day.
- Estimates match the carrier’s own quote for the reference set of addresses.
- Countries without a carrier calendar fall back to the current behaviour.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-12 — Bug
Summary: Fix the login bug
Description:
Users are complaining about login. Needs fixing ASAP.
Estimate: not set
Priority: High
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-60 — Story
Summary: Add SSO via SAML for enterprise tenants
Description:
```
As an enterprise admin, I want my team to sign in with our
identity provider so that access follows our joiner/leaver
process.
```

## Acceptance criteria

| # | Criterion |
|---|-----------|
| 1 | A tenant admin can configure SAML with metadata URL or file upload |
| 2 | Users of an enforced tenant are redirected to the IdP and cannot use passwords |
| 3 | JIT provisioning creates accounts with the default role on first login |

> Implementation note: use the existing auth service session
> handling; group mapping is handled in the follow-up ticket.
Estimate: 8 story points
Priority: High
Assignee: Ada Lovelace
Labels/components: security, enterprise
Linked work: yes
Due date: not set

---

### S3-41 — Bug
Summary: Bug: the calendar view is off by one day for some users
Description:
A handful of users see events shifted by one day in the month
view. Day and week views look right for the same events. The
reports come from different countries and nobody has found the
pattern yet.
Estimate: not set
Priority: Medium
Assignee: not set
Labels/components: calendar
Linked work: none
Due date: not set

---

### S3-25 — Story
Summary: Offer guest checkout for orders under fifty dollars
Description:
Analytics shows a third of abandoned carts belong to first-time
buyers stopped at the account-creation step. Offer guest
checkout for orders under fifty dollars: the buyer enters email
and payment only, receives the receipt by email, and can claim
the order later by verifying that email address. Fraud screening
stays enabled for guest orders, and gift cards cannot be bought
through guest checkout.
Estimate: 5 story points
Priority: High
Assignee: Claire Dubois
Labels/components: storefront
Linked work: yes
Due date: not set

---

### S3-39 — Bug
Summary: Bug: search returns outdated results
Description:
After editing an item, search keeps showing the old title for a
while. Eventually it corrects itself. Users find this confusing
and have filed duplicates of already-fixed content.
Estimate: 2 story points
Priority: Medium
Assignee: not set
Labels/components: search
Linked work: none
Due date: not set

---

### S3-29 — Story
Summary: Migrate the help centre to the new documentation platform
Description:
The help centre moves to the new documentation platform this
quarter. All 240 articles are exported and the redirects map is
drafted. The migration covers the English articles first.

Acceptance criteria:
- Every migrated article renders with its images and links intact.
- Old URLs redirect to the new article locations.
- Search on the new platform returns the migrated articles.

TBD: whether the French and German articles are in this migration or the next one.
Estimate: 8 story points
Priority: Medium
Assignee: Claire Dubois
Labels/components: docs
Linked work: yes
Due date: not set

---

### S3-08 — Bug
Summary: Bug: password reset link expires immediately for Safari users
Description:
Support has confirmed reports from Safari users that password
reset links report themselves expired the first time they are
opened, while the same flow works in Chrome.

Steps to reproduce:
1. Request a password reset for a test account.
2. Open the emailed link in Safari 17 on macOS.
3. Observe the response.
Expected: the reset form opens and accepts a new password. Actual: the page states the link has expired, on first use, every time.

Acceptance criteria:
- A first-use reset link opened in Safari 17 shows the reset form.
- Links still expire after thirty minutes and after one successful use.
- Chrome and Firefox behaviour is unchanged.
Estimate: 2 story points
Priority: High
Assignee: Nina Petrova
Labels/components: accounts
Linked work: yes
Due date: not set

---

### S3-14 — Story
Summary: Investigate caching options
Description:
Caching might help with the load. Someone should look into it.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-28 — Story
Summary: Throttle password-reset requests per account and IP
Description:
An automated run last week requested thousands of password
resets against a handful of accounts, flooding inboxes and our
mail quota. Add throttling to the reset endpoint: at most three
requests per account per hour and ten per IP address per hour,
with the same generic response either way so the endpoint does
not reveal whether an account exists. Log throttled attempts
with the account and IP for the security review dashboard.
Estimate: 3 story points
Priority: High
Assignee: Ada Lovelace
Labels/components: security
Linked work: yes
Due date: not set

---

### S3-19 — Story
Summary: Handle errors better
Description:
Error handling is inconsistent. Standardise it.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-43 — Story
Summary: Add expiry warnings for API keys
Description:
API keys expire silently today and integrations break without
warning. Email the key’s owner thirty, seven and one day
before a key expires, and show a banner in the key list for
keys expiring within seven days.

Acceptance criteria:
- Owners receive the three scheduled warnings for each expiring key.
- Keys without an expiry date never trigger warnings.
- The banner lists exactly the keys expiring within seven days.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-37 — Bug
Summary: Bug: totals are wrong in the monthly report
Description:
The monthly revenue report shows totals that do not match the
dashboard. It has been noticed a few times, mostly near month
end. Finance needs this fixed before the next close.
Estimate: 3 story points
Priority: High
Assignee: Marta Chen
Labels/components: reporting
Linked work: none
Due date: not set

---

### S3-56 — Story
Summary: Passwort-Ablauf für Dienstkonten einführen
Description:
Dienstkonten behalten ihre Passwörter derzeit unbegrenzt, was im
letzten Sicherheitsaudit beanstandet wurde. Führen Sie einen
Ablauf nach 90 Tagen mit automatischer Rotation ein.

Akzeptanzkriterien:
- Konten werden 14 Tage vor Ablauf benachrichtigt.
- Die Rotation erfolgt ohne Ausfallzeit für laufende Integrationen.
- Fehlgeschlagene Rotationen lösen einen Alarm beim Betriebsteam aus.
Estimate: 5 story points
Priority: High
Assignee: Jonas Weber
Labels/components: security
Linked work: yes
Due date: not set

---

### S3-07 — Story
Summary: Archive audit events older than two years to cold storage
Description:
The audit events table holds seven years of rows and its indexes
no longer fit comfortably in memory, slowing every audit query.
Move events older than two years to the cold-storage bucket in a
nightly job, keeping them retrievable through the existing API.

Acceptance criteria:
- The nightly job archives events older than two years and deletes them from the hot table only after the archive write is verified.
- Archived events remain retrievable through the audit API with the same response shape.
- A failed archive run alerts the operations channel and deletes nothing.
Estimate: 5 story points
Priority: Low
Assignee: Sam Ortiz
Labels/components: platform
Linked work: yes
Due date: not set

---

### S3-32 — Story
Summary: Introduce a free tier for the analytics product
Description:
A free tier should let small teams try analytics before buying.
The tier includes one project, thirty days of history and the
standard dashboards. Upgrade prompts appear when limits are hit.

Acceptance criteria:
- A free workspace can create one project and invite up to three members.
- History older than thirty days is hidden behind the upgrade prompt.
- Upgrading converts the workspace without losing data.

Open question: the exact event-volume cap for the free tier is still TBD.
Estimate: 5 story points
Priority: Medium
Assignee: Sam Ortiz
Labels/components: analytics
Linked work: yes
Due date: not set

---

### S3-45 — Story
Summary: Let users download their data as a single archive
Description:
Privacy requests for a full copy of personal data are assembled
by hand from four admin screens. Add a self-service export that
builds one archive containing the user’s profile, orders,
messages and uploaded files, and emails a download link when it
is ready.

Acceptance criteria:
- The archive contains the four data sets in documented formats.
- The download link expires after forty-eight hours.
- Requesting a second export while one is running returns the in-progress status instead of starting a duplicate.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-20 — Story
Summary: SSO support
Description:
Enterprise customers keep asking for SSO. Add it.
Estimate: not set
Priority: High
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-04 — Story
Summary: Compress uploaded images before storage
Description:
Profile and listing photos are stored at full camera resolution,
which is driving storage cost and slow page loads on image-heavy
screens. Compress uploads on the server before they are stored.

Acceptance criteria:
- JPEG and PNG uploads over 500 KB are stored at most 1600px on the long edge.
- Stored files keep the original orientation from EXIF data.
- Images at or under 500 KB are stored byte-identical.
- A failed compression leaves the upload rejected with a clear error, never a corrupt file.
Estimate: 3 story points
Priority: Medium
Assignee: Jonas Weber
Labels/components: media
Linked work: none
Due date: not set

---

### S3-48 — Story
Summary: Translate notification emails into German
Description:
German customers receive all notification emails in English
although the product interface is fully translated. Translate
the twelve notification templates into German using the
approved glossary, and send each user the language set on
their account.

Acceptance criteria:
- All twelve templates render in German for accounts set to German, with no English fragments.
- Placeholders such as names, dates and amounts are localised correctly.
- Accounts without a language setting keep receiving English.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-16 — Story
Summary: Mobile app parity
Description:
The mobile app should do everything the web app does. Scope to be
defined in the planning meeting.
Estimate: not set
Priority: Medium
Assignee: not set
Labels/components: mobile
Linked work: none
Due date: not set

---

### S3-53 — Story
Summary: Draft the incident-response runbook for payment outages
Description:
The last payment outage took forty minutes to escalate because
nobody on call could find the agreed procedure. Draft the
runbook with the payments team: detection signals, the first
five diagnostic steps, escalation contacts, and the customer
communication templates.

Deliverable: the runbook published in the operations wiki and
walked through once in a tabletop exercise with the on-call
rotation, with corrections from the exercise applied.
Estimate: 3 story points
Priority: High
Assignee: Nina Petrova
Labels/components: operations
Linked work: yes
Due date: not set

---

### S3-21 — Story
Summary: Stream large file downloads instead of loading them into memory
Description:
Downloading a file larger than a few hundred megabytes currently
loads the whole object into memory on the app server, and two
simultaneous large downloads have already exhausted the heap once
this month. Change the download path to stream the object from
storage to the response in fixed-size chunks, keeping the existing
signed-URL authorisation checks exactly as they are and preserving
the current behaviour for range requests from the media player.
Estimate: 5 story points
Priority: High
Assignee: Sam Ortiz
Labels/components: platform
Linked work: yes
Due date: not set

---

### S3-05 — Story
Summary: Add a read-only API token scope
Description:
Integration partners who only need to read data currently receive
full-access tokens, which violates least-privilege expectations in
two enterprise security reviews. Add a read-only token scope.

Acceptance criteria:
- A read-only token succeeds on all GET endpoints and receives 403 on every write endpoint.
- Existing full-access tokens behave exactly as before.
- The token management screen shows the scope of each token.
Estimate: 3 story points
Priority: High
Assignee: Ada Lovelace
Labels/components: api, security
Linked work: yes
Due date: not set

---

### S3-57 — Bug
Summary: URGENT: FIX THE EXPORT!!!
Description:
*** THE EXPORT IS BROKEN ***

Steps: click export. Expected: a file downloads. Actual: NOTHING
HAPPENS AT ALL. This is costing us EVERY DAY. See the attached
screenshot (not attached). Probably a permissions thing??

FIX THIS BEFORE ANYTHING ELSE.
Estimate: not set
Priority: High
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-22 — Story
Summary: Add a trash bin with thirty-day restore for deleted projects
Description:
Project deletion is permanent today, and support has recovered
accidentally deleted projects from database backups four times
this quarter. Introduce a trash bin: deleting a project moves it
to the trash with its issues, comments and attachments intact,
where the owner can restore it within thirty days. After thirty
days a nightly job removes the data permanently. The project
list gains a Trash view visible to project owners and admins.
Estimate: 8 story points
Priority: Medium
Assignee: Priya Nair
Labels/components: projects
Linked work: yes
Due date: not set

---

### S3-34 — Story
Summary: Add appointment reminders by SMS
Description:
Clinics using the scheduling product report no-show rates near
twenty percent. Add SMS reminders sent twenty-four hours and
two hours before each appointment, in the patient’s language.

Acceptance criteria:
- Both reminders are sent for appointments booked at least a day ahead.
- Patients can opt out by replying STOP.
- Reminder text uses the clinic’s name and the appointment time in the clinic’s timezone.

TBD: whether the two-hour reminder applies to virtual appointments as well.
Estimate: 5 story points
Priority: Medium
Assignee: Nina Petrova
Labels/components: scheduling
Linked work: yes
Due date: not set

---

### S3-38 — Bug
Summary: Bug: app crashes when opening some attachments
Description:
Several users report the mobile app closes unexpectedly when
they open attachments in messages. Not every attachment does
it. Crash reports are enabled but nobody has reviewed them yet.
Estimate: not set
Priority: High
Assignee: Nina Petrova
Labels/components: mobile
Linked work: none
Due date: not set

---

### S3-24 — Story
Summary: Split the monolithic orders table by year
Description:
The orders table now holds nine years of rows and routine
maintenance such as index rebuilds takes hours. Partition the
table by order year, move historical years to the archive
cluster, and keep the current and previous year on the primary.
Application queries span at most two years by design, so the
data-access layer needs a routing rule that directs each query
to the right partition and merges results for two-year spans.
Estimate: 8 story points
Priority: Low
Assignee: Jonas Weber
Labels/components: database
Linked work: yes
Due date: not set

---

### S3-40 — Bug
Summary: Bug: emails sometimes arrive twice
Description:
Some customers receive duplicate notification emails. It does
not happen for every notification and support cannot reproduce
it on demand. The mail provider confirms the messages leave our
system twice in the cases they checked.
Estimate: 3 story points
Priority: Medium
Assignee: Sam Ortiz
Labels/components: email
Linked work: yes
Due date: not set

---

### S3-26 — Story
Summary: Record consent timestamps for marketing emails
Description:
Our email provider now requires proof of when each subscriber
consented to marketing mail, and our records only store a
boolean flag. Extend the subscriber record with the consent
timestamp, the capture source and the wording version shown at
signup. Backfill existing subscribers with the account creation
date marked as an estimate, and expose the fields in the
subscriber export used by the compliance team.
Estimate: 3 story points
Priority: Medium
Assignee: Marta Chen
Labels/components: compliance, email
Linked work: yes
Due date: not set

---

### S3-59 — Story
Summary: Permitir la exportación programada de informes
Description:
Los responsables de tienda quieren recibir el informe de ventas
cada lunes sin tener que entrar en la aplicación. Permitir la
exportación programada de informes a correo electrónico.

Criterios de aceptación:
- El informe se envía cada lunes a las 8:00 en la zona horaria de la tienda.
- El archivo adjunto coincide con el informe visible en la aplicación.
- La programación puede desactivarse en cualquier momento.

Pendiente: decidir si el formato será CSV o Excel.
Estimate: 5 story points
Priority: Medium
Assignee: Marta Chen
Labels/components: reporting
Linked work: yes
Due date: not set

---

### S3-18 — Story
Summary: Reports revamp
Description:
The reports section needs a revamp. Stakeholders want better
reports. Details to follow after the workshop.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-02 — Story
Summary: Show stock levels on the product page
Description:
Customers order items that are already out of stock because the
product page gives no availability signal until checkout fails.
Display the warehouse stock state on the product page, refreshed
whenever the inventory service publishes a change.

Acceptance criteria:
- The page shows In stock, Low stock (fewer than 5), or Out of stock accurately against the inventory service.
- An out-of-stock product disables the buy button and offers a notify-me signup.
- Stock state updates within one minute of an inventory change without a page reload.
Estimate: 3 story points
Priority: Medium
Assignee: Tom Becker
Labels/components: storefront
Linked work: yes
Due date: not set

---

### S3-30 — Story
Summary: Add team workspaces to the project list
Description:
Customers organise projects by team informally with name
prefixes. Add real team workspaces: a project belongs to one
workspace, the project list filters by workspace, and workspace
admins manage membership.

Acceptance criteria:
- Creating a workspace makes the creator its admin.
- The project list filters by the selected workspace.
- Moving a project between workspaces requires admin rights on both.

TODO: decide whether guests can be members of a workspace or only full members.
Estimate: 8 story points
Priority: High
Assignee: Priya Nair
Labels/components: projects
Linked work: yes
Due date: not set

---

### S3-44 — Bug
Summary: Bug: rounding differs between cart and invoice for multi-currency orders
Description:
For orders paid in a currency different from the store currency,
the cart rounds per line while the invoice rounds on the total,
so the two documents can disagree by a cent.

Steps to reproduce:
1. Set the store currency to EUR and the payment currency to USD.
2. Add three items priced 3.33 EUR each to the cart.
3. Complete checkout and compare the cart total with the invoice total.
Expected: both totals agree. Actual: the invoice total is one cent higher than the cart total.

Acceptance criteria:
- Cart and invoice totals agree for the reproduction case.
- Rounding follows the documented per-line rule in both documents.
- Single-currency orders are unchanged.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### S3-23 — Story
Summary: Send push notifications for mentions in comments
Description:
Users miss mentions in issue comments until their next visit,
which slows down reviews that depend on a quick answer. When a
comment mentions a user, send that user a push notification to
their registered devices through the existing notification
service. The notification opens the issue at the mentioning
comment. Users can mute notifications per project in settings,
and muted projects must not send pushes for any mention.
Estimate: 5 story points
Priority: Medium
Assignee: Nina Petrova
Labels/components: notifications
Linked work: yes
Due date: not set

---

### S3-52 — Story
Summary: Spike: evaluate build-versus-buy for address validation
Description:
Address entry errors drive a measurable share of failed
deliveries. Before anyone builds validation, evaluate the two
shortlisted vendors against an in-house rules approach using
the labelled set of ten thousand historical addresses.

Deliverable: a comparison memo stating each option’s match
rate on the labelled set, its annual cost at current volume,
and a recommendation the team can act on next sprint.
Estimate: 3 story points
Priority: Medium
Assignee: Jonas Weber
Labels/components: spike
Linked work: yes
Due date: not set

---

### S3-17 — Bug
Summary: Bug: sometimes the page does not load
Description:
Happens sometimes. Refreshing usually fixes it.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set
