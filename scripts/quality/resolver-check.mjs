import assert from "node:assert/strict";
import { MapleResolver } from "../../packages/resolver/index.cjs";

const resolve = MapleResolver();
const select = "@maple-design/ui-react/select";
assert.deepEqual(resolve("MpSelect"), {
  as: "MpSelect", name: "_SelectComponent", from: select, sideEffects: [select + "/style"],
});
assert.deepEqual(resolve("MpOption").sideEffects, [select + "/style"]);
assert.equal(resolve("MpMessage").name, "_MessageComponent");
assert.equal(resolve("MIconSearch").from, "@maple-design/icons-react/icon-search");
assert.equal(resolve("MpNotAPublicComponent"), undefined);
assert.equal(MapleResolver({ importStyle: false })("MpSelect").sideEffects, undefined);
