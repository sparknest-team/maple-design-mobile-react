import { expect,it } from "vitest";
import { canConfirm,changeColumn,getPicked,keyTarget,resolveColumns } from "../selection";
it("retains zero and empty values, falls back to text, and keeps original option identities",()=>{
  const empty={value:"",text:"None"},zero={value:0,text:"Zero"};
  const columns=resolveColumns([[empty,zero],[{text:"West"}]],[0],{});
  expect(getPicked(columns)).toEqual([[0,"West"],[1,0],[zero,{text:"West"}]]);
  expect(getPicked(columns)[2][0]).toBe(zero);
  expect(getPicked(changeColumn(columns,0,0,{}))[0]).toEqual(["","West"]);
});
it("rebuilds only descendants after an ancestor changes and honors the column limit",()=>{
  const source=[{id:"a",nodes:[{id:"shared"},{id:"old"}]},{id:"b",nodes:[{id:"first",nodes:[{id:"leaf"}]},{id:"old"}]}];
  const config={cascade:true,fieldNames:{value:"id",children:"nodes"},columnsCount:"2"};
  const columns=resolveColumns(source,["a","old"],config);
  expect(getPicked(columns,config.fieldNames)[0]).toEqual(["a","old"]);
  const next=changeColumn(columns,0,1,config);
  expect(getPicked(next,config.fieldNames)[0]).toEqual(["b","first"]);
  expect(getPicked(resolveColumns(source,["b"],{...config,columnsCount:3}),config.fieldNames)[0]).toEqual(["b","first","leaf"]);
});
it("preserves a disabled initial option, blocks confirm and skips disabled items on keyboard navigation",()=>{
  const options=[{text:"One",off:true},{text:"Two"},{text:"Three",off:true},{text:"Four"}];
  const config={fieldNames:{disabled:"off"}};
  const columns=resolveColumns([options],[],config);
  expect(canConfirm(columns,config.fieldNames)).toBe(false);
  expect(keyTarget(columns[0],"Home",config.fieldNames)).toBe(1);
  const next=changeColumn(columns,0,1,config);
  expect(keyTarget(next[0],"ArrowDown",config.fieldNames)).toBe(3);
  expect(changeColumn(next,0,2,config)).toBe(next);
  expect(canConfirm(next,config.fieldNames)).toBe(true);
  expect(canConfirm(resolveColumns([[]],[],{}))).toBe(false);
  expect(resolveColumns([options],[],{columnsCount:0})).toEqual([]);
});
