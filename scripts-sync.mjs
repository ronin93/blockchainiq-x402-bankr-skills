// Copies the single source of truth (shared/) into every skill's scripts/ so each skill folder installs standalone.
import fs from "node:fs";
const skills = fs.readdirSync(".").filter((d) => fs.existsSync(`${d}/SKILL.md`));
for (const s of skills) {
  fs.mkdirSync(`${s}/scripts`, { recursive: true });
  fs.copyFileSync("shared/bq.mjs", `${s}/scripts/bq.mjs`);
  fs.copyFileSync("shared/package.json", `${s}/scripts/package.json`);
}
console.log("synced", skills.join(", "));
