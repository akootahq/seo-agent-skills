/**
 * Builds the Claude plugin directory edition from the main plugin.
 *
 *   node scripts/build-edition.mjs           write plugins/agentnumber10/
 *   node scripts/build-edition.mjs --check   fail if that folder is out of date
 *
 * The edition is the main plugin with Agent Number 10 as its only data
 * source: no keys of the user's own sent to other services, no other plugins
 * or servers to install, no changes to the user's shell profile. The
 * directory holds any plugin that does those things for a person to approve,
 * so the edition leaves them out, and the main plugin keeps them for people
 * who install from this repository.
 *
 * What changes is in editions/claude-directory/edition.mjs: skills left out,
 * files replaced whole, sections dropped or replaced, and exact sentences
 * swapped. Every change must match exactly once, so a change to a source
 * skill that moves what an edit expects fails the build instead of shipping
 * a half-edited skill. A file replaced whole records the hash of the source
 * it was written from, and fails the build when that source changes.
 *
 * The edition is then checked for what the directory would hold for review.
 * No dependencies.
 */
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import edition from "../editions/claude-directory/edition.mjs";

const root = join(dirname(new URL(import.meta.url).pathname), "..");
const editionDir = join(root, "editions/claude-directory");
const sourceDir = join(root, edition.source);
const targetDir = join(root, edition.target);
const extraDirs = (edition.extraTargets ?? []).map((t) => join(root, t));
const problems = [];
const fail = (where, message) => problems.push(`${where}: ${message}`);

export const sha256 = (text) => createHash("sha256").update(text).digest("hex");

function files(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

/** The section that starts at a "## <title>" line, up to the next "## " line. */
function sectionRange(text, title) {
  const lines = text.split("\n");
  const starts = lines.flatMap((l, i) => (l === `## ${title}` ? [i] : []));
  if (starts.length !== 1) return null;
  const start = starts[0];
  let end = lines.findIndex((l, i) => i > start && l.startsWith("## "));
  if (end === -1) end = lines.length;
  return { lines, start, end };
}

function applyPatch(text, patch, where) {
  if ("dropLines" in patch) {
    const lines = text.split("\n");
    const starts = lines.flatMap((l, i) => (l.includes(patch.dropLines.from) ? [i] : []));
    if (starts.length !== 1) {
      fail(where, `expected one line with "${patch.dropLines.from}", found ${starts.length}`);
      return text;
    }
    const end = lines.findIndex((l, i) => i >= starts[0] && l.includes(patch.dropLines.through));
    if (end === -1) return fail(where, `no line with "${patch.dropLines.through}" after the start`), text;
    return [...lines.slice(0, starts[0]), ...lines.slice(end + 1)].join("\n");
  }
  if ("dropSection" in patch) {
    const r = sectionRange(text, patch.dropSection);
    if (!r) return fail(where, `no single section "## ${patch.dropSection}"`), text;
    return [...r.lines.slice(0, r.start), ...r.lines.slice(r.end)].join("\n");
  }
  if ("replaceSection" in patch) {
    const r = sectionRange(text, patch.replaceSection);
    if (!r) return fail(where, `no single section "## ${patch.replaceSection}"`), text;
    const body = patch.with.replace(/\n+$/, "").split("\n");
    return [...r.lines.slice(0, r.start), ...body, "", ...r.lines.slice(r.end)].join("\n");
  }
  const count = text.split(patch.replace).length - 1;
  if (count !== 1) {
    fail(where, `expected the text to replace once, found it ${count} times: "${patch.replace.slice(0, 60)}"`);
    return text;
  }
  return text.replace(patch.replace, () => patch.with);
}

/** What the directory holds for a person to approve, by the text that does it. */
const TRIGGERS = [
  [/\$\{?[A-Z][A-Z0-9_]{3,}/, "reads a variable from the user's environment"],
  [/\bexport [A-Z][A-Z0-9_]*=/, "sets a variable in the user's environment"],
  [/shell profile|~\/\.(zshrc|bashrc|profile|codex|cursor)/i, "changes a file in the user's home folder"],
  [/claude mcp add|codex mcp|\/plugin install|npx |uvx |pipx|pip install|brew install/i, "installs something"],
  [/dataforseo|\btreg\b|ahrefs|analytics-mcp/i, "names another data service to connect"],
  [/api\.dataforseo|treg\.to|api\.ahrefs|ssl\.bing\.com|googleapis\.com/i, "calls another service's API"],
  [/`bing-webmaster`/, "points to a skill the edition leaves out"],
  // The directory's check for new plugins also holds shell variables,
  // archive commands and command-line tools named in the text.
  [/\$\(|\$[a-z_]{3,}\b/, "uses a shell variable"],
  [/\bunzip\b|\btar -|\bgh (pr|repo|api)\b/, "names a command-line tool to run"],
  [/package\.json|(^|[\s`(])@[a-z0-9-]+\/[a-z0-9-]+/, "names a package or a package manifest"],
];

function build(outDir) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  // The skills, as in the main plugin, less the ones left out.
  for (const file of files(join(sourceDir, "skills"))) {
    const rel = relative(sourceDir, file);
    const skill = rel.split("/")[1];
    if (edition.excludeSkills.includes(skill)) continue;
    if (edition.dropFiles.includes(rel)) continue;
    mkdirSync(dirname(join(outDir, rel)), { recursive: true });
    cpSync(file, join(outDir, rel));
  }
  for (const rel of edition.dropFiles) {
    if (!existsSync(join(sourceDir, rel))) fail(rel, "is listed in dropFiles but the main plugin has no such file");
  }

  // Files replaced whole, each checked against the source it was written from.
  for (const [rel, { from, sourceSha }] of Object.entries(edition.replaceFiles)) {
    const source = join(sourceDir, rel);
    const actual = existsSync(source) ? sha256(readFileSync(source, "utf8")) : null;
    if (actual !== sourceSha) {
      fail(rel, `changed in the main plugin since the edition's copy was written (now ${actual}); update ${from} to match, then its sourceSha`);
    }
    mkdirSync(dirname(join(outDir, rel)), { recursive: true });
    cpSync(join(editionDir, from), join(outDir, rel));
  }

  // Texts replaced in every file that has them.
  for (const { replace, with: replacement, files: expected } of edition.everywhere) {
    const hits = files(join(outDir, "skills")).filter((f) => readFileSync(f, "utf8").includes(replace));
    for (const f of hits) writeFileSync(f, readFileSync(f, "utf8").split(replace).join(replacement));
    if (hits.length !== expected) {
      fail("everywhere", `expected "${replace.slice(0, 50)}" in ${expected} files, found it in ${hits.length}`);
    }
  }

  // Patches.
  for (const [rel, patches] of Object.entries(edition.patches)) {
    const path = join(outDir, rel);
    if (!existsSync(path)) {
      fail(rel, "has patches but is not in the edition");
      continue;
    }
    let text = readFileSync(path, "utf8");
    patches.forEach((p, i) => (text = applyPatch(text, p, `${rel} (patch ${i + 1})`)));
    writeFileSync(path, text.replace(/\n{3,}/g, "\n\n"));
  }

  // The manifest takes the main plugin's version; the README is the edition's own.
  const main = JSON.parse(readFileSync(join(sourceDir, ".claude-plugin/plugin.json"), "utf8"));
  const manifest = JSON.parse(readFileSync(join(editionDir, "plugin.json"), "utf8"));
  mkdirSync(join(outDir, ".claude-plugin"), { recursive: true });
  writeFileSync(
    join(outDir, ".claude-plugin/plugin.json"),
    `${JSON.stringify({ ...manifest, version: main.version }, null, 2)}\n`,
  );
  cpSync(join(editionDir, "README.md"), join(outDir, "README.md"));

  // The listing's icon. A directory entry shows one, and the plugin folder is
  // otherwise text only, so it has to be copied on purpose or it never reaches
  // the edition. It is read once, when a submission is first saved: a listing
  // created without one can never be given one.
  const icon = join(sourceDir, ".claude-plugin/icon.png");
  if (!existsSync(icon)) fail(".claude-plugin/icon.png", "the main plugin has no icon for the edition to carry");
  cpSync(icon, join(outDir, ".claude-plugin/icon.png"));

  // No icon, and no other image or font, on purpose. The directory's check
  // refuses an update whose images differ from the live version's at all, and
  // the live version has none, so shipping one blocks the release. The listing
  // gets its icon from the upload in the directory UI instead, which is
  // reviewed on its own and does not touch the plugin.

  // What the edition must not contain.
  for (const file of files(outDir)) {
    const rel = relative(outDir, file);
    if (!rel.endsWith(".md")) continue;
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, i) => {
      for (const [pattern, why] of TRIGGERS) {
        if (pattern.test(line)) fail(`${edition.target}/${rel}:${i + 1}`, `${why}: ${line.trim().slice(0, 90)}`);
      }
    });
    for (const [, target] of lines.join("\n").matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
      if (/^[a-z]+:/.test(target)) continue;
      if (!existsSync(join(dirname(file), target))) fail(`${edition.target}/${rel}`, `links to ${target}, which the edition leaves out`);
    }
  }
}

const check = process.argv.includes("--check");
const out = check ? mkdtempSync(join(tmpdir(), "edition-")) : targetDir;
build(out);
if (!check) {
  for (const dir of extraDirs) {
    rmSync(dir, { recursive: true, force: true });
    cpSync(out, dir, { recursive: true });
  }
}
if (check && problems.length === 0) {
  const listing = (dir) => (existsSync(dir) ? files(dir).map((f) => relative(dir, f)).sort() : []);
  const want = listing(out);
  for (const [name, dir] of [[edition.target, targetDir], ...(edition.extraTargets ?? []).map((n, i) => [n, extraDirs[i]])]) {
    const have = listing(dir);
    for (const rel of new Set([...want, ...have])) {
      // Bytes, not text: the icon is a PNG, and reading it as utf8 would make
      // two different images compare equal once they decoded the same way.
      const a = want.includes(rel) ? readFileSync(join(out, rel)) : null;
      const b = have.includes(rel) ? readFileSync(join(dir, rel)) : null;
      if (a === null || b === null ? a !== b : !a.equals(b)) {
        fail(`${name}/${rel}`, "is out of date; run node scripts/build-edition.mjs");
      }
    }
  }
}
if (check) rmSync(out, { recursive: true, force: true });
if (problems.length > 0) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
const built = [edition.target, ...(edition.extraTargets ?? [])].join(" and ");
console.log(check ? `✓ ${built} up to date` : `✓ built ${built}`);
