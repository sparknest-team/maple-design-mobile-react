import { resolvePropsDefaults, updatePropsDefaults } from "../_utils/with-props-defaults";
import { Children, Fragment, isValidElement, useState, type ComponentRef, type ReactNode } from "react";
import type { TableColumnData } from "./types";

type ColumnSlots = NonNullable<TableColumnData["slots"]>;
export interface TableColumnProps extends Omit<
  TableColumnData,
  "children" | "parent"
> {
  children?: ReactNode;
  renderTitle?: ColumnSlots["title"];
  renderCell?: ColumnSlots["cell"];
}

// Root and subpath entry points can come from separate module graphs.
const columnMarker = Symbol.for("@maple-design/ui-react/Table.Column");
function ColumnDeclaration(_props: TableColumnProps) {
  return null;
}
const columnProps = {
  dataIndex: String, title: String, width: Number, minWidth: Number, align: String,
  fixed: String, ellipsis: Boolean, sortable: Object, filterable: Object, tooltip: Object,
  cellClass: Object, headerCellClass: Object, bodyCellClass: Object, summaryCellClass: Object,
  cellStyle: Object, headerCellStyle: Object, bodyCellStyle: Object, summaryCellStyle: Object,
  index: Number, render: Function, slotName: String, titleSlotName: String, slots: Object,
  renderCell: Function, renderTitle: Function,
};
interface ColumnDefaults {
  props: Partial<TableColumnProps>;
  revision: number;
}
const defaults: ColumnDefaults = { props: {}, revision: 0 };
export const TableColumn = Object.assign(ColumnDeclaration, {
  [columnMarker]: defaults,
  setPropsDefaults(next: Partial<TableColumnProps>) {
    defaults.props = updatePropsDefaults(defaults.props, next, columnProps);
    defaults.revision++;
  },
});

// Column declarations are consumed by Table and have no mounted ref target.
export type TableColumnInstance = ComponentRef<typeof TableColumn>;

function collectColumns(nodes: ReactNode, sources: Set<ColumnDefaults>): TableColumnData[] {
  const columns: TableColumnData[] = [];
  function visit(child: ReactNode) {
    if (!isValidElement<TableColumnProps>(child)) return;
    if (child.type === Fragment) {
      Children.forEach(child.props.children, visit);
      return;
    }
    if (typeof child.type !== "function" || !(columnMarker in child.type)) return;
    const marker = child.type[columnMarker] as ColumnDefaults | true;
    const defaults = marker === true ? undefined : marker;
    if (defaults) sources.add(defaults);
    const resolved = defaults ? resolvePropsDefaults(child.props, defaults.props) : child.props;
    const {children, renderCell, renderTitle, slots, ...props} = resolved;
    const column: TableColumnData = { ...props };
    const nested = collectColumns(children, sources);
    if (nested.length) column.children = nested;
    if (slots || renderCell || renderTitle) {
      column.slots = { ...slots, cell: renderCell ?? slots?.cell, title: renderTitle ?? slots?.title };
    }
    columns.push(column);
  }
  Children.forEach(nodes, visit);
  return columns;
}

function readColumns(nodes: ReactNode) {
  const sources = new Set<ColumnDefaults>();
  const columns = collectColumns(nodes, sources);
  const versions = Array.from(sources, source => ({source, revision: source.revision}));
  return {nodes, columns, versions};
}

export function useDeclaredColumns(nodes: ReactNode): TableColumnData[] {
  const [cached, setCached] = useState(() => readColumns(nodes));
  if (nodes !== cached.nodes || cached.versions.some(({source, revision}) => source.revision !== revision)) {
    const next = readColumns(nodes);
    setCached(next);
    return next.columns;
  }
  return cached.columns;
}

export function hasTableContent(nodes: ReactNode): boolean {
  return Children.toArray(nodes).some((node) => {
    if (!isValidElement<{ children?: ReactNode }>(node))
      return typeof node !== "string" || node.trim().length > 0;
    if (node.type === Fragment) return hasTableContent(node.props.children);
    return typeof node.type !== "function" || !(columnMarker in node.type);
  });
}
