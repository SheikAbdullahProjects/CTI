/**
 * Cloudive Tech Innovation — website enquiry intake.
 *
 * Paste this file into the Apps Script editor attached to your Google Sheet
 * (Extensions ▸ Apps Script), then deploy it as a web app. The website POSTs
 * each contact-form submission here; this script writes the row and sends the
 * Gmail notification.
 *
 *     contact form → /api/contact → this script → Sheet row ↘ email to the team
 *
 * Run these from the editor (the function dropdown ▸ Run):
 *
 *   setupSheet()          builds/repairs the Enquiries tab: headers, formatting,
 *                         Status dropdown. Safe to run any time.
 *   sendTestEnquiry()     simulates a website submission end to end.
 *   sendPendingEmails()   re-sends notifications for rows the webhook could not
 *                         mail (a mail outage must never lose an enquiry).
 *   createHourlyTrigger() installs an hourly trigger that runs sendPendingEmails().
 *
 * Setup guide: docs/contact-form-setup.md
 */

// ---------------------------------------------------------------------------
// Configuration — the only block you need to edit.
// ---------------------------------------------------------------------------
const CONFIG = {
  /** Tab that receives the rows. Created if it does not exist. */
  sheetName: 'Enquiries',
  /** Where notifications go. Comma-separate for several people. */
  notifyTo: 'cloudivetechinnovation@gmail.com',
  /**
   * Shared secret. Paste the same long random string into the site's
   * CONTACT_SHEET_WEBHOOK_SECRET. Leave empty to disable the check (not advised:
   * without it, anyone who finds the /exec URL can write rows into your Sheet).
   */
  secret: '',
  timeZone: 'Asia/Kolkata',
  /** Shown as the sender name in Gmail. */
  senderName: 'Cloudive Tech Innovation website',
};

/** Column positions, 1-based. Keep in sync with HEADERS. */
const COLUMNS = {
  received: 1,
  name: 2,
  email: 3,
  company: 4,
  service: 5,
  budget: 6,
  message: 7,
  notified: 8,
  status: 9,
};

const HEADERS = [
  'Received',
  'Name',
  'Email',
  'Company / product',
  'Needs',
  'Budget',
  'Message',
  'Email sent',
  'Status',
];

const STATUS_OPTIONS = ['New', 'Contacted', 'Quoted', 'Won', 'Lost'];

// ---------------------------------------------------------------------------
// Web app entry points
// ---------------------------------------------------------------------------

/** The website POSTs here. Always answers JSON, never throws. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) {
    return respond_({ ok: false, error: 'busy — try again' });
  }

  try {
    const data = parseRequest_(e);

    if (CONFIG.secret && data.secret !== CONFIG.secret) {
      return respond_({ ok: false, error: 'unauthorized' });
    }

    const missing = ['name', 'email', 'message'].filter(function (key) {
      return !data[key];
    });
    if (missing.length) {
      return respond_({ ok: false, error: 'missing fields: ' + missing.join(', ') });
    }

    const sheet = sheet_();
    const received = formatReceived_(data.submittedAt);

    sheet.appendRow([
      received,
      safe_(data.name),
      safe_(data.email),
      safe_(data.company || ''),
      safe_(data.service || ''),
      safe_(data.budget || ''),
      safe_(data.message),
      '', // Email sent — filled in below
      'New',
    ]);

    const rowIndex = sheet.getLastRow();
    const mailed = notify_(sheet, rowIndex, received, data);

    return respond_({ ok: true, row: rowIndex, emailed: mailed.ok });
  } catch (err) {
    return respond_({ ok: false, error: message_(err) });
  } finally {
    lock.releaseLock();
  }
}

/** GET is a health check:  curl "$CONTACT_SHEET_WEBHOOK_URL"  */
function doGet() {
  const sheet = sheet_();
  return respond_({
    ok: true,
    ready: true,
    sheet: sheet.getName(),
    rows: Math.max(sheet.getLastRow() - 1, 0),
    notify: CONFIG.notifyTo ? 'configured' : 'MISSING',
    secret: CONFIG.secret ? 'configured' : 'MISSING',
  });
}

// ---------------------------------------------------------------------------
// Tasks you run by hand
// ---------------------------------------------------------------------------

/** Builds or repairs the Enquiries tab. Safe to re-run. */
function setupSheet() {
  const sheet = sheet_();
  const report = {
    ok: true,
    sheet: sheet.getName(),
    rows: Math.max(sheet.getLastRow() - 1, 0),
    headers: HEADERS.length,
    notify: CONFIG.notifyTo ? 'configured' : 'MISSING',
    secret: CONFIG.secret ? 'configured' : 'MISSING',
  };
  Logger.log(JSON.stringify(report, null, 2));
  return respond_(report);
}

/** Simulates a website submission so you can prove Sheet + Gmail work. */
function sendTestEnquiry() {
  const output = doPost({
    postData: {
      contents: JSON.stringify({
        secret: CONFIG.secret,
        submittedAt: new Date().toISOString(),
        name: 'Test Enquiry',
        email: 'test@example.com',
        company: 'Cloudive Tech Innovation',
        service: 'AI Automation',
        budget: '₹25k – ₹75k',
        message: 'Sent from the Apps Script editor to verify the pipeline.',
      }),
    },
  });
  Logger.log(output.getContent());
  return output;
}

/**
 * Emails any row whose "Email sent" is empty or starts with FAILED, then stamps
 * it. This is the safety net for a Gmail hiccup during a live submission.
 */
function sendPendingEmails() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return respond_({ ok: false, error: 'busy — try again' });

  try {
    const sheet = sheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return respond_({ ok: true, sent: 0, pending: 0 });

    const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    let sent = 0;
    let pending = 0;

    rows.forEach(function (row, index) {
      const notified = String(row[COLUMNS.notified - 1] || '');
      const email = String(row[COLUMNS.email - 1] || '');
      if (notified.indexOf('Yes') === 0) return; // already delivered
      if (!email) return;

      pending += 1;
      const data = {
        name: String(row[COLUMNS.name - 1]),
        email: email,
        company: String(row[COLUMNS.company - 1] || ''),
        service: String(row[COLUMNS.service - 1] || ''),
        budget: String(row[COLUMNS.budget - 1] || ''),
        message: String(row[COLUMNS.message - 1] || ''),
      };

      const result = notify_(sheet, index + 2, String(row[COLUMNS.received - 1] || ''), data);
      if (result.ok) sent += 1;
    });

    return respond_({ ok: true, sent: sent, pending: pending });
  } catch (err) {
    return respond_({ ok: false, error: message_(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Installs an hourly trigger for sendPendingEmails(). Re-running is harmless. */
function createHourlyTrigger() {
  const exists = ScriptApp.getProjectTriggers().some(function (trigger) {
    return trigger.getHandlerFunction() === 'sendPendingEmails';
  });
  if (exists) {
    Logger.log('Hourly trigger already installed.');
    return 'installed';
  }
  ScriptApp.newTrigger('sendPendingEmails').timeBased().everyHours(1).create();
  Logger.log('Hourly trigger installed — missed notifications now retry on their own.');
  return 'installed';
}

// ---------------------------------------------------------------------------
// The Sheet
// ---------------------------------------------------------------------------

/**
 * Returns the Enquiries tab, creating the spreadsheet, the tab, the header row,
 * the freeze, the column widths and the Status dropdown on first use.
 */
function sheet_() {
  const properties = PropertiesService.getScriptProperties();
  const savedId = properties.getProperty('SHEET_ID');

  let spreadsheet = savedId ? SpreadsheetApp.openById(savedId) : null;
  if (!spreadsheet) spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    // Standalone script: make a spreadsheet and remember it for next time.
    spreadsheet = SpreadsheetApp.create('Cloudive Tech Innovation — website enquiries');
    properties.setProperty('SHEET_ID', spreadsheet.getId());
  }

  let sheet = spreadsheet.getSheetByName(CONFIG.sheetName);
  if (!sheet) sheet = spreadsheet.insertSheet(CONFIG.sheetName);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const header = sheet.getRange(1, 1, 1, HEADERS.length);
    header.setFontWeight('bold');
    header.setBackground('#0b1220');
    header.setFontColor('#ffffff');

    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, HEADERS.length, 170);
    sheet.getRange(1, COLUMNS.email).setNote('Reply-to address of the enquiry.');
    sheet.getRange(1, COLUMNS.notified).setNote('Written by the script: Yes, blank, or FAILED.');
    sheet.getRange(1, COLUMNS.status).setNote('Your own pipeline tracking.');

    const dropdown = SpreadsheetApp.newDataValidation()
      .requireValueInList(STATUS_OPTIONS, true)
      .setAllowInvalid(false)
      .build();
    sheet
      .getRange(2, COLUMNS.status, Math.max(sheet.getMaxRows() - 1, 1), 1)
      .setDataValidation(dropdown);
  }

  return sheet;
}

// ---------------------------------------------------------------------------
// Notification email
// ---------------------------------------------------------------------------

/** Sends the alert for one row and records the outcome. Never throws. */
function notify_(sheet, rowIndex, received, data) {
  const stamp = Utilities.formatDate(new Date(), CONFIG.timeZone, 'dd MMM, HH:mm');
  try {
    MailApp.sendEmail({
      to: CONFIG.notifyTo,
      name: CONFIG.senderName,
      subject: 'New enquiry — ' + data.name + (data.company ? ' (' + data.company + ')' : ''),
      replyTo: data.email, // hitting Reply answers the enquirer, not yourself
      body: plainBody_(data, received),
      htmlBody: htmlBody_(data, received),
    });
    sheet.getRange(rowIndex, COLUMNS.notified).setValue('Yes — ' + stamp);
    return { ok: true };
  } catch (err) {
    sheet.getRange(rowIndex, COLUMNS.notified).setValue('FAILED — ' + message_(err));
    return { ok: false, error: message_(err) };
  }
}

function plainBody_(data, received) {
  return [
    'New enquiry from the Cloudive website',
    '',
    'Name: ' + data.name,
    'Email: ' + data.email,
    'Company / product: ' + (data.company || '—'),
    'Needs: ' + (data.service || '—'),
    'Budget: ' + (data.budget || '—'),
    'Received: ' + received,
    '',
    'Brief',
    '-----',
    data.message,
  ].join('\n');
}

function htmlBody_(data, received) {
  const rows = [
    ['Name', data.name],
    ['Email', data.email],
    ['Company / product', data.company || '—'],
    ['Needs', data.service || '—'],
    ['Budget', data.budget || '—'],
    ['Received', received],
  ];
  return (
    '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:14px;color:#0f172a">' +
    '<h2 style="margin:0 0 4px;font-size:18px">New enquiry from the website</h2>' +
    '<p style="margin:0 0 16px;color:#64748b">' +
    escapeHtml_(received) +
    '</p>' +
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">' +
    rows
      .map(function (row) {
        return (
          '<tr><td style="padding:4px 16px 4px 0;color:#64748b;white-space:nowrap">' +
          row[0] +
          '</td><td style="padding:4px 0;font-weight:600">' +
          escapeHtml_(row[1]) +
          '</td></tr>'
        );
      })
      .join('') +
    '</table>' +
    '<p style="margin:20px 0 6px;color:#64748b;text-transform:uppercase;font-size:11px;letter-spacing:.08em">Brief</p>' +
    '<p style="margin:0;white-space:pre-wrap;line-height:1.6">' +
    escapeHtml_(data.message) +
    '</p>' +
    '</div>'
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function parseRequest_(e) {
  if (!e || !e.postData || !e.postData.contents) return {};
  try {
    return JSON.parse(e.postData.contents);
  } catch (err) {
    return {};
  }
}

function formatReceived_(iso) {
  const date = iso ? new Date(iso) : new Date();
  const when = isNaN(date.getTime()) ? new Date() : date;
  return Utilities.formatDate(when, CONFIG.timeZone, 'dd MMM yyyy, HH:mm');
}

/**
 * Sheet cells starting with =, +, - or @ are treated as formulas, so a message
 * beginning that way would execute instead of display. The leading apostrophe
 * forces text and is not shown in the cell.
 */
function safe_(value) {
  const text = String(value == null ? '' : value).slice(0, 5000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function escapeHtml_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function message_(err) {
  return String((err && err.message) || err);
}

function respond_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
