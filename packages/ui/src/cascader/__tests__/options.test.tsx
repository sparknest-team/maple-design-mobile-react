import { expect,it } from "vitest";
import { buildOptionTree, checkedStatus, selectableLeaves } from "../options";

it("distinguishes typed values and duplicate leaves on different paths",()=>{
  const roots=[{value:"a",children:[{value:0},{value:"0"}]},{value:"b",children:[{value:0}]}];
  const tree=buildOptionTree(roots);
  expect(tree.lookup(0)?.raw).toBe(roots[0].children[0]);
  expect(tree.lookup("0")?.raw).toBe(roots[0].children[1]);
  expect(tree.lookup(["b",0])?.raw).toBe(roots[1].children[0]);
  expect(tree.lookup(["a",0])?.path.map(node=>node.label)).toEqual(["a","0"]);
});
it("uses mapped identity fields for object-valued paths, including lazy children",()=>{
  const config={fieldNames:{value:"id",label:"title",children:"nodes",isLeaf:"end"},lazy:true};
  const raw={id:{id:1},title:"West"};
  const parent=buildOptionTree([raw],config).roots[0];
  expect(parent.isLeaf).toBe(false);
  const leaf={id:{id:2},title:"Port",end:true};
  const loaded=new Map([[parent.key,[leaf]]]);
  const tree=buildOptionTree([raw],{...config,loaded});
  expect(tree.lookup([{id:1},{id:2}])?.raw).toBe(leaf);
  expect(tree.lookup({id:2})?.pathValue).toEqual([raw.id,leaf.id]);
});
it("excludes disabled descendants from partial and checked branch states",()=>{
  const raw=[{value:"root",children:[{value:1},{value:2},{value:3,disabled:true,children:[{value:4}]}]},
    {value:"empty",children:[{value:5,disabled:true}]}];
  const {roots,lookup}=buildOptionTree(raw);
  const leaves=selectableLeaves(roots[0]);
  expect(leaves.map(node=>node.value)).toEqual([1,2]);
  expect(lookup(4)?.disabled).toBe(true);
  expect(checkedStatus(roots[0],new Set([leaves[0].key]))).toEqual({checked:false,indeterminate:true});
  expect(checkedStatus(roots[0],new Set(leaves.map(node=>node.key))).checked).toBe(true);
  expect(roots[1].selectionDisabled).toBe(true);
  const strict=buildOptionTree(raw,{checkStrictly:true});
  expect(strict.lookup("empty")?.selectionDisabled).toBe(false);
  expect(checkedStatus(strict.roots[1],new Set([strict.roots[1].key]),true).checked).toBe(true);
});
