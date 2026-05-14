import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const requiredFiles = [
  "index.html",
  "src/styles.css",
  "src/main.js",
  "src/data.js",
  "src/assets/circuit-reference.svg",
  "scripts/serve.mjs"
];

const missing = requiredFiles.filter((file) => !existsSync(resolve(file)));

if (missing.length > 0) {
  console.error(`Missing required files: ${missing.join(", ")}`);
  process.exit(1);
}

const html = readFileSync(resolve("index.html"), "utf8");
const css = readFileSync(resolve("src/styles.css"), "utf8");

const checks = [
  {
    pass: html.includes("Race Engineer Console"),
    message: "index.html contains the product name"
  },
  {
    pass: html.includes("./src/main.js"),
    message: "index.html loads the app module"
  },
  {
    pass: css.includes("#00E676"),
    message: "styles.css contains the Industrial signal color"
  },
  {
    pass: css.includes("font-variant-numeric: tabular-nums"),
    message: "styles.css enables tabular numerics"
  },
  {
    pass: !css.includes("box-shadow"),
    message: "styles.css avoids shadows for the flat console base"
  }
];

const failed = checks.filter((check) => !check.pass);

if (failed.length > 0) {
  failed.forEach((check) => console.error(`Check failed: ${check.message}`));
  process.exit(1);
}

checks.forEach((check) => console.log(`OK: ${check.message}`));
