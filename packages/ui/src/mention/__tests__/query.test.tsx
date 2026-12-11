import { expect, it } from "vitest";
import { findMentionQuery, insertAtomicMention, insertPlainMention } from "../query";
import { parseMentionParts } from "../token-codec";
import { projectMentionParts } from "../token-edit";

it("measures only text before the native caret and respects the active prefix, split and threshold", () => {
  const display = "项目 @陈 ##岚 下周";
  const caret = display.indexOf(" 下周");
  expect(findMentionQuery(display,caret,["@", "##"]," ",1)).toEqual({start:6,end:9,prefix:"##",text:"岚"});
  expect(findMentionQuery(display,caret,["@", "##"]," ",2)).toBeUndefined();
  expect(findMentionQuery(display,display.length,["@", "##"]," ",0)).toBeUndefined();
});
it.each([
  ["to@al soon",5," ","to @alice soon"],
  ["line\n@al\nend",8," ","line\n@alice\nend"],
  ["to::@al",7,"::","to::@alice::"],
  ["to@al!",5,"","to@alice!"],
])("inserts a plain mention into %s", (display,caret,split,expected) => {
  const query=findMentionQuery(String(display),Number(caret),"@",String(split),0)!;
  expect(insertPlainMention(String(display),query,"alice",String(split)).model).toBe(expected);
});
it("keeps encoded IDs separate from labels and does not search inside an existing mention", () => {
  const spans=projectMentionParts(parseMentionParts("@[a] ##co tail"),()=>"林");
  const display=spans.map(item=>item.text).join("");
  expect(findMentionQuery(display,2,["@", "##"]," ",0,spans)).toBeUndefined();
  const query=findMentionQuery(display,7,["@", "##"]," ",1,spans)!;
  const result=insertAtomicMention(spans,query,42,"陈");
  expect(result.model).toBe("@[a] @[%23%23|!n:42] tail");
  expect(result.caret).toBe(7);
});
