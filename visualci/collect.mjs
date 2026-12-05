// Copies the screenshots the `ds` visual specs write
// (visual-specs/<file>.spec.js-snapshots/<name>-ds-linux.png) to
// <out>/<area>/<name>.png, where <area> is the spec file without its
// "visual-" prefix and ".spec.js" suffix (dashboard, login, viewer, workspace).
import fs from "node:fs";
import path from "node:path";

const [src, out] = process.argv.slice(2);
let count = 0;
for (const dir of fs.readdirSync(src)) {
  const match = dir.match(/^(?:visual-)?(.+)\.spec\.js-snapshots$/);
  if (!match) continue;
  const area = match[1];
  for (const file of fs.readdirSync(path.join(src, dir))) {
    if (!file.endsWith(".png")) continue;
    const name = file.replace(/-ds-linux\.png$/, ".png");
    fs.mkdirSync(path.join(out, area), { recursive: true });
    fs.copyFileSync(path.join(src, dir, file), path.join(out, area, name));
    count++;
  }
}
console.log(`${count} screenshots in ${out}`);
if (count === 0) process.exit(1);
