### C5-20 — Story
Summary: SSO for enterprise customers
Description:
Enterprise customers keep asking for single sign-on. We need to
support it to win the larger contracts this year.
Estimate: not set
Priority: High
Assignee: Priya Nair
Labels/components: enterprise
Linked work: yes
Due date: 2027-03-01

---

### C5-49 — Story
Summary: Spike: pick a queue for the notification service
Description:
The notification service needs a queue decision before its
build starts next sprint. Compare the three candidate queues
against our measured traffic (peak 4k messages per minute,
24-hour retention, at-least-once delivery) using the load
harness in the platform repo.

Deliverable:
A decision document in the team wiki that scores each candidate on
throughput, operational cost and failure behaviour, and recommends
one, with the harness results attached.
Estimate: 3 story points
Priority: Medium
Assignee: Sam Ortiz
Labels/components: spike
Linked work: yes
Due date: not set

---

### C5-21 — Story
Summary: Stream large report downloads instead of loading them into memory
Description:
Monthly compliance reports have grown past 400 MB and the export
service loads the entire file into memory before sending it,
which kills the worker on the largest tenants. Rework the
download path so the file streams to the browser in chunks: the
worker should hold no more than a small buffer at any time, the
browser progress bar should advance as chunks arrive, an
interrupted download should resume from the last confirmed
chunk when the browser supports ranges, and the generated file
must be byte-identical to the one the current path produces.
Estimate: 5 story points
Priority: High
Assignee: Jonas Weber
Labels/components: reports
Linked work: yes
Due date: 2027-02-15

---

### C5-44 — Story
Summary: Round prices the same way in the cart and at the till
Description:
The cart rounds per line and the till rounds the total, so the
two disagree by a cent on some baskets and staff override the
difference by hand. Adopt the rounding rule documented in the
pricing standard: round half up on the basket total after tax.

Acceptance criteria:
- For the fifty reference baskets in the pricing standard, cart and till totals agree exactly.
- The receipt shows the single rounding step and its result.
- Baskets taxed per line for legal reasons are listed as exceptions in the standard and keep their behaviour.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### C5-45 — Story
Summary: Import carrier holiday calendars for delivery estimates
Description:
Delivery estimates ignore carrier holidays, so December orders
promise dates the carriers cannot meet. Import the published
holiday calendars for our four carriers and count only their
working days in estimates.

Acceptance criteria:
- Estimates skip the imported holidays for each carrier, verified against the carriers’ published calendars.
- A calendar update from a carrier can be re-imported without a code change.
- Orders already placed keep the estimate they were promised.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### C5-14 — Story
Summary: Investigate caching options
Description:
Caching might help with the load we are seeing. Look into what
other teams are doing and what our options are.
Estimate: 3 story points
Priority: Low
Assignee: Omar Haddad
Labels/components: none
Linked work: none
Due date: not set

---

### C5-60 — Story
Summary: Restrict who can see salary bands in the HR export
Description:
The HR export currently includes salary bands for every role,
and anyone with export access can download it. Restrict the
salary columns to the HR operations group; everyone else gets
the export without those columns.

Acceptance criteria:
- Members of the HR operations group receive the export with salary columns.
- Other exporters receive the same export with the salary columns absent, not blanked.
- Attempts to request the columns explicitly are logged.

Note: acceptance criteria for the audit-retention period are in the attached policy document.
Estimate: 5 story points
Priority: High
Assignee: Priya Nair
Labels/components: hr, security
Linked work: yes
Due date: 2027-02-12

---

### C5-54 — Story
Summary: Spike: research the market
Description:
We should understand the market better before planning next
year. Research what competitors are doing.

Deliverable:
A report on the market.
Estimate: not set
Priority: Medium
Assignee: Omar Haddad
Labels/components: spike
Linked work: none
Due date: not set

---

### C5-35 — Story
Summary: Stack the new-member discount with loyalty pricing
Description:
Marketing wants the new-member discount to combine with loyalty
pricing during the spring campaign so returning customers get
both. Implement combined discounts at checkout.

Acceptance criteria:
- Both discounts apply to eligible baskets in one transaction.
- The receipt shows each discount as its own line.
- Whether stacking is allowed at all is still being decided with finance — this ticket assumes yes.
Estimate: 3 story points
Priority: Medium
Assignee: Sam Ortiz
Labels/components: pricing
Linked work: yes
Due date: not set

---

### C5-03 — Bug
Summary: Totals on the invoice PDF differ from the invoice screen by one cent
Description:
Finance reports that downloaded invoice PDFs occasionally show a
total one cent lower than the same invoice on screen, which breaks
their reconciliation export.

Steps to reproduce:
1. Create an invoice with three line items priced 10.10, 20.20 and 30.30, tax 20 percent.
2. Open the invoice on screen: the total reads 72.72.
3. Download the PDF: the total reads 72.71.

Expected: the PDF total equals the on-screen total for every invoice.
Actual: the PDF rounds each line before summing, the screen rounds after summing.
Occurs on roughly one invoice in twenty; amounts differ by exactly one cent.
Estimate: 2 story points
Priority: High
Assignee: Marta Chen
Labels/components: billing
Linked work: yes
Due date: 2027-01-15

---

### C5-01 — Story
Summary: Let users export their data as a single archive
Description:
Privacy regulations require that users can take their data with
them, and support currently assembles exports by hand from three
admin tools, which takes days and misses uploaded files. Build a
self-serve export that produces one archive per user on request.

Acceptance criteria:
- Requesting an export produces a ZIP containing profile data, orders and uploaded files within 15 minutes.
- The download link expires after 48 hours and works only for the requesting account.
- A second request while one is running returns the in-progress export instead of starting another.
- The user receives an email when the archive is ready.
Estimate: 8 story points
Priority: High
Assignee: Jonas Weber
Labels/components: privacy
Linked work: yes
Due date: 2027-02-01

---

### C5-57 — Bug
Summary: La exportación falla cuando el nombre del cliente lleva acentos
Description:
El informe de ventas no se genera cuando un nombre de cliente
incluye caracteres acentuados. Pasos para reproducir: crear un
cliente llamado «José Núñez», ejecutar la exportación mensual y
observar el error. Se esperaba que el archivo se generara como
con cualquier otro cliente; en su lugar la exportación se
detiene sin guardar nada. La captura del error está en el correo
de soporte del 12 de noviembre.
Estimate: 2 story points
Priority: Medium
Assignee: Marta Chen
Labels/components: reports
Linked work: yes
Due date: not set

---

### C5-05 — Story
Summary: Cap file uploads at 25 MB with a clear error
Description:
The media library accepts uploads of any size; a 900 MB video
filled the processing queue last week and blocked every other
upload for two hours. Introduce a hard limit with a message the
uploader can act on.

Acceptance criteria:
- Files up to 25 MB upload exactly as today.
- A file over 25 MB is rejected before upload starts, with an error naming the limit and the file size.
- The limit applies to drag-and-drop, the file picker and the API.
Estimate: 2 story points
Priority: Medium
Assignee: Priya Nair
Labels/components: media
Linked work: yes
Due date: not set

---

### C5-12 — Bug
Summary: Login is broken
Description:
Users are complaining that login does not work. Please fix it as
soon as possible, it is affecting customers.
Estimate: 2 story points
Priority: Highest
Assignee: Priya Nair
Labels/components: auth
Linked work: none
Due date: 2027-01-10

---

### C5-30 — Story
Summary: Add guest list import for event organisers
Description:
Organisers type guest names one by one for large events. Add a
CSV import that validates rows and reports errors before
anything is saved.

Acceptance criteria:
- A CSV of names and emails imports with per-row validation errors listed before saving.
- Duplicate emails within the file are flagged, not imported twice.
- TODO: decide whether guests imported this way also get accounts created, or stay list-only.
Estimate: 5 story points
Priority: Medium
Assignee: Omar Haddad
Labels/components: events
Linked work: yes
Due date: not set

---

### C5-06 — Task
Summary: Rotate the signing keys for the partner API
Description:
The partner API signing keys are fourteen months old and policy
requires annual rotation. Rotation must not break partner
integrations: partners verify signatures with the published key
set, so the new key must be published and trusted before the old
one is retired.

Acceptance criteria:
- The new key appears in the published key set at least 7 days before it signs anything.
- During the overlap both keys verify successfully.
- The old key is removed 30 days after the new key starts signing, and the runbook is updated with the new dates.
Estimate: 3 story points
Priority: High
Assignee: Sam Ortiz
Labels/components: security, ops
Linked work: yes
Due date: 2027-01-31

---

### C5-32 — Story
Summary: Weekly digest email for project activity
Description:
Users who do not live in the app miss comments and approvals.
Send a weekly digest summarising activity in their projects
every Monday morning.

Acceptance criteria:
- The digest lists new comments, approvals and completed items per project.
- Users with no activity that week receive nothing.
- The cap on events per project in one digest is TBD.
Estimate: 5 story points
Priority: Medium
Assignee: Aiko Tanaka
Labels/components: notifications
Linked work: yes
Due date: not set

---

### C5-08 — Bug
Summary: Search results include products deleted last month
Description:
Merchants report that deleted products still appear in storefront
search for weeks, and customers can open the product page and see
a "no longer available" notice instead of the item being gone.

Steps to reproduce:
1. In the demo store, delete the product "Trail Shoes 42".
2. Wait for the nightly index rebuild, then search the storefront for "trail shoes".
3. The deleted product appears as the second result.

Expected: deleted products disappear from search at the next index rebuild.
Actual: the product remains searchable until the index is manually rebuilt.
Reproduces every time in the demo store since the March catalog update.
Estimate: 3 story points
Priority: Medium
Assignee: Jonas Weber
Labels/components: search
Linked work: yes
Due date: not set

---

### C5-55 — Story
Summary: Permettre le suivi de commande par numéro sur la page publique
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

### C5-50 — Story
Summary: Spike: find a faster way to process uploads
Description:
Uploads are slow and the team wants ideas. Spend a few days
looking into it.

Deliverable:
Investigate uploads.
Estimate: 2 story points
Priority: Low
Assignee: Jonas Weber
Labels/components: spike
Linked work: none
Due date: not set

---

### C5-51 — Task
Summary: Verify the new backup restore actually works end to end
Description:
Backups run nightly but nobody has restored one since the
storage migration, and an untested backup is a hope, not a
backup. Restore last night’s backup into the isolated restore
environment and run the agreed verification checklist against
it: sign-in, the ten most-used reports, and file downloads.

Expected output:
A restore report in the ops wiki recording the restore duration, the
checklist result per item, and any gap found with a follow-up ticket.
Estimate: 3 story points
Priority: High
Assignee: Marta Chen
Labels/components: ops
Linked work: yes
Due date: 2027-01-29

---

### C5-27 — Story
Summary: Persist the user’s theme choice across devices
Description:
The dark-mode toggle is stored in the browser, so users set it
again on every device. Move the preference to the account: the
toggle writes to the profile, every signed-in client reads it
at start and applies it before first paint, changing it on one
device updates the others on next launch, and signed-out
visitors keep the current browser-local behaviour.
Estimate: 3 story points
Priority: Low
Assignee: Sam Ortiz
Labels/components: settings
Linked work: yes
Due date: not set

---

### C5-18 — Story
Summary: Revamp the settings area
Description:
Settings are confusing. A revamp should make them modern and
easier to use. Exact contents to be agreed in the design review.
Estimate: 5 story points
Priority: Medium
Assignee: Marta Chen
Labels/components: settings
Linked work: yes
Due date: not set

---

### C5-07 — Story
Summary: Show the delivery estimate on the order confirmation page
Description:
Customers contact support to ask when their order will arrive
even though the carrier already returns an estimate at label
creation. Show that estimate on the confirmation page so the
answer is visible without a support ticket.

Acceptance criteria:
- The confirmation page shows the carrier estimate as a date range when one exists.
- When no estimate exists, the page shows the standard 3–5 working days text.
- The estimate shown matches the one in the shipping email for the same order.
Estimate: 2 story points
Priority: Low
Assignee: Claire Dubois
Labels/components: checkout
Linked work: yes
Due date: not set

---

### C5-17 — Bug
Summary: Something is wrong with checkout
Description:
A customer emailed that something went wrong at checkout
yesterday. No order number, no screenshot. Support could not find
anything in the logs under their account.
Estimate: not set
Priority: High
Assignee: Aiko Tanaka
Labels/components: checkout
Linked work: none
Due date: 2027-01-12

---

### C5-02 — Story
Summary: Add a low-stock warning to the warehouse picking list
Description:
Pickers discover empty shelves mid-round and have to restart the
picking list, which delays same-day dispatch. The picking list
should flag any line whose available stock covers less than the
ordered quantity before the round starts.

Acceptance criteria:
- A line with insufficient stock shows a warning badge with the available quantity before the round starts.
- Lines with sufficient stock show no badge.
- The badge count in the round header equals the number of flagged lines.
Estimate: 3 story points
Priority: Medium
Assignee: Aiko Tanaka
Labels/components: warehouse
Linked work: yes
Due date: not set

---

### C5-40 — Bug
Summary: Notifications arrive twice for some users
Description:
Some users get duplicate push notifications for the same event.
We have not identified which events, devices or app versions
are affected, and it does not happen for everyone.
Estimate: 3 story points
Priority: Medium
Assignee: Aiko Tanaka
Labels/components: notifications
Linked work: yes
Due date: not set

---

### C5-46 — Story
Summary: Accept the documented spreadsheet formats for bulk import
Description:
The bulk importer rejects two of the spreadsheet formats the
user guide promises, and customers convert files by hand. Teach
the importer to read every format listed in the guide’s import
chapter.

Acceptance criteria:
- Each format in the guide’s import chapter imports the reference file with identical rows.
- A file in an unlisted format fails with an error naming the supported formats.
- Imports over ten thousand rows show progress and can be cancelled.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### C5-16 — Story
Summary: Mobile parity for the dashboard
Description:
The dashboard should work on mobile the same way it works on
desktop. Bring the mobile experience up to parity this quarter.
Estimate: 8 story points
Priority: Medium
Assignee: Jonas Weber
Labels/components: mobile
Linked work: yes
Due date: not set

---

### C5-37 — Bug
Summary: App crashes sometimes when saving a draft
Description:
A few users have reported the app closing while they save a
draft. It does not happen every time and we have no crash IDs
yet. Please investigate and fix.
Estimate: 3 story points
Priority: High
Assignee: Jonas Weber
Labels/components: mobile
Linked work: none
Due date: 2027-01-18

---

### C5-11 — Story
Summary: Make the app faster
Description:
Performance could be better in a few places. Spend some time on
it and see what can be improved before the next release.
Estimate: 5 story points
Priority: Medium
Assignee: Sam Ortiz
Labels/components: performance
Linked work: yes
Due date: not set

---

### C5-31 — Story
Summary: Offer a paid plan for the API
Description:
Heavy API users have outgrown the free tier and two have asked
to pay for higher limits. Introduce a paid API plan with its own
rate limits, billed monthly through the existing checkout.

Acceptance criteria:
- A paid plan exists with higher published limits, purchasable through checkout.
- Upgrading and downgrading take effect at the next billing cycle.
- The payment provider for the new plan is TBD — the current one may not support the required billing model.
Estimate: 8 story points
Priority: High
Assignee: Marta Chen
Labels/components: api, billing
Linked work: yes
Due date: 2027-03-05

---

### C5-52 — Story
Summary: Spike: evaluate fraud-screening vendors for checkout
Description:
Chargebacks doubled this year and manual review cannot keep
up. Evaluate the three shortlisted fraud-screening vendors
against the labelled set of last year’s orders held by the
payments team.

Deliverable:
A comparison memo scoring each vendor on detection rate and false
declines over the labelled order set, with per-order pricing at our
volume and a recommendation.
Estimate: 5 story points
Priority: Medium
Assignee: Priya Nair
Labels/components: spike, payments
Linked work: yes
Due date: not set

---

### C5-23 — Story
Summary: Notify drivers when a pickup address changes
Description:
Dispatchers edit pickup addresses after a driver has been
assigned, and drivers keep arriving at the old address. When an
assigned job’s pickup address changes, the driver should get a
push notification with the new address before they start the
trip, the job card in their app should show the updated address
highlighted until they acknowledge it, and if the driver is
already en route the dispatcher should be warned that the
driver may not have seen the change yet.
Estimate: 5 story points
Priority: High
Assignee: Omar Haddad
Labels/components: dispatch
Linked work: yes
Due date: 2027-01-25

---

### C5-28 — Story
Summary: Compress images on upload to the help centre
Description:
Support articles carry screenshots straight from contributors’
machines, often 8 MB PNGs, and article pages are slow on mobile
connections. On upload, images should be re-encoded to a web
format with a maximum width of 1600 pixels while keeping text in
screenshots legible, the original file should be retained in
storage for editors, and animated images should pass through
untouched so tutorials keep working.
Estimate: 5 story points
Priority: Medium
Assignee: Jonas Weber
Labels/components: content
Linked work: yes
Due date: not set

---

### C5-15 — Story
Summary: Update the thing from the meeting
Description:
(empty)
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### C5-59 — Story
Summary: Add SSO via the identity provider our enterprise tier already uses
Description:
```
As an enterprise admin, I want my team to sign in with our
identity provider so that access follows our joiner/leaver
process.
```

The provider is the one named in the enterprise contract pack.
Assertions must carry email, name and groups; accounts are
provisioned on first sign-in and deactivated when the provider
reports a leaver.

Acceptance criteria:
- An admin can configure the provider from the enterprise settings with the metadata URL.
- Users from a configured domain are redirected to the provider and signed in on return.
- A user removed at the provider loses access at the next sign-in check.
Estimate: 8 story points
Priority: High
Assignee: Sam Ortiz
Labels/components: enterprise, sso
Linked work: yes
Due date: 2027-02-28

---

### C5-42 — Bug
Summary: Calendar sync drops events occasionally
Description:
Two executives missed meetings that were on their calendars.
The events exist in the source system but never appeared after
sync. Which events and which sync runs are unknown.
Estimate: 5 story points
Priority: High
Assignee: Priya Nair
Labels/components: calendar
Linked work: yes
Due date: 2027-01-22

---

### C5-25 — Story
Summary: Let guests check out with an email only
Description:
Requiring an account before purchase is our largest checkout
drop-off. Add a guest checkout: the buyer enters an email, pays,
and receives the receipt and download links by email; the order
is attached to that email so support can find it, and if the
buyer later creates an account with the same email the guest
orders appear in their history automatically.
Estimate: 5 story points
Priority: Medium
Assignee: Aiko Tanaka
Labels/components: checkout
Linked work: yes
Due date: not set

---

### C5-36 — Story
Summary: Stand up a sandbox environment for partner integrations
Description:
Partners currently test against production with test accounts,
which pollutes real data. Build a sandbox that mirrors the
production API with synthetic data so partners can integrate
safely.

Acceptance criteria:
- The sandbox serves the production API surface with synthetic data and no real customer records.
- Partner keys issued for the sandbox do not work against production, and vice versa.
- TODO: pick the subdomain and name the team that owns sandbox support after launch.
Estimate: 8 story points
Priority: Medium
Assignee: Marta Chen
Labels/components: api
Linked work: yes
Due date: not set

---

### C5-38 — Bug
Summary: Attachments fail on some emails
Description:
Support has three tickets this month where an email attachment
did not arrive. We do not know which file types or sizes are
involved, and the senders used different mail clients.
Estimate: 2 story points
Priority: Medium
Assignee: Claire Dubois
Labels/components: email
Linked work: yes
Due date: not set

---

### C5-09 — Story
Summary: Add bulk select to the photo library
Description:
Deleting a photoshoot one picture at a time takes hundreds of
clicks; photographers currently script around the UI. Add a bulk
selection mode to the library grid so common actions apply to a
selection at once.

Acceptance criteria:
- A checkbox appears on each thumbnail in selection mode; shift-click selects a range.
- Delete and move-to-album act on the whole selection after one confirmation showing the count.
- Leaving selection mode clears the selection without applying anything.
Estimate: 5 story points
Priority: Medium
Assignee: Aiko Tanaka
Labels/components: media
Linked work: yes
Due date: not set

---

### C5-10 — Story
Summary: Log an audit entry whenever a role changes
Description:
Compliance asked who granted an admin role in March and nobody
could answer: role changes are not recorded anywhere. Add an
audit entry for every role grant and revocation so the question
is answerable from the log alone.

Acceptance criteria:
- Granting or revoking any role writes an entry with actor, account, role and timestamp.
- Entries are visible in the admin audit view, filterable by account.
- Audit entries cannot be edited or deleted from the admin UI.
Estimate: 3 story points
Priority: High
Assignee: Marta Chen
Labels/components: compliance
Linked work: yes
Due date: 2027-02-10

---

### C5-34 — Story
Summary: Add video visits to the appointment system
Description:
Clinics want to offer remote follow-ups. Add a video option to
appointment booking: the patient books as usual and both sides
join from the appointment page at the scheduled time.

Acceptance criteria:
- Video appointments can be booked for the follow-up types that clinics enable.
- Both parties join from a link in the appointment, with no extra account.
- TBD: whether recordings are stored, and if so where and for how long.
Estimate: 8 story points
Priority: Medium
Assignee: Priya Nair
Labels/components: appointments
Linked work: yes
Due date: not set

---

### C5-39 — Bug
Summary: Search feels slow lately
Description:
Several people have said search takes a while to come back
since last month. No measurements yet; it may be certain query
types or certain times of day.
Estimate: 2 story points
Priority: Medium
Assignee: Omar Haddad
Labels/components: search
Linked work: yes
Due date: not set

---

### C5-29 — Story
Summary: Translate the checkout flow into French and German
Description:
Checkout abandonment in France and Germany runs twice the UK
rate and the funnel is English-only. Translate the full checkout
funnel — cart, payment, confirmation and error messages — into
French and German.

Acceptance criteria:
- Every checkout string is translated, including validation and payment errors.
- Prices, taxes and addresses keep their local formats.
- TBD: whether the help-centre articles linked from checkout are in scope for this ticket or a follow-up.
Estimate: 8 story points
Priority: High
Assignee: Claire Dubois
Labels/components: i18n
Linked work: yes
Due date: 2027-02-20

---

### C5-04 — Story
Summary: Send a reminder email 24 hours before a booked appointment
Description:
No-shows cost the clinics eleven percent of booked slots. The
booking system already sends a confirmation at booking time; add
a reminder one day before the appointment so patients can cancel
in time for the slot to be reused.

Acceptance criteria:
- A reminder is sent 24 hours before the appointment start, to the booking email address.
- Cancelled or rescheduled appointments do not receive the reminder for the old time.
- The reminder contains the appointment time, location and a cancellation link.
- Patients who opted out of email receive no reminder.
Estimate: 5 story points
Priority: Medium
Assignee: Omar Haddad
Labels/components: notifications
Linked work: yes
Due date: not set

---

### C5-24 — Story
Summary: Partition the events table by month
Description:
The events table holds 900 million rows and retention deletes
now lock it for minutes. Convert it to monthly partitions: new
events land in the current month’s partition, queries that
specify a date range touch only the relevant partitions,
dropping a month older than the retention window becomes a
metadata operation, and the existing indexes and the analytics
views keep working unchanged for readers.
Estimate: 8 story points
Priority: Medium
Assignee: Marta Chen
Labels/components: database
Linked work: yes
Due date: not set

---

### C5-41 — Bug
Summary: Printed labels are cut off on the right side
Description:
The warehouse says shipping labels print with the right edge
missing. It might be one printer model or the new label stock;
nobody has checked which printers are affected or kept a bad
label as an example.
Estimate: 2 story points
Priority: Medium
Assignee: Marta Chen
Labels/components: warehouse
Linked work: none
Due date: not set

---

### C5-47 — Story
Summary: Make the delete key work the same in every list view
Description:
Keyboard users report that Delete removes an item in some list
views, does nothing in others, and in one view deletes without
asking. Unify the behaviour: Delete asks for confirmation and
then removes the focused item, everywhere.

Acceptance criteria:
- In every list view, Delete on a focused item opens the same confirmation dialog.
- Confirming removes the item and moves focus to the next one; cancelling changes nothing.
- Read-only views show the key as disabled instead of ignoring it silently.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### C5-56 — Story
Summary: Dienstkonten-Passwörter automatisch rotieren
Description:
Dienstkonten behalten ihre Passwörter derzeit unbegrenzt, was im
letzten Audit als Risiko festgestellt wurde. Die Passwörter der
Dienstkonten sollen alle 90 Tage automatisch rotiert werden,
ohne dass laufende Dienste ausfallen.

Akzeptanzkriterien:
- Die Rotation läuft alle 90 Tage für jedes Dienstkonto und protokolliert jeden Wechsel.
- Ein fehlgeschlagener Wechsel meldet sich beim Bereitschaftsteam und lässt das alte Passwort aktiv.
- Ausgenommen sind nur die im Sicherheitsregister aufgeführten Konten.
Estimate: 5 story points
Priority: High
Assignee: Jonas Weber
Labels/components: security
Linked work: yes
Due date: 2027-02-05

---

### C5-53 — Story
Summary: Spike: design the churn early-warning signals
Description:
Customer success learns about churn risk from cancellation
emails. Work with the two named account managers to define the
signals that predict churn in our usage data, using the steps
and contacts listed in the retention playbook.

Deliverable:
A signal catalogue in the team wiki: each proposed signal with its
definition, the data source that proves it, the threshold that
triggers an alert, and the playbook step the alert feeds.
Estimate: 5 story points
Priority: Medium
Assignee: Claire Dubois
Labels/components: spike
Linked work: yes
Due date: not set

---

### C5-33 — Story
Summary: Migrate the reports finance actually uses to the new warehouse
Description:
The old warehouse is being retired at quarter end. Move the
financial reporting to the new warehouse so month-end close
keeps working.

Acceptance criteria:
- Every report used in the last two closes runs on the new warehouse with identical totals.
- The old warehouse tables are dropped at quarter end.
- Which reports are actually used is to be confirmed with finance — the inventory in the wiki is a year old.
Estimate: 8 story points
Priority: High
Assignee: Jonas Weber
Labels/components: data
Linked work: yes
Due date: 2027-03-31

---

### C5-26 — Story
Summary: Add the missing VAT number field to the billing profile
Description:
EU business customers cannot get compliant invoices because the
billing profile has nowhere to store a VAT number. Add the
field to the profile form with format validation per country,
show it on generated invoices exactly as entered, and backfill
the values finance already holds in the spreadsheet for the
forty affected accounts so their next invoices are correct
without anyone re-typing them.
Estimate: 3 story points
Priority: Medium
Assignee: Priya Nair
Labels/components: billing
Linked work: yes
Due date: not set

---

### C5-43 — Story
Summary: Email a receipt automatically after every purchase
Description:
Buyers ask support for receipts that should simply arrive on
their own. After every successful purchase, email the buyer a
receipt automatically.

Acceptance criteria:
- The receipt email is sent within five minutes of purchase, to the buyer’s email.
- It lists items, quantities, taxes and the total, matching the order record.
- Refunded purchases send a corrected receipt marked as a refund.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### C5-19 — Story
Summary: Fix the flaky tests
Description:
Some tests fail intermittently in CI and people have started
ignoring red builds. Make the suite trustworthy again.
Estimate: 3 story points
Priority: Medium
Assignee: Sam Ortiz
Labels/components: ci
Linked work: yes
Due date: not set

---

### C5-22 — Story
Summary: Keep deleted accounts recoverable for 30 days
Description:
Today, deleting an account erases everything immediately, and
support cannot help the steady trickle of users who deleted the
wrong account. Change deletion to a soft delete: the account
disappears from sign-in and from every other user’s view at
once, the owner can restore it within 30 days by signing in and
confirming, and after 30 days the data is permanently erased by
the nightly job. Billing records are kept for the statutory
period regardless, and a restored account comes back with its
projects, files and settings exactly as they were.
Estimate: 8 story points
Priority: Medium
Assignee: Claire Dubois
Labels/components: accounts
Linked work: yes
Due date: not set

---

### C5-13 — Story
Summary: New onboarding flow
Description:
We should redo onboarding. The design team will run a workshop
next month and share the outcomes afterwards; this ticket tracks
the work once the direction is clear.
Estimate: not set
Priority: Medium
Assignee: Claire Dubois
Labels/components: onboarding
Linked work: yes
Due date: not set

---

### C5-48 — Story
Summary: Rewrite the twelve onboarding email templates in the new voice
Description:
The onboarding emails predate the brand refresh and contradict
the current product names. Rewrite the twelve templates listed
in the content inventory, applying the published style guide
and the approved glossary, so a new user hears one voice from
signup to the day-seven check-in.

Acceptance criteria:
- All twelve inventoried templates are replaced, with no template still using a retired product name.
- Each template passes the style guide’s checklist, recorded in the inventory.
- Links and placeholders in every template resolve in the staging send.
Estimate: not set
Priority: not set
Assignee: not set
Labels/components: none
Linked work: none
Due date: not set

---

### C5-58 — Story
Summary: Usar la marca de agua aprobada en los documentos compartidos
Description:
Los documentos compartidos fuera de la empresa deben llevar la
marca de agua aprobada por el departamento legal para poder
rastrear su origen.

Criterios de aceptación:
- Cada documento compartido externamente muestra la marca de agua en todas sus páginas.
- El texto exacto de la marca de agua está pendiente: legal debe enviar la redacción final.
Estimate: 3 story points
Priority: Medium
Assignee: Aiko Tanaka
Labels/components: documents
Linked work: yes
Due date: not set
