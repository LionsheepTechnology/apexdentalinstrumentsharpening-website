// Prints a Markdown size report for a build and fails if it is over a limit.
import { readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { gzipSync } from "node:zlib";

const KB = 1000;
const IMAGES = [
  ".avif",
  ".gif",
  ".ico",
  ".jpeg",
  ".jpg",
  ".png",
  ".svg",
  ".webp",
];

const sum = (sizes) => sizes.reduce((total, size) => total + size, 0);
const gzipped = (files, ext) =>
  sum(files.filter((f) => f.ext === ext).map((f) => gzipSync(f.data).length));

const checks = [
  {
    name: "CSS (gzipped)",
    limit: 50 * KB,
    measure: (files) => gzipped(files, ".css"),
  },
  {
    name: "JS (gzipped)",
    limit: 50 * KB,
    measure: (files) => gzipped(files, ".js"),
  },
  {
    name: "Largest image",
    limit: 500 * KB,
    measure: (files) =>
      Math.max(
        0,
        ...files
          .filter((f) => IMAGES.includes(f.ext))
          .map((f) => f.data.length),
      ),
  },
  {
    name: "Whole site",
    limit: 5000 * KB,
    measure: (files) => sum(files.map((f) => f.data.length)),
  },
];

function readBuild(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => ({
      ext: extname(entry.name).toLowerCase(),
      data: readFileSync(join(entry.parentPath, entry.name)),
    }));
}

const format = (bytes) => `${(bytes / KB).toFixed(1)} KB`;

const build = readBuild("dist");

console.log("### Site size\n");
console.log("| | Size | Limit | |");
console.log("|---|---|---|---|");
for (const { name, limit, measure } of checks) {
  const size = measure(build);
  const over = size > limit;
  if (over) process.exitCode = 1;
  console.log(
    `| ${name} | ${format(size)} | ${format(limit)} | ${over ? "❌ Over limit" : "✅"} |`,
  );
}
