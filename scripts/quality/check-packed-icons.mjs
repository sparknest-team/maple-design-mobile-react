import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const name = process.argv[2];
const require = createRequire(import.meta.url);
const esm = await import(name);
const cjs = require(name);
assert.deepEqual(cjs.iconNames, esm.iconNames);
assert.equal(new Set(esm.iconNames).size, esm.iconNames.length);
assert.equal(esm.iconNames.length, 377);
assert.ok(require.resolve(name + "/style.css"));
for (const icon of esm.iconNames) {
  const symbol = "Icon" + icon.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join("");
  const path = name + "/icon-" + icon;
  assert.equal((await import(path))[symbol], esm[symbol]);
  assert.equal(require(path)[symbol], cjs[symbol]);
  const props = { title: icon, size: "32", spin: true, rotate: 90 };
  const markup = renderToStaticMarkup(createElement(esm[symbol], props));
  assert.equal(renderToStaticMarkup(createElement(cjs[symbol], props)), markup);
  assert.ok(markup.includes("<title>" + icon + "</title>"), icon);
  assert.ok(markup.includes("font-size:32px") && markup.includes("rotate(90deg)"), icon);
  assert.ok(markup.includes('aria-hidden="false"') && /<(?:path|rect|circle|ellipse)\b/.test(markup), icon);
}
console.log(name + " verified " + esm.iconNames.length + " packaged icons in ESM and CommonJS");
