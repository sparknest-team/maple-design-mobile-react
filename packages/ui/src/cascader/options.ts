import type { ReactNode } from "react";
import type { TagProps } from "../tag";

export type CascaderValue = string | number | Record<string, unknown>;
export interface CascaderOption {
  label?: string;
  value?: CascaderValue;
  disabled?: boolean;
  isLeaf?: boolean;
  children?: readonly CascaderOption[];
  render?: () => ReactNode;
  tagProps?: TagProps;
  [key: string]: unknown;
}
export type CascaderFieldNames = Partial<Record<"label"|"value"|"disabled"|"isLeaf"|"children"|"render"|"tagProps",string>>;
export interface CascaderOptionInfo {
  raw: CascaderOption;
  value: CascaderValue;
  key: string;
  label: string;
  disabled: boolean;
  selectionDisabled: boolean;
  isLeaf: boolean;
  level: number;
  index: number;
  parent?: CascaderOptionInfo;
  path: CascaderOptionInfo[];
  pathValue: CascaderValue[];
  children?: CascaderOptionInfo[];
  totalLeafOptions?: number;
  render?: () => ReactNode;
  tagProps?: TagProps;
}
function identity(value: CascaderValue, field: string) {
  const id = typeof value === "object" && value !== null ? value[field] : value;
  return JSON.stringify([typeof id,id]);
}
export function buildOptionTree(source: readonly CascaderOption[], config: {
  fieldNames?: CascaderFieldNames;
  checkStrictly?: boolean;
  lazy?: boolean;
  loaded?: ReadonlyMap<string, readonly CascaderOption[]>;
} = {}) {
  const fields = { label:"label",value:"value",disabled:"disabled",isLeaf:"isLeaf",children:"children",render:"render",tagProps:"tagProps",...config.fieldNames };
  const byKey = new Map<string,CascaderOptionInfo>(), byValue = new Map<string,CascaderOptionInfo>();
  function visit(list: readonly CascaderOption[], parent?: CascaderOptionInfo): CascaderOptionInfo[] {
    return list.map((raw,index) => {
      const value = raw[fields.value] as CascaderValue;
      const pathValue = [...(parent?.pathValue ?? []),value];
      const key = JSON.stringify(pathValue.map(part => identity(part,fields.value)));
      const inline = raw[fields.children] as readonly CascaderOption[] | undefined;
      const lazyBranch = config.lazy && !raw[fields.isLeaf];
      const children = inline?.length ? inline : lazyBranch ? config.loaded?.get(key) : undefined;
      const node: CascaderOptionInfo = { raw,value,key,index,pathValue,parent,path:[],level:parent?.path.length ?? 0,
        label:String(raw[fields.label] ?? value),disabled:!!(parent?.disabled || raw[fields.disabled]),
        isLeaf:!(inline?.length || lazyBranch),selectionDisabled:false,render:raw[fields.render] as CascaderOption["render"],
        tagProps:raw[fields.tagProps] as TagProps | undefined };
      node.path = [...(parent?.path ?? []),node];
      if (children) {
        node.children = visit(children,node);
        if (!node.disabled) {
          node.totalLeafOptions=node.children.reduce((sum,child)=>sum+(child.disabled || child.selectionDisabled ? 0 : child.totalLeafOptions ?? Number(child.isLeaf)),0);
          node.selectionDisabled=!config.checkStrictly && node.totalLeafOptions===0;
        }
      }
      byKey.set(key,node);
      if (node.isLeaf || config.checkStrictly) {
        const id=identity(value,fields.value);
        if (!byValue.has(id)) byValue.set(id,node);
      }
      return node;
    });
  }
  const roots=visit(source);
  function lookup(value: CascaderValue | readonly CascaderValue[]) {
    if (Array.isArray(value)) {
      const node = byKey.get(JSON.stringify(value.map(part => identity(part, fields.value))));
      return node?.isLeaf || config.checkStrictly ? node : undefined;
    }
    return byValue.get(identity(value as CascaderValue,fields.value));
  }
  function selectionKey(value: CascaderValue | CascaderValue[]) {
    const match = lookup(value);
    if (match) return match.key;
    return JSON.stringify((Array.isArray(value) ? value : [value]).map(part => identity(part, fields.value)));
  }
  return {roots,byKey,lookup,selectionKey};
}
export function selectableLeaves(node: CascaderOptionInfo): CascaderOptionInfo[] {
  if (node.disabled || node.selectionDisabled) return [];
  if (node.isLeaf) return [node];
  return node.children?.flatMap(selectableLeaves) ?? [];
}
export function checkedStatus(node: CascaderOptionInfo, selected: ReadonlySet<string>, strict=false) {
  if (node.isLeaf || strict) return {checked:selected.has(node.key),indeterminate:false};
  const leaves=selectableLeaves(node);
  const count=leaves.filter(leaf=>selected.has(leaf.key)).length;
  return {checked:count>0 && count===leaves.length,indeterminate:count>0 && count<leaves.length};
}
