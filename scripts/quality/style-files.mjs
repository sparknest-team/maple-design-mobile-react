import { createHash } from "node:crypto";
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

export function compareKeys(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}

export function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function collectStyleFiles(uiRoot) {
  const sourceRoot = path.join(uiRoot, "src");
  const files = [];

  async function walk(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.isFile() && /\.(less|css)$/u.test(entry.name)) {
        files.push(path.relative(sourceRoot, fullPath).split(path.sep).join("/"));
      }
    }
  }

  await walk(sourceRoot);
  if (await exists(path.join(uiRoot, "reset/index.css"))) {
    files.push("../reset/index.css");
  }
  return files.sort(compareKeys);
}

export async function hashStyleFiles(uiRoot, paths) {
  const sourceRoot = path.join(uiRoot, "src");
  const map = new Map();
  for (const relPath of paths) {
    const bytes = await readFile(path.resolve(sourceRoot, relPath));
    map.set(relPath, { bytes, hash: sha256(bytes) });
  }
  return map;
}
