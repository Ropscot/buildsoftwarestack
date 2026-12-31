import { readFileSync, writeFileSync } from "node:fs";
const F = new URL("./patch-build.mjs", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
const lines = readFileSync(F, "utf8").split("\n");
const cut = lines.findIndex(l => l.includes("// ---- apply ----"));
let n = 0;
for (let i = 0; i < cut; i++) {
  const before = lines[i];
  lines[i] = lines[i].replace(/(?<!\\)\$\{/g, "\\${");
  if (before !== lines[i]) n++;
}
writeFileSync(F, lines.join("\n"));
console.log(`escaped ${n} lines (through line ${cut})`);