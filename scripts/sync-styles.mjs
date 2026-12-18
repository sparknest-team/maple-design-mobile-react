import { execFileSync } from "node:child_process";
import { mkdir, readdir, readFile, rm, rmdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { collectStyleFiles, hashStyleFiles } from "./quality/style-files.mjs";

const reactRoot = path.resolve(import.meta.dirname, "..");
const reactUiRoot = path.join(reactRoot, "packages/ui");
const reactSrcRoot = path.join(reactUiRoot, "src");
const manifestPath = path.join(reactRoot, "scripts/quality/style-sources.json");

function parseArgs(argv) {
  let source = path.resolve(reactRoot, "../maple-design-mobile");
  let check = false;
  let force = false;
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--check") {
      check = true;
    } else if (arg === "--force") {
      force = true;
    } else if (arg === "--source") {
      const next = argv[index + 1];
      if (!next) throw new Error("Missing path after --source");
      source = path.resolve(process.cwd(), next);
      index += 1;
    } else if (arg.startsWith("--source=")) {
      source = path.resolve(process.cwd(), arg.slice("--source=".length));
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  return { source, check, force };
}

async function pruneEmptyDirs(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      await pruneEmptyDirs(path.join(directory, entry.name));
    }
  }
  const remaining = await readdir(directory);
  if (remaining.length === 0 && directory !== reactSrcRoot) {
    await rmdir(directory);
  }
}

async function assertNoLocalDrift(localHashes) {
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const expected = new Map(manifest.files.map(entry => [entry.path, entry.sha256]));
  const issues = [];
  for (const [relPath, entry] of localHashes) {
    const recorded = expected.get(relPath);
    if (!recorded) issues.push(`unrecorded local file: ${relPath}`);
    else if (recorded !== entry.hash) issues.push(`locally modified file: ${relPath}`);
  }
  for (const relPath of expected.keys()) {
    if (!localHashes.has(relPath)) issues.push(`missing manifest file: ${relPath}`);
  }
  if (issues.length > 0) {
    throw new Error(
      `Local style drift detected (${issues.length} issue(s)). Re-run with --force to overwrite:\n  ${issues.join("\n  ")}`,
    );
  }
}

const { source, check, force } = parseArgs(process.argv.slice(2));
const sourceUiRoot = path.join(source, "packages/ui");
const sourceSrcRoot = path.join(sourceUiRoot, "src");

const upstreamPaths = await collectStyleFiles(sourceUiRoot);
const upstreamHashes = await hashStyleFiles(sourceUiRoot, upstreamPaths);
const localPaths = await collectStyleFiles(reactUiRoot);
const localHashes = await hashStyleFiles(reactUiRoot, localPaths);

if (check) {
  const missing = [];
  const changed = [];
  const extra = [];
  for (const [relPath, entry] of upstreamHashes) {
    const localEntry = localHashes.get(relPath);
    if (!localEntry) missing.push(relPath);
    else if (localEntry.hash !== entry.hash) changed.push(relPath);
  }
  for (const relPath of localHashes.keys()) {
    if (!upstreamHashes.has(relPath)) extra.push(relPath);
  }
  if (missing.length || changed.length || extra.length) {
    const details = [
      missing.length ? `Missing (${missing.length}):\n  ${missing.join("\n  ")}` : "",
      changed.length ? `Modified (${changed.length}):\n  ${changed.join("\n  ")}` : "",
      extra.length ? `Extra (${extra.length}):\n  ${extra.join("\n  ")}` : "",
    ].filter(Boolean).join("\n");
    throw new Error(`Style tree differs from ${source}:\n${details}`);
  }
  console.log(`Verified ${upstreamPaths.length} style files match ${path.relative(reactRoot, sourceSrcRoot)} 1:1`);
} else {
  if (!force) {
    await assertNoLocalDrift(localHashes);
  }

  let copied = 0;
  for (const relPath of upstreamPaths) {
    const { bytes, hash } = upstreamHashes.get(relPath);
    const localEntry = localHashes.get(relPath);
    if (!localEntry || localEntry.hash !== hash) {
      const targetPath = path.resolve(reactSrcRoot, relPath);
      await mkdir(path.dirname(targetPath), { recursive: true });
      await writeFile(targetPath, bytes);
      copied += 1;
    }
  }

  let removed = 0;
  for (const relPath of localPaths) {
    if (!upstreamHashes.has(relPath)) {
      await rm(path.resolve(reactSrcRoot, relPath));
      removed += 1;
    }
  }
  if (removed > 0) {
    await pruneEmptyDirs(reactSrcRoot);
  }

  const sourceCommit = execFileSync("git", ["-C", source, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const manifest = {
    sourceRepository: "loca-spirit/maple-design-mobile",
    sourceCommit,
    note: "1:1 mirror of packages/ui/src/**/*.{less,css} from maple-design-mobile. Build and check:styles read this React repository exclusively; sync via pnpm sync:styles.",
    files: upstreamPaths.map(relPath => ({
      path: relPath,
      sha256: upstreamHashes.get(relPath).hash,
    })),
  };
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(
    `Synced ${upstreamPaths.length} style files (${copied} updated, ${removed} removed) from ${sourceCommit.slice(0, 12)}`,
  );
}
