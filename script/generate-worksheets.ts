import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { decisionSheets, type DecisionSheet } from "../apps/client/src/data/decisionSheets";
import { LOCALES } from "../apps/client/src/i18n/config";

const directory = new URL("../apps/client/public/worksheets/", import.meta.url);
const check = process.argv.includes("--check");
const expected: Record<string, string> = {};

function quoteCell(value: string) {
  // All text is authored here. Reject formula prefixes instead of relying on CSV quoting.
  if (/^\s*[=+\-@＝＋－＠]|[\u0000-\u001f]/.test(value)) {
    throw new Error("Unsafe spreadsheet cell: " + JSON.stringify(value));
  }
  return '"' + value.replaceAll('"', '""') + '"';
}

function toCsv(sheet: DecisionSheet) {
  if (sheet.columns.length !== 4 || !sheet.columns.every(label => label.trim()) || sheet.rows.length < 4 ||
      sheet.rows.some(row => row.length !== 4 || row[3] !== "" || row.slice(0, 3).some(cell => !cell.trim()))) {
    throw new Error("Expected three populated cells and a blank notes column in " + sheet.title);
  }
  const lines = [sheet.columns, ...sheet.rows].map(row => row.map(quoteCell).join(","));
  return "\uFEFF" + lines.join("\n") + "\n";
}

for (const [service, localized] of Object.entries(decisionSheets)) {
  if (!/^[a-z0-9-]+$/.test(service)) throw new Error("Invalid service slug: " + service);
  for (const locale of LOCALES) {
    expected[service + "-" + locale + ".csv"] = toCsv(localized[locale]);
  }
}

async function generateWorksheets() {
  const worksheets = Object.entries(expected);
  if (check) {
    const files = await readdir(directory);
    const stale = files.filter(name => name.endsWith(".csv") && !(name in expected));
    for (const [name, content] of worksheets) {
      if (!files.includes(name) || (await readFile(new URL(name, directory), "utf8")).replaceAll("\r\n", "\n") !== content) {
        stale.push(name);
      }
    }
    if (stale.length) throw new Error("Missing, outdated or unexpected worksheet files: " + stale.join(", "));
  } else {
    await mkdir(directory, { recursive: true });
    for (const [name, content] of worksheets) {
      await writeFile(new URL(name, directory), content, "utf8");
    }
  }
  console.log((check ? "Verified " : "Generated ") + worksheets.length + " worksheets in " + fileURLToPath(directory));
}

generateWorksheets().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
