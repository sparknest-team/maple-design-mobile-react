export type PickerValue = string | number;
export interface PickerColumnOption {
  text?: PickerValue;
  value?: PickerValue;
  children?: readonly PickerColumnOption[];
  disabled?: boolean;
  className?: string;
  textClassName?: string;
  [key: string]: unknown;
}
export interface PickerFieldNames { label?: string; value?: string; children?: string; disabled?: string }
export type PickerColumns = readonly PickerColumnOption[] | readonly (readonly PickerColumnOption[])[];
export interface PickerColumn { options: readonly PickerColumnOption[]; index: number }
export type PickerSelection = [values: PickerValue[], indexes: number[], options: PickerColumnOption[]];

export function optionText(option: PickerColumnOption, fields?: PickerFieldNames) {
  return option[fields?.label ?? "text"] as PickerValue | undefined;
}
export function optionValue(option: PickerColumnOption, fields?: PickerFieldNames) {
  return (option[fields?.value ?? "value"] ?? optionText(option, fields)) as PickerValue;
}
export function optionDisabled(option: PickerColumnOption, fields?: PickerFieldNames) {
  return Boolean(option[fields?.disabled ?? "disabled"]);
}
function children(option: PickerColumnOption | undefined, fields?: PickerFieldNames): readonly PickerColumnOption[] {
  const list = option?.[fields?.children ?? "children"];
  return Array.isArray(list) ? list : [];
}
interface LayoutOptions { cascade?: boolean; columnsCount?: number | string; fieldNames?: PickerFieldNames }
export function resolveColumns(source: PickerColumns, values: readonly PickerValue[], config: LayoutOptions): PickerColumn[] {
  const limit = config.columnsCount == null ? Infinity : Math.max(0,Math.floor(Number(config.columnsCount)) || 0);
  const columns: PickerColumn[] = [];
  function append(options: readonly PickerColumnOption[]) {
    const value = values[columns.length];
    const index = Math.max(0, options.findIndex(option => optionValue(option, config.fieldNames) === value));
    columns.push({options,index});
    return options[index];
  }
  if (config.cascade) {
    let options = source as readonly PickerColumnOption[];
    const visited = new Set<readonly PickerColumnOption[]>();
    while (options.length && columns.length < limit && !visited.has(options)) {
      visited.add(options);
      options = children(append(options),config.fieldNames);
    }
  } else {
    const lists = source.length && !Array.isArray(source[0]) ? [source as readonly PickerColumnOption[]] : source as readonly (readonly PickerColumnOption[])[];
    for (const options of lists.slice(0,limit)) append(options);
  }
  return columns;
}
export function changeColumn(columns: readonly PickerColumn[], columnIndex: number, index: number, config: LayoutOptions) {
  const option = columns[columnIndex]?.options[index];
  if (!option || optionDisabled(option, config.fieldNames)) return columns;
  return positionColumn(columns, columnIndex, index, config);
}
export function positionColumn(columns: readonly PickerColumn[], columnIndex: number, index: number, config: LayoutOptions) {
  const column = columns[columnIndex];
  const option = column?.options[index];
  if (!option || index === column.index) return columns;
  const next = columns.slice();
  next[columnIndex] = {options:column.options,index};
  if (config.cascade) {
    const remaining = config.columnsCount == null ? undefined : Number(config.columnsCount) - columnIndex - 1;
    next.splice(columnIndex+1,Infinity,...resolveColumns(children(option,config.fieldNames),[],{...config,columnsCount:remaining}));
  }
  return next;
}
export function getPicked(columns: readonly PickerColumn[], fields?: PickerFieldNames): PickerSelection {
  const result: PickerSelection = [[],[],[]];
  for (const {options,index} of columns) {
    const option = options[index];
    if (option) { result[0].push(optionValue(option,fields)); result[1].push(index); result[2].push(option); }
  }
  return result;
}
export function canConfirm(columns: readonly PickerColumn[], fields?: PickerFieldNames) {
  return columns.length > 0 && columns.every(({options,index}) => options[index] && !optionDisabled(options[index],fields));
}
export function keyTarget(column: PickerColumn, key: string, fields?: PickerFieldNames) {
  const enabled = column.options.flatMap((option,i) => optionDisabled(option,fields) ? [] : [i]);
  switch (key) {
    case "Home": return enabled[0];
    case "End": return enabled.at(-1);
    case "ArrowDown": return enabled.find(i => i > column.index);
    case "ArrowUp": return enabled.reverse().find(i => i < column.index);
    default: return undefined;
  }
}
