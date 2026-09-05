/**
 * Renders scripts/fee-schedule.template.html to a one-page A4 PDF using headless Chrome.
 *
 *   node scripts/build-fee-schedule.mjs
 *
 * Fee amounts live in scripts/fees.local.json, which is gitignored — no figure is
 * ever committed to this repository. Copy scripts/fees.example.json to get started.
 * Output goes to scripts/output/, also gitignored, deliberately NOT to public/
 * (that directory is served by the site).
 */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, existsSync, copyFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "scripts", "output", "fee-schedule-2026-2027.pdf");
const FEES = join(ROOT, "scripts", "fees.local.json");

const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find(existsSync);
if (!CHROME) throw new Error("No Chrome or Edge found to render the PDF.");

if (!existsSync(FEES)) {
  throw new Error(
    "scripts/fees.local.json not found.\n" +
    "Copy scripts/fees.example.json to scripts/fees.local.json and fill in the amounts."
  );
}

const fees = JSON.parse(readFileSync(FEES, "utf8"));
for (const k of ["applicationFee", "firstTerm", "secondTerm", "thirdTerm"]) {
  if (typeof fees[k] !== "number") throw new Error(`fees.local.json: "${k}" must be a number.`);
}

const naira = n => `&#8358;${n.toLocaleString("en-NG")}`;
const total = fees.firstTerm + fees.secondTerm + fees.thirdTerm;

const logo = readFileSync(join(ROOT, "src", "assets", "logo.jpeg")).toString("base64");

const html = readFileSync(join(ROOT, "scripts", "fee-schedule.template.html"), "utf8")
  .replace("__LOGO__", logo)
  .replace("__APPFEE__", naira(fees.applicationFee))
  .replaceAll("__T1__", naira(fees.firstTerm))
  .replaceAll("__T2__", naira(fees.secondTerm))
  .replaceAll("__T3__", naira(fees.thirdTerm))
  .replaceAll("__TOTAL__", naira(total));

mkdirSync(join(ROOT, "scripts", "output"), { recursive: true });

const work = mkdtempSync(join(tmpdir(), "cds-fee-"));
const src = join(work, "fee-schedule.html");
const rendered = join(work, "out.pdf");
writeFileSync(src, html, "utf8");

execFileSync(CHROME, [
  "--headless",
  "--disable-gpu",
  "--no-sandbox",
  "--no-pdf-header-footer",
  `--print-to-pdf=${rendered}`,
  pathToFileURL(src).href,
], { stdio: "pipe", timeout: 120000 });

copyFileSync(rendered, OUT);
rmSync(work, { recursive: true, force: true });

console.log(`Wrote ${OUT}`);
console.log(`Session total: NGN ${total.toLocaleString("en-NG")}`);
