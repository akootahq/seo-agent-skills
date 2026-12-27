/**
 * Builds the ZIP the OpenAI plugin directory takes, from the main plugin.
 *
 *   node scripts/build-openai-zip.mjs            write dist/<name>-<version>.zip
 *   node scripts/build-openai-zip.mjs --out DIR  write it somewhere else
 *
 * OpenAI has no connection to this repository. Its portal takes an uploaded
 * ZIP and nothing else, so a push here never reaches it: every fix ships by
 * building this file and uploading it by hand. That is the whole reason this
 * script exists, and the reason the published listing can sit versions behind
 * the repository without anything looking wrong.
 *
 * The ZIP is not the plugin folder. The two directories want packages that
 * contradict each other, so one folder cannot satisfy both:
 *
 *   Claude  refuses a separate MCP file, and refuses any image in the folder
 *   OpenAI  refuses inline servers, and requires an icon
 *
 * The repository is shaped for Claude, because that is what the directory
 * reads straight from the branch. What OpenAI needs on top is added here:
 * the servers move out to .mcp.json, and the icon comes back in from
 * assets/plugin-icon.png, which lives outside every plugin folder so that
 * Claude's policy check never sees it.
 *
 * The auth block is NOT written by this script. It is editions/openai/mcp.json,
 * committed, because an upload replaces every saved auth setting in the portal
 * and anything left out is recorded as "Removed". A value that drifts from the
 * live server would silently sign users out, so it is reviewed like code, and
 * a build with that file missing fails instead of shipping a ZIP without it.
 *
 * No dependencies beyond the zip command.
 */
import { execFileSync } from "node:child_process";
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

const root = join(dirname(new URL(import.meta.url).pathname), "..");
const sourceDir = join(root, "plugins/seo-agent-skills");
const authFile = join(root, "editions/openai/mcp.json");
const iconFile = join(root, "assets/plugin-icon.png");

/** Where the icon sits inside the ZIP, and what the manifest points at. */
const iconInZip = ".claude-plugin/icon.png";
/** OpenAI reads the servers from a path, never from the manifest itself. */
const serversInZip = "./.mcp.json";

const problems = [];
const fail = (where, message) => problems.push(`${where}: ${message}`);

const outIndex = process.argv.indexOf("--out");
const outDir = outIndex === -1 ? join(root, "dist") : process.argv[outIndex + 1];

function files(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

// Everything the build needs, checked before anything is written, so a missing
// piece is one clear message rather than a half-built ZIP.
for (const [path, what] of [
  [sourceDir, "the main plugin"],
  [authFile, "the committed MCP servers and auth block"],
  [iconFile, "the icon OpenAI requires"],
]) {
  if (!existsSync(path)) fail(relative(root, path), `is missing; it holds ${what}`);
}
if (problems.length) {
  for (const p of problems) console.error(`\u2717 ${p}`);
  process.exit(1);
}

const manifestPath = join(sourceDir, ".codex-plugin/plugin.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const version = manifest.version;
const name = manifest.name;

// Pricing words are refused in OpenAI listing text. The repository once said
// "free server" and the upload was held for it, so the wording is checked here
// rather than found again by a reviewer.
const listingText = [
  manifest.description,
  manifest.interface?.shortDescription,
  manifest.interface?.longDescription,
]
  .filter(Boolean)
  .join(" ");
if (/\bfree\b/i.test(listingText)) {
  fail(".codex-plugin/plugin.json", 'listing text says "free"; OpenAI refuses pricing words');
}

// OpenAI caps the listed name at 30 characters. The rename in 0.2.18 made it 49,
// so every upload after it was refused and ChatGPT kept showing the old name
// until 0.2.23. The limit is checked here so that never happens silently again.
const NAME_LIMIT = 30;
const displayName = manifest.interface?.displayName ?? "";
if (displayName.length > NAME_LIMIT) {
  fail(
    ".codex-plugin/plugin.json",
    `interface.displayName is ${displayName.length} characters; OpenAI allows ${NAME_LIMIT}`,
  );
}

const stage = mkdtempSync(join(tmpdir(), "an10-openai-"));
try {
  cpSync(sourceDir, stage, { recursive: true });

  // Anything that is not text would be checked by Claude and refused there, so
  // the plugin folder holds none. The icon is the one image, added here only.
  const stray = files(stage)
    .map((f) => relative(stage, f))
    .filter((f) => !/\.(md|json|txt)$/i.test(f));
  for (const f of stray) fail(f, "is not a text file; the plugin folder should hold none");

  cpSync(iconFile, join(stage, iconInZip));
  cpSync(authFile, join(stage, ".mcp.json"));

  // The manifest keeps every value the repository already reviewed, including
  // the display name. Only what the two directories disagree about changes.
  const out = { ...manifest, mcpServers: serversInZip };
  out.interface = {
    ...manifest.interface,
    composerIcon: `./${iconInZip}`,
    logo: `./${iconInZip}`,
  };
  writeFileSync(
    join(stage, ".codex-plugin/plugin.json"),
    `${JSON.stringify(out, null, 2)}\n`,
  );

  if (problems.length) {
    for (const p of problems) console.error(`\u2717 ${p}`);
    process.exit(1);
  }

  mkdirSync(outDir, { recursive: true });
  const zipPath = join(outDir, `${name}-${version}.zip`);
  rmSync(zipPath, { force: true });
  // Info-ZIP writes paths relative to its working directory, so it runs inside
  // the staged folder and the ZIP holds no folder of its own.
  execFileSync("zip", ["-q", "-r", "-X", zipPath, "."], { cwd: stage });

  const count = files(stage).length;
  const size = (statSync(zipPath).size / 1024).toFixed(1);
  console.log(`${relative(root, zipPath)}  ${count} files  ${size} kB`);
  console.log(`  name     ${out.interface?.displayName ?? name}`);
  console.log(`  version  ${version}`);
  console.log(`  servers  ${serversInZip}`);
  console.log(`  icon     ${iconInZip}`);
  console.log("\nUpload it at the OpenAI plugin portal: Upload new version.");
  console.log("An upload replaces every saved auth setting, so check the");
  console.log("Authentication panel afterwards before publishing.");
} finally {
  rmSync(stage, { recursive: true, force: true });
}
