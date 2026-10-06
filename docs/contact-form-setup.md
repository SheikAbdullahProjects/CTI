# Contact form → Google Sheet → email

Every submission of the **Contact** section is `POST`ed to `app/api/contact/route.ts`, which
validates it server-side and hands it to a Google Apps Script web app. The script is the whole
back half of the pipeline — it writes the Sheet row *and* sends the Gmail notification:

```
contact form  →  /api/contact  →  Apps Script web app  →  Google Sheet row
                                                       ↘  email to the team (Gmail)
```

No server, no API keys, no billing. The Sheet is the durable record and the notification is
sent from the Cloudive Gmail account, with `replyTo` set to the enquirer — so hitting **Reply**
in Gmail answers them directly.

## The files

| File | What it is |
| --- | --- |
| [`docs/apps-script/Code.gs`](apps-script/Code.gs) | The script. Copy the whole file into the Apps Script editor. |
| [`docs/apps-script/appsscript.json`](apps-script/appsscript.json) | Manifest (only needed with `clasp`; the editor UI sets the same thing) |
| [`docs/example-enquiries-sheet.csv`](example-enquiries-sheet.csv) | The example sheet — headers plus sample rows, importable into Google Sheets |
| [`scripts/test-apps-script.mjs`](../scripts/test-apps-script.mjs) | Runs `Code.gs` locally against stubbed Google APIs, so you can change it without deploying |

## Quick start

1. **Make the Sheet.** <https://sheets.new> → **File ▸ Import ▸ Upload** →
   [`docs/example-enquiries-sheet.csv`](example-enquiries-sheet.csv) → **Replace current sheet**.
   (Or skip it: the script builds the tab, headers and formatting itself on first run.)
2. **Paste the script.** In the Sheet: **Extensions ▸ Apps Script** → delete the placeholder →
   paste all of [`docs/apps-script/Code.gs`](apps-script/Code.gs).
3. **Configure it.** Edit the `CONFIG` block at the top — `notifyTo`, and `secret` (any long
   random string). Save.
4. **Verify before deploying.** Run `setupSheet`, then `sendTestEnquiry` from the function
   dropdown. You should get a row in the Sheet and an email in your inbox.
5. **Deploy and wire it up** — see *Deploy* below — then submit the real form once.

## What the sheet looks like

| # | Column | Written by | Notes |
| --- | --- | --- | --- |
| 1 | `Received` | script | `06 Oct 2026, 14:32` in `Asia/Kolkata` |
| 2 | `Name` | website | |
| 3 | `Email` | website | The notification's reply-to |
| 4 | `Company / product` | website | |
| 5 | `Needs` | website | Web & App / Digital Marketing / AI Automation / Not sure yet |
| 6 | `Budget` | website | |
| 7 | `Message` | website | The brief |
| 8 | `Email sent` | script | `Yes — 06 Oct, 14:32`, blank, or `FAILED — reason` |
| 9 | `Status` | **you** | Dropdown: New · Contacted · Quoted · Won · Lost |

Row 1 is frozen and bold; column widths and the `Status` dropdown are set by `setupSheet()`.
The website's own copy of these columns lives in `app/api/contact/route.ts` (`Enquiry`), and the
script's order lives in `COLUMNS`/`HEADERS` in `Code.gs` — if you add a column, change all three.

## How the sheet sends the Gmail

`notify_()` in `Code.gs` is the only place mail happens:

```javascript
MailApp.sendEmail({
  to: CONFIG.notifyTo,
  name: CONFIG.senderName,
  subject: 'New enquiry — ' + data.name + (data.company ? ' (' + data.company + ')' : ''),
  replyTo: data.email,        // Reply answers the enquirer, not yourself
  body: plainBody_(data, received),
  htmlBody: htmlBody_(data, received),
});
```

`MailApp` sends as **your own Google account** — no domain, no DKIM, no sending reputation to
set up. The trade-off is the quota: a free `@gmail.com` account can send roughly **100 emails a
day** through Apps Script (Workspace accounts get ~1,500). Every enquiry also has to be `to`
someone you control; `replyTo` is what routes your reply.

After the send, the script stamps the row so you can always see what happened.

## Nothing is lost if Gmail hiccups

A failed notification must never cost you a lead, so the row is written **before** the mail is
attempted, and the outcome is recorded in `Email sent`:

| Value | Meaning | What to do |
| --- | --- | --- |
| `Yes — <time>` | Delivered | Nothing |
| `FAILED — <reason>` | Row saved, mail rejected (usually the daily quota) | Run `sendPendingEmails()` |
| *(blank)* | The row predates the script, or was added by hand | Run `sendPendingEmails()` |

`sendPendingEmails()` walks the sheet and re-sends only the rows that are missing a `Yes`, then
stamps them. Run it by hand after a quota failure, or install the trigger once:

```
createHourlyTrigger()   →  runs sendPendingEmails() every hour, forever
```

That's the whole point of keeping the Sheet as the system of record: email becomes a
best-effort notification rather than a single point of failure.

## Deploy

1. **Deploy ▸ New deployment ▸** gear icon **▸ Web app**.
2. Description: `Website enquiry intake`.
3. **Execute as: Me** — so `MailApp` sends from your Gmail.
4. **Who has access: Anyone** — the form is called from your server, never from the browser;
   `CONFIG.secret` is what actually guards the endpoint.
5. **Deploy** → authorise when prompted → copy the **Web app URL** (it ends in `/exec`).

After editing the script, publish the change with **Deploy ▸ Manage deployments ▸**
pencil icon **▸ Version: New version ▸ Deploy**. The `/exec` URL never changes, so no env update
is needed.

## Point the site at it

```bash
# .env.local  (in production, add these in your host's project settings)
CONTACT_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/AKfy…/exec"
CONTACT_SHEET_WEBHOOK_SECRET="the-same-random-string"
```

Restart `npm run dev`, send a brief through the form, and check for the row + the email.

## Testing without the website

```bash
curl -s "$CONTACT_SHEET_WEBHOOK_URL"                 # health check
curl -s "$CONTACT_SHEET_WEBHOOK_URL" | head -c 200   # {"ok":true,"ready":true,…}

# a real submission, exactly as the site sends it
curl -s -X POST "$CONTACT_SHEET_WEBHOOK_URL" \
  -H 'Content-Type: application/json' \
  -d '{"secret":"the-same-random-string","submittedAt":"2026-10-06T09:00:00Z",
       "name":"Curl Test","email":"curl@example.com","company":"CLI",
       "service":"AI Automation","budget":"₹25k – ₹75k","message":"Posted by hand from curl."}'
```

The health check reports `"notify":"MISSING"` or `"secret":"MISSING"` if step 3 was skipped —
it never echoes the addresses themselves.

The quickest way to check the whole chain — health check, a real submission, and whether the row
actually landed — is the bundled checker. It reads `.env.local` on its own:

```bash
npm run check:contact
```

It prints the sheet name, row count, whether `notifyTo` and the secret are configured, writes one
test row, and reports whether Gmail accepted the notification. **Exit 0** means the row was written
*and* the email was accepted; anything else is described in plain language, including the two
usual mistakes (a private deployment, a secret mismatch). It writes one row per run, so delete the
`Endpoint Check` rows when you are done.

To verify `Code.gs` after editing it, run the bundled harness — it stubs `SpreadsheetApp`,
`MailApp`, `ContentService` and friends, then asserts the row, the columns, the reply-to, the
secret check, formula-injection handling and the catch-up mailer:

```bash
npm run test:apps-script     # 50 assertions, no Google account required
```

## What the API does with a failure

| Situation | Response | Why |
| --- | --- | --- |
| Validation fails | `422` + per-field errors | The form shows them inline |
| Honeypot `website` filled | `200`, nothing stored | Silent bot drop |
| Script unreachable | `502` + "email us directly" | The row is the system of record — never claim success without it |
| Sheet OK, mail failed | `200`, warning logged | The enquiry is safe, and `Email sent` shows `FAILED` |
| Script rejects the secret | `502` | Same as unreachable; check both copies of the secret |
| No target configured | `200`, `stored: false`, console log | Local development without secrets |

## Optional: mail from your own domain (Resend)

Leave this alone if Apps Script sends the notification. Set it only if you would rather the mail
came from `hello@cloudivetechinnovation.in` than from a Gmail address:

```bash
RESEND_API_KEY="re_…"
CONTACT_TO_EMAIL="cloudivetechinnovation@gmail.com"
CONTACT_FROM_EMAIL="Cloudive Website <hello@cloudivetechinnovation.in>"
```

Both paths can run at once — the Sheet row is still the record, and you simply get two
notifications. Configure one of them to avoid duplicate mail.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `HTTP 403` / `You need access` / an HTML body in the server log | Deployment access is not set to **Anyone** — fix it under **Deploy ▸ Manage deployments ▸** pencil **▸ Who has access**, then press **Deploy** (changing the dropdown alone changes nothing). The API and `npm run check:contact` both spell this out. |
| The form returns `502` but the Sheet *looks* fine | The endpoint was reached but answered HTML — almost always the same access setting; check the deployment URL ends in `/exec`, not `/dev` |
| `unauthorized` | `CONFIG.secret` and `CONTACT_SHEET_WEBHOOK_SECRET` differ |
| `HTTP 302` not followed | The route already follows redirects; keep `redirect: "follow"` if you edit `fetch` |
| Rows missing under load | Leave the `LockService` block in place — it serialises concurrent appends |
| `FAILED — Service invoked too many times` | Daily Gmail quota hit; `sendPendingEmails()` will catch up tomorrow, or set up Resend |
| `MISSING` in the health check | `notifyTo` or `secret` is blank in `CONFIG` |
| Row shows `'=SUM(…)` with an apostrophe | Working as intended — `safe_()` defuses spreadsheet formula injection |
| Sheet tab not found after renaming it | Match `CONFIG.sheetName` to the new tab name |

## Coming from the dwyl pattern

[`dwyl/learn-to-send-email-via-google-script-html-no-server`](https://github.com/dwyl/learn-to-send-email-via-google-script-html-no-server)
uses the same trick — a Google Sheet plus `MailApp`, no server and no API keys — but it hosts
the *form itself* in Google's HTML Service and calls `google.script.run`. That works when the
form lives in the script; here the form lives on your own domain, so the equivalent is the
deployed **web app** endpoint and a `fetch()` from `app/api/contact/route.ts`. Same Sheet, same
Gmail, same zero-cost backend, but the page stays on cloudivetechinnovation.in where the
branding, analytics and validation live.
