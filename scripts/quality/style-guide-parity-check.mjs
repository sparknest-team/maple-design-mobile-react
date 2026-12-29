import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../../", import.meta.url)));

const topics = [
  { id: "utilities", minTables: 2 },
  { id: "color", minTables: 1 },
  { id: "atomic-css", minTables: 2 },
  { id: "atomic-usage", minTables: 11 },
  { id: "palette", minTables: 0 },
  { id: "typography", minTables: 0 },
  { id: "elevation", minTables: 0 },
];

const bannedPatterns = [
  /style\/theme\/css-variables/,
  /\bmp-(?:text|fill|color-border)-[1-4]\b/,
  /--mp-color-(?:text|fill|border)-/,
  /mp-content-primary…4/,
];

const canonicalAtomicUsageZh = [
  "### 布局 Layout",
  "### 定位 Position",
  "### 间距 Spacing",
  "### 尺寸 Size",
  "### 溢出 Overflow",
  "### 排版 Typography",
  "### 颜色 Color",
  "### 边框 Border",
  "### 圆角 Rounded",
  "### 状态与断点 Variants",
  "### 其他能力索引",
];

const canonicalAtomicUsageEn = [
  "### Layout",
  "### Position",
  "### Spacing",
  "### Size",
  "### Overflow",
  "### Typography",
  "### Color",
  "### Border",
  "### Rounded",
  "### Variants",
  "### Related Guides",
];

function countTables(markdown) {
  return (markdown.match(/^\|[-:\s|]+\|\s*$/gm) || []).length;
}

for (const topic of topics) {
  const zhRel = `packages/ui/docs/style-topics/${topic.id}.zh-CN.md`;
  const enRel = `packages/ui/docs/style-topics/${topic.id}.en-US.md`;
  const zhFile = resolve(root, zhRel);
  const enFile = resolve(root, enRel);
  assert.ok(existsSync(zhFile), `Missing zh-CN style topic: ${zhRel}`);
  assert.ok(existsSync(enFile), `Missing en-US style topic: ${enRel}`);

  const zh = readFileSync(zhFile, "utf8");
  const en = readFileSync(enFile, "utf8");

  assert.ok(!/[\u4e00-\u9fff]/.test(en), `${enRel} must not contain Chinese characters`);
  assert.ok(countTables(zh) >= topic.minTables, `${zhRel} expected >= ${topic.minTables} tables`);
  assert.ok(countTables(en) >= topic.minTables, `${enRel} expected >= ${topic.minTables} tables`);
  assert.equal(countTables(zh), countTables(en), `${topic.id} zh-CN/en-US table count mismatch`);

  for (const pattern of bannedPatterns) {
    assert.ok(!pattern.test(zh), `${zhRel} matched banned legacy pattern ${pattern}`);
    assert.ok(!pattern.test(en), `${enRel} matched banned legacy pattern ${pattern}`);
  }

  if (topic.id === "atomic-css") {
    for (const [label, content] of [
      [zhRel, zh],
      [enRel, en],
    ]) {
      assert.match(content, /virtual:uno\.css/, `${label} must document virtual:uno.css entry import`);
      assert.match(content, /unocss\/vite/, `${label} must document Vite UnoCSS plugin config`);
      assert.match(content, /tailwindVersion:\s*4/, `${label} must document Tailwind v4 preset config`);
    }
  }

  if (topic.id === "atomic-usage") {
    for (const heading of canonicalAtomicUsageZh) {
      assert.ok(zh.includes(heading), `${zhRel} missing canonical section "${heading}"`);
    }
    for (const heading of canonicalAtomicUsageEn) {
      assert.ok(en.includes(heading), `${enRel} missing canonical section "${heading}"`);
    }
  }
}

console.log(`Verified Maple React style & atomic CSS guide parity (${topics.length} bilingual topics).`);
