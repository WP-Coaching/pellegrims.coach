/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");

process.on("SIGTERM", () => {
  if (global.__coverage__) {
    fs.writeFileSync(
      path.join(process.cwd(), "coverage", "raw", `server-${process.pid}.json`),
      JSON.stringify(global.__coverage__)
    );
  }
  process.exit(0);
});
