/**
 * End-to-end check of the contact pipeline's Google half:
 *
 *   contact form  →  /api/contact  →  Apps Script  →  Sheet row + Gmail
 *                                     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ this script
 *
 * It performs the health check, posts a real enquiry, and reports whether the
 * Sheet row was written and whether Gmail accepted the notification — read
 * straight from the Apps Script's JSON, which is produced after the row is
 * appended and the mail is sent.
 *
 *   npm run check:contact          exit 0 = row written and email accepted
 *
 * It writes one row ("Endpoint Check") into the Sheet and sends one email, so
 * delete the row afterwards if you want to keep the sheet tidy. Configuration
 * comes from the environment, falling back to .env.local.
 */
import fs from "node:fs";
import path from "node:path";

const TIMEOUT_MS = 45_000;

/**
 * `Connection: close` and a natural exit (process.exitCode, never
 * `process.exit()`) — forcing an exit while undici's keep-alive sockets are
 * closing aborts the process on Windows with a libuv assertion.
 */
const FETCH_OPTIONS = {
  redirect: "follow",
  cache: "no-store",
  headers: { Connection: "close" },
  signal: AbortSignal.timeout(TIMEOUT_MS),
};

/** Tiny .env reader — no dependency on --env-file, which varies by Node version. */
function loadEnvFile(file) {
  if (!fs.existsSync(file)) return {};
  const values = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i.exec(line);
    if (!match) continue;
    values[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
  }
  return values;
}

const fileEnv = loadEnvFile(path.join(process.cwd(), ".env.local"));
const read = (key) => String(process.env[key] ?? fileEnv[key] ?? "").trim();

const url = read("CONTACT_SHEET_WEBHOOK_URL");
const secret = read("CONTACT_SHEET_WEBHOOK_SECRET");

/** Google answers an unshared deployment with an HTML permission page. */
function htmlDiagnosis(status, body) {
  if (status === 403 || /You need access|Access denied/i.test(body)) {
    return (
      'the deployment is not public — Google returned its "You need access" page.\n' +
      "      Fix: Apps Script editor ▸ Deploy ▸ Manage deployments ▸ pencil ▸\n" +
      "      Who has access: Anyone ▸ Deploy (the setting only takes effect once you press Deploy)."
    );
  }
  if (status === 401) return "Google asked for a sign-in — the deployment access is restricted.";
  return `the endpoint answered HTML rather than the script's JSON (HTTP ${status}).`;
}

async function call(method, payload) {
  const response = await fetch(url, {
    ...FETCH_OPTIONS,
    method,
    ...(method === "POST"
      ? { body: JSON.stringify(payload), headers: { ...FETCH_OPTIONS.headers, "Content-Type": "application/json" } }
      : {}),
  });
  const body = await response.text();

  if (/^\s*<!doctype html|<html/i.test(body)) {
    return { ok: false, status: response.status, problem: htmlDiagnosis(response.status, body) };
  }
  if (!response.ok) {
    return { ok: false, status: response.status, problem: `HTTP ${response.status} — ${body.slice(0, 200)}` };
  }
  try {
    return { ok: true, status: response.status, data: JSON.parse(body) };
  } catch {
    return { ok: false, status: response.status, problem: "the response was not valid JSON." };
  }
}

async function main() {
  console.log("Contact pipeline check\n");

  if (!url) {
    console.error("  ✗ CONTACT_SHEET_WEBHOOK_URL is not set (in the environment or .env.local).");
    console.error("    Deploy docs/apps-script/Code.gs as a web app and paste its /exec URL there.");
    return 1;
  }
  if (!url.endsWith("/exec")) {
    console.log(`  ! This URL does not end in /exec, so it only works while signed in as you:\n    ${url}\n`);
  }

  console.log("1. Health check (GET)");
  const health = await call("GET");
  if (!health.ok) {
    console.log(`  ✗ ${health.problem}\n`);
    console.log("  The site behaves correctly in the meantime: a submission returns 502 and tells");
    console.log("  the visitor to email or WhatsApp, so no lead is lost silently.");
    return 1;
  }

  const info = health.data;
  console.log(`  ✓ reachable — HTTP ${health.status}`);
  console.log(`    sheet:  ${info.sheet ?? "(unknown)"}`);
  console.log(`    rows:   ${info.rows ?? "(unknown)"}`);
  console.log(`    notify: ${info.notify === "configured" ? "✓ configured" : "✗ MISSING — set CONFIG.notifyTo"}`);
  console.log(`    secret: ${info.secret === "configured" ? "✓ configured" : "! not set — anyone with this URL can post rows"}`);
  if (info.notify !== "configured") {
    console.log("\n  Stopping here: with no notifyTo the script cannot email anyone.");
    return 1;
  }
  console.log();

  console.log("2. Test submission (POST — writes a row and sends an email)");
  const result = await call("POST", {
    ...(secret ? { secret } : {}),
    submittedAt: new Date().toISOString(),
    name: "Endpoint Check",
    email: "check@cloudivetechinnovation.in",
    company: "Automated check",
    service: "AI Automation",
    budget: "₹25k – ₹75k",
    message:
      "Automated check from npm run check:contact. Safe to delete this row — it exists only to prove the Sheet and Gmail halves of the pipeline work.",
  });

  if (!result.ok) {
    console.log(`  ✗ ${result.problem}\n`);
    return 1;
  }
  if (result.data.ok !== true) {
    const error = result.data.error ?? JSON.stringify(result.data);
    console.log(`  ✗ the script refused the submission: ${error}`);
    if (error === "unauthorized") {
      console.log("    CONTACT_SHEET_WEBHOOK_SECRET does not match CONFIG.secret in the Apps Script —");
      console.log("    set them to the same string, or blank both to disable the check.");
    }
    return 1;
  }

  const emailed = result.data.emailed === true;
  console.log(`  ✓ accepted — row ${result.data.row ?? "?"} written to the sheet`);
  console.log(
    emailed
      ? "  ✓ Gmail accepted the notification — look for it in CONFIG.notifyTo"
      : "  ✗ the row was saved but the email failed — read the Email sent column in the sheet",
  );
  console.log();

  console.log("3. Re-reading the health check to confirm the row landed");
  const after = await call("GET");
  if (after.ok && typeof info.rows === "number" && typeof after.data.rows === "number") {
    console.log(
      after.data.rows === info.rows + 1
        ? `  ✓ row count went ${info.rows} → ${after.data.rows}`
        : `  ! row count is ${after.data.rows} (expected ${info.rows + 1}) — another submission may have landed at the same time`,
    );
  } else {
    console.log("  ! could not re-read the row count");
  }

  console.log(
    emailed ? "\nThe pipeline works: form → Sheet row → Gmail notification.\n" : "\nOnly half the pipeline works — see the ✗ above.\n",
  );
  return emailed ? 0 : 1;
}

process.exitCode = await main();
