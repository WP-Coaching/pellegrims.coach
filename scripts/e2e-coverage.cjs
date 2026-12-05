/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { createCoverageMap } = require("istanbul-lib-coverage");
const { createSourceMapStore } = require("istanbul-lib-source-maps");
const { createContext } = require("istanbul-lib-report");
const reports = require("istanbul-reports");

async function main() {
  const rawDir = path.resolve("coverage/raw");
  fs.rmSync(rawDir, { recursive: true, force: true });
  fs.mkdirSync(rawDir, { recursive: true });
  const result = spawnSync(
    "npx",
    ["playwright", "test", ...process.argv.slice(2)],
    {
      stdio: "inherit",
      env: { ...process.env, E2E_COVERAGE: "1" },
    }
  );
  if (result.status !== 0) process.exit(result.status || 1);
  const files = fs.readdirSync(rawDir).filter((file) => file.endsWith(".json"));
  if (!files.length) throw new Error("No server coverage was collected");
  const coverage = createCoverageMap({});
  for (const file of files)
    coverage.merge(
      JSON.parse(fs.readFileSync(path.join(rawDir, file), "utf8"))
    );
  const mapped = await createSourceMapStore().transformCoverage(coverage);
  const root = path.resolve("src") + path.sep;
  for (const file of mapped.files()) {
    if (!file.startsWith(root) || !fs.existsSync(file))
      mapped.removeFileCoverage(file);
  }
  if (!mapped.files().length)
    throw new Error("No repository source files in server coverage");
  const context = createContext({ dir: "coverage", coverageMap: mapped });
  reports.create("text-summary").execute(context);
  reports.create("cobertura").execute(context);
  fs.writeFileSync(
    path.resolve("coverage/summary.md"),
    buildMarkdownSummary(mapped)
  );
}

function formatMetricRow(label, metric) {
  return `| ${label} | ${metric.covered}/${metric.total} | ${metric.pct}% |`;
}

function buildMarkdownSummary(mapped) {
  const total = mapped.getCoverageSummary();
  const files = mapped.files().sort();
  const lines = [
    "## Server E2E Coverage",
    "",
    "| Metric | Covered | Percentage |",
    "| --- | --- | --- |",
    formatMetricRow("Statements", total.statements),
    formatMetricRow("Branches", total.branches),
    formatMetricRow("Functions", total.functions),
    formatMetricRow("Lines", total.lines),
    "",
    `<details><summary>Per-file coverage (${files.length} files)</summary>`,
    "",
    "| File | Statements | Branches | Functions | Lines |",
    "| --- | --- | --- | --- | --- |",
  ];
  for (const file of files) {
    const rel = path.relative(process.cwd(), file);
    const s = mapped.fileCoverageFor(file).toSummary();
    lines.push(
      `| \`${rel}\` | ${s.statements.pct}% | ${s.branches.pct}% | ${s.functions.pct}% | ${s.lines.pct}% |`
    );
  }
  lines.push("", "</details>", "");
  return lines.join("\n");
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
