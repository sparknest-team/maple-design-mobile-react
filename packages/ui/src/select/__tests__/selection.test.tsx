import { expect, it, vi } from "vitest";
import { filterOptions, optionCatalog, optionKey, type SelectOption } from "../options";
import { chooseOption, clearSelection } from "../selection";

it("keeps typed keys, nested groups, original records and the first matching label", () => {
  const item = Object.freeze({code:{code:0}, text:"Harbor", locked:true});
  const options: readonly SelectOption[] = Object.freeze([1, "1", false, "false", {isGroup:true, label:"Ports", options:[item]},
    {code:{code:0}, text:"Later"}, {isGroup:true, label:"Empty", options:[]}]);
  const catalog = optionCatalog(options, {value:"code", label:"text", disabled:"locked"});
  expect(catalog.byKey.size).toBe(5);
  expect(catalog.entries.length).toBe(6);
  expect(catalog.byKey.get(optionKey({code:0},"code"))).toMatchObject({label:"Harbor",disabled:true,raw:item});
  const filter = vi.fn((_query:string, raw:unknown) => raw === item);
  expect(filterOptions(catalog.entries,"needle",filter)).toMatchObject([{label:"Ports",options:[{raw:item}]}]);
  expect(filterOptions(catalog.entries,"harb")).toHaveLength(1);
  expect(filterOptions(catalog.entries,"harb",true,["label"],true)).toEqual([]);
  expect(filterOptions(catalog.entries,"1",true,["value"])).toHaveLength(2);
});

it("preserves primitive types and locked selections, removes at the limit, and never mutates input", () => {
  const catalog = optionCatalog([false,0,"0",{value:"locked",disabled:true}]);
  const locked = catalog.byKey.get(optionKey("locked"))!;
  const zero = catalog.byKey.get(optionKey(0))!;
  const current = ["locked", false];
  Object.freeze(current);
  expect(chooseOption(current,locked,catalog,true)).toEqual({kind:"unchanged"});
  expect(chooseOption(current,zero,catalog,true,2)).toEqual({kind:"limit"});
  expect(chooseOption(current,catalog.byKey.get(optionKey(false))!,catalog,true,2)).toEqual({kind:"change",value:["locked"]});
  expect(chooseOption("0",zero,catalog,false)).toEqual({kind:"change",value:0});
  expect(clearSelection(current,catalog,true,["replacement"])).toEqual(["locked"]);
  expect(clearSelection("locked",catalog,false,0)).toBe("locked");
});

it("resolves single clear against current options and preserves explicit empty results", () => {
  const before = optionCatalog(["a"]), after = optionCatalog(["a",""]);
  expect(clearSelection("a",before,false)).toBe("");
  expect(clearSelection("a",after,false)).toBeUndefined();
  for (const empty of [false,0,"",null]) expect(clearSelection("a",after,false,empty)).toBe(empty);
  expect(clearSelection("a",before,false,() => undefined)).toBeUndefined();
  expect(clearSelection(["a"],after,true,() => "invalid")).toEqual([]);
  expect(clearSelection(["a"],after,true,() => false,[false])).toBe(false);
});

it("returns an independent array on every clear even if the factory reuses its result", () => {
  const catalog = optionCatalog(["a"]);
  const configured = ["default"];
  for (const override of [configured, () => configured]) {
    const result = clearSelection(["a"], catalog, true, override);
    if (!Array.isArray(result)) throw Error("Expected array");
    result.push("changed");
    expect(clearSelection(["a"], catalog, true, override)).toEqual(["default"]);
    expect(configured).toEqual(["default"]);
  }
});
