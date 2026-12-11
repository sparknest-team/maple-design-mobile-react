import { useRef, useState } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { buildOptionTree, checkedStatus, selectableLeaves } from "./options";
import type { CascaderFieldNames, CascaderOption, CascaderOptionInfo, CascaderValue } from "./options";
import { useLazyOptions, type CascaderLoader } from "./use-lazy-options";

type Choice = CascaderValue | CascaderValue[];
export type CascaderModel = CascaderValue | Choice[];
export interface CascaderPanelStateProps {
  options?: readonly CascaderOption[];
  value?: CascaderModel;
  defaultValue?: CascaderModel;
  multiple?: boolean;
  pathMode?: boolean;
  checkStrictly?: boolean;
  expandChild?: boolean;
  fieldNames?: CascaderFieldNames;
  loadMore?: CascaderLoader;
  onValueChange?: (value: CascaderModel) => void;
  onChange?: (value: CascaderModel) => void;
}
const emptyOptions: readonly CascaderOption[] = [];

export function cascaderChoices(value: CascaderModel | undefined, multiple: boolean, pathMode: boolean): Choice[] {
  if (!Array.isArray(value)) return value == null || value === "" ? [] : [value];
  if (pathMode && !multiple && value.length && !Array.isArray(value[0])) return [value as CascaderValue[]];
  return value;
}

export function useCascaderOptions({ options = emptyOptions, fieldNames, loadMore, checkStrictly }: CascaderPanelStateProps, blocked = false, canLoad?: () => boolean) {
  const lazy = useLazyOptions(options, loadMore, fieldNames, blocked, canLoad);
  const tree = buildOptionTree(options, { fieldNames, checkStrictly, lazy: !!loadMore, loaded: lazy.loaded });
  return { tree, lazy };
}

export function useCascaderPanel(props: CascaderPanelStateProps) {
  const model = useCascaderOptions(props);
  return usePanelSelection(props, model);
}

export function usePanelSelection(props: CascaderPanelStateProps, { tree, lazy }: ReturnType<typeof useCascaderOptions>, options: {showSelectionOnOpen?: boolean; readValue?: () => CascaderModel | undefined; canInteract?: () => boolean} = {}) {
  const { checkStrictly = false, multiple = false, pathMode = false } = props;
  const [localValue, setLocalValue] = useState(props.defaultValue);
  const [browsedPath, setPath] = useState<string[]>();
  const controlled = Object.hasOwn(props, "value");
  const value = controlled ? props.value : localValue;
  const pending = useRef(localValue);
  useLayoutEffect(() => { pending.current = localValue; }, [localValue]);
  function selectedKeys(choices: Choice[]) {
    const keys = new Set<string>();
    for (const choice of choices) {
      const node = tree.lookup(choice);
      if (node) keys.add(node.key);
    }
    return keys;
  }
  const values = cascaderChoices(value, multiple, pathMode);
  const selected = selectedKeys(values);
  const last = values.at(-1);
  const initialPath = options.showSelectionOnOpen && last !== undefined ? tree.lookup(last)?.path : undefined;
  const path = browsedPath ?? initialPath?.map(node => node.key) ?? [];
  const columns = [tree.roots];
  const expanded = new Set<string>();
  for (const key of path) {
    const node = tree.byKey.get(key);
    if (!node || node.disabled) break;
    expanded.add(key);
    if (node.children) columns.push(node.children);
  }

  function expand(node: CascaderOptionInfo) {
    if (options.canInteract?.() === false || node.disabled) return Promise.resolve();
    let target = node;
    while (props.expandChild && target.children?.length) target = target.children[0];
    setPath(target.path.map(part => part.key));
    return lazy.load(node);
  }

  function status(node: CascaderOptionInfo) {
    return checkedStatus(node, selected, !multiple || checkStrictly);
  }

  function select(node: CascaderOptionInfo) {
    if (options.canInteract?.() === false || node.disabled || (multiple && node.selectionDisabled) || (!multiple && !checkStrictly && !node.isLeaf)) return;
    const choice = (item: CascaderOptionInfo) => pathMode ? item.pathValue : item.value;
    let next: CascaderModel;
    if (!multiple) {
      next = choice(node);
    } else {
      const affected = checkStrictly ? [node] : selectableLeaves(node);
      const accepted = options.readValue ? options.readValue() : controlled ? props.value : pending.current;
      const current = accepted === value ? values : cascaderChoices(accepted, multiple, pathMode);
      const checked = current === values ? selected : selectedKeys(current);
      if (checkedStatus(node, checked, checkStrictly).checked) {
        const removing = new Set(affected.map(item => item.key));
        next = current.filter(value => !removing.has(tree.lookup(value)?.key ?? ""));
      } else {
        next = [...current, ...affected.filter(item => !checked.has(item.key)).map(choice)];
      }
      if (next.length === 0) setPath([]);
    }
    if (!controlled) {
      pending.current = next;
      setLocalValue(next);
    }
    props.onValueChange?.(next);
    props.onChange?.(next);
  }

  return { tree, columns, expanded, expand, select, status, canInteract: options.canInteract, isPending: lazy.isPending };
}
