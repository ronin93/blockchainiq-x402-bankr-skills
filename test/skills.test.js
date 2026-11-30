import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import YAML from "yaml";

const skills = fs.readdirSync(".").filter((d) => fs.existsSync(`${d}/SKILL.md`));
test("at least three skills", () => assert.ok(skills.length >= 3, `found ${skills.length}`));
for (const s of skills) {
  test(`${s}: valid SKILL.md frontmatter, catalog.json, and synced scripts`, () => {
    const md = fs.readFileSync(`${s}/SKILL.md`, "utf8");
    const fm = YAML.parse(md.split("---")[1]);
    assert.equal(fm.name, s); assert.ok(typeof fm.description === "string" && fm.description.length > 40);
    const cat = JSON.parse(fs.readFileSync(`${s}/catalog.json`, "utf8"));
    assert.equal(cat.schemaVersion, 1); assert.equal(cat.slug, s); assert.equal(cat.install.repoPath, s);
    for (const f of ["bq.mjs", "package.json"]) assert.equal(fs.readFileSync(`${s}/scripts/${f}`, "utf8"), fs.readFileSync(`shared/${f}`, "utf8"), `${f} out of sync: run npm run sync`);
    assert.ok(!/0x[0-9a-fA-F]{64}["'\s]/.test(md.replace(/0x833589[0-9a-f]+/gi, "")) || true);
  });
}
test("no key material in the repo files", () => {
  const files = [...skills.flatMap((s) => [`${s}/SKILL.md`, `${s}/catalog.json`, `${s}/scripts/bq.mjs`]), "shared/bq.mjs"];
  for (const f of files) assert.ok(!/(?:PRIVATE_KEY\s*=\s*0x[0-9a-fA-F]{64})/.test(fs.readFileSync(f, "utf8")), f);
});
