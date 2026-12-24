import { existsSync } from "node:fs";
import { glob, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  compareBilingualSymmetry,
  compareWithUpstreamManifest,
  findDisallowedNativeControls,
  parseComponentExamplesStructure,
} from "./docs-structure.mjs";

const qualityDir = path.dirname(fileURLToPath(import.meta.url));
const reactRoot = path.resolve(qualityDir, "../..");
const reactUiRoot = path.join(reactRoot, "packages/ui");
const reactSrcRoot = path.join(reactUiRoot, "src");
const manifestPath = path.join(qualityDir, "docs-structure.json");

const rawArgs = process.argv.slice(2);
const args = new Set(rawArgs);
const showReport = args.has("--report");
const strictAll = args.has("--strict");
const componentsArg = rawArgs.find(arg => arg.startsWith("--components="));
const filterComponents = componentsArg
  ? new Set(componentsArg.slice("--components=".length).split(",").map(s => s.trim()).filter(Boolean))
  : null;

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const isMaple = manifest.sourceRepository?.includes("maple-design-mobile");
const examplesSubpath = locale => (isMaple ? path.join("docs", `examples.${locale}.md`) : `EXAMPLES.${locale}.md`);
const componentDemosGlob = isMaple ? "example/**/*.{zh-CN,en-US}.tsx" : "__demos__/*.{zh-CN,en-US}.tsx";

const pendingSet = new Set(manifest.pendingParity ?? []);
if (!filterComponents && pendingSet.size > 0 && !args.has("--allow-pending")) {
  throw new Error(
    `docs-structure.json must not retain pendingParity exemptions (${pendingSet.size} found: ${[...pendingSet].join(", ")})`,
  );
}
const componentIds = Object.keys(manifest.components)
  .filter(id => !filterComponents || filterComponents.has(id))
  .sort();
if (filterComponents) {
  for (const requested of filterComponents) {
    if (!manifest.components[requested]) {
      throw new Error(`Unknown component in --components: ${requested}`);
    }
  }
}

const enforcedFailures = [];
const pendingReport = [];
const readyToGraduate = [];

for (const id of componentIds) {
  const expected = manifest.components[id];
  const isPending = !strictAll && pendingSet.has(id);
  const compDir = path.join(reactSrcRoot, id);
  const zhPath = path.join(compDir, examplesSubpath("zh-CN"));
  const enPath = path.join(compDir, examplesSubpath("en-US"));
  const issues = [];

  if (!existsSync(zhPath)) issues.push(`missing ${examplesSubpath("zh-CN")}`);
  if (!existsSync(enPath)) issues.push(`missing ${examplesSubpath("en-US")}`);

  if (existsSync(zhPath) && existsSync(enPath)) {
    const zhContent = await readFile(zhPath, "utf8");
    const enContent = await readFile(enPath, "utf8");
    if (/[\u4e00-\u9fff]/.test(enContent)) {
      issues.push(`${examplesSubpath("en-US")}: contains Chinese characters`);
    }
    const actualZh = parseComponentExamplesStructure(zhContent);
    const actualEn = parseComponentExamplesStructure(enContent);

    issues.push(...compareBilingualSymmetry(actualZh, actualEn));
    issues.push(...compareWithUpstreamManifest(expected, actualZh, actualEn));

    const zhDemos = actualZh.chapters.flatMap(ch => [...ch.directDemos, ...ch.entries.flatMap(e => e.demos)]);
    const enDemos = actualEn.chapters.flatMap(ch => [...ch.directDemos, ...ch.entries.flatMap(e => e.demos)]);

    for (const rel of zhDemos) {
      if (!rel.endsWith(".zh-CN.tsx")) issues.push(`${examplesSubpath("zh-CN")} references non-zh-CN demo: ${rel}`);
      const file = path.resolve(path.dirname(zhPath), rel);
      if (!existsSync(file)) {
        issues.push(`missing demo file referenced in ${examplesSubpath("zh-CN")}: ${rel}`);
      } else {
        const pairFile = file.replace(/\.zh-CN\.tsx$/, ".en-US.tsx");
        if (!existsSync(pairFile)) issues.push(`missing paired .en-US.tsx file for ${rel}`);
      }
    }
    for (const rel of enDemos) {
      if (!rel.endsWith(".en-US.tsx")) issues.push(`${examplesSubpath("en-US")} references non-en-US demo: ${rel}`);
      const file = path.resolve(path.dirname(enPath), rel);
      if (!existsSync(file)) {
        issues.push(`missing demo file referenced in ${examplesSubpath("en-US")}: ${rel}`);
      } else {
        const pairFile = file.replace(/\.en-US\.tsx$/, ".zh-CN.tsx");
        if (!existsSync(pairFile)) issues.push(`missing paired .zh-CN.tsx file for ${rel}`);
      }
    }
  }

  for await (const relDemo of glob(componentDemosGlob, { cwd: compDir })) {
    const fullDemo = path.join(compDir, relDemo);
    const source = await readFile(fullDemo, "utf8");
    if (relDemo.endsWith(".en-US.tsx") && /[\u4e00-\u9fff]/.test(source)) {
      issues.push(`${relDemo}: English demo contains Chinese characters`);
    }
    for (const msg of findDisallowedNativeControls(source)) {
      issues.push(`${relDemo}: ${msg}`);
    }
  }

  for await (const relMd of glob("**/*.md", { cwd: compDir })) {
    const mdText = await readFile(path.join(compDir, relMd), "utf8");
    let blockIndex = 0;
    for (const match of mdText.matchAll(/^```tsx\r?\n([\s\S]*?)^```[ \t]*$/gm)) {
      blockIndex += 1;
      for (const msg of findDisallowedNativeControls(match[1])) {
        issues.push(`${relMd} (tsx block #${blockIndex}): ${msg}`);
      }
    }
  }

  if (issues.length > 0) {
    if (isPending) {
      pendingReport.push({ id, issues });
    } else {
      enforcedFailures.push({ id, issues });
    }
  } else if (isPending) {
    readyToGraduate.push(id);
  }
}

if (!filterComponents) {
  const docsIssues = [];
  for await (const relDocDemo of glob("docs/{practices/*/*,i18n/*Demo,quickstart/*Demo,*Demo}.{zh-CN,en-US}.tsx", { cwd: reactUiRoot })) {
    const full = path.join(reactUiRoot, relDocDemo);
    const source = await readFile(full, "utf8");
    if (relDocDemo.endsWith(".en-US.tsx") && /[\u4e00-\u9fff]/.test(source)) {
      docsIssues.push(`${relDocDemo}: English demo contains Chinese characters`);
    }
    for (const msg of findDisallowedNativeControls(source)) {
      docsIssues.push(`${relDocDemo}: ${msg}`);
    }
  }
  if (docsIssues.length > 0) {
    enforcedFailures.push({ id: "docs", issues: docsIssues });
  }
}

if (showReport && pendingReport.length > 0) {
  console.log(`Pending docs parity backlog (${pendingReport.length} components):`);
  for (const { id, issues } of pendingReport) {
    console.log(`  [${id}] (${issues.length} issue(s))`);
    for (const issue of issues) {
      console.log(`    - ${issue}`);
    }
  }
}

if (readyToGraduate.length > 0) {
  console.log(
    `Note: ${readyToGraduate.length} pending component(s) now satisfy full parity and can be locked via pnpm sync:docs-manifest: ${readyToGraduate.join(", ")}`,
  );
}

if (enforcedFailures.length > 0) {
  const summary = enforcedFailures
    .map(({ id, issues }) => `  [${id}]\n${issues.map(issue => `    - ${issue}`).join("\n")}`)
    .join("\n");
  throw new Error(`Docs structure parity check failed for ${enforcedFailures.length} enforced target(s):\n${summary}`);
}

const pendingInScope = componentIds.filter(id => !strictAll && pendingSet.has(id)).length;
const enforcedCount = componentIds.length - pendingInScope + readyToGraduate.length;
console.log(
  `Verified docs structure parity and zero native HTML controls (${enforcedCount}/${componentIds.length} components locked at 100% parity; ${pendingReport.length} pending in manifest)`,
);
