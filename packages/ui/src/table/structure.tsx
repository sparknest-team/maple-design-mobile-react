"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import {
  Children,
  Fragment,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { orderPhysicalColumns } from "./column-direction";
import { DataCell } from "./render/DataCell";
import { getFixedCls, getStyle } from "./render/cell-layout";
import { classes } from "./render/classes";
import type {
  TableDataWithRaw,
  TableColumnData,
  TableHeaderCellElementProps,
  TableHeaderCellElementRenderer,
  TableOperationColumn,
} from "./types";

export const TableDirection = createContext<"ltr" | "rtl" | undefined>(
  undefined,
);
function useDirection() {
  return useContext(TableDirection) ?? "ltr";
}
const TheadControl = forwardRef<
  HTMLTableSectionElement,
  ComponentPropsWithoutRef<"thead">
>((props, ref) => <thead {...props} ref={ref} />);
const TbodyControl = forwardRef<
  HTMLTableSectionElement,
  ComponentPropsWithoutRef<"tbody">
>((props, ref) => <tbody {...props} ref={ref} />);
interface TrProps extends ComponentPropsWithoutRef<"tr"> {
  expand?: boolean;
  empty?: boolean;
  checked?: boolean;
  record?: TableDataWithRaw;
  rowIndex?: number;
}
function flatten(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) =>
    isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment
      ? flatten(child.props.children)
      : [child],
  );
}
const TrControl = forwardRef<HTMLTableRowElement, TrProps>(function Tr(
  {
    expand,
    empty,
    checked,
    record: _record,
    rowIndex: _rowIndex,
    children,
    className,
    ...attrs
  },
  ref,
) {
  const dir = useDirection();
  return (
    <tr
      {...attrs}
      ref={ref}
      className={classes(
        "mp-table-tr",
        expand && "mp-table-tr-expand",
        empty && "mp-table-tr-empty",
        checked && "mp-table-tr-checked",
        className,
      )}
    >
      {dir === "rtl"
        ? orderPhysicalColumns(
            flatten(children),
            (child) => {
              if (!isValidElement<CellOptions>(child)) return undefined;
              const defaults = child.type === Th ? headerDefaults.current : child.type === Td ? cellDefaults.current : undefined;
              return (child.props.column ?? defaults?.column)?.fixed;
            },
            dir,
          )
        : children}
    </tr>
  );
});
interface CellOptions {
  column?: TableColumnData;
  dataColumns?: TableColumnData[];
  operations?: TableOperationColumn[];
}
type ThProps = ComponentPropsWithoutRef<"th"> & CellOptions & {
  headerActions?: ReactNode;
  resizeHandle?: ReactNode;
  semanticLabelId?: string;
  tableLayout?: "fixed" | "auto";
  renderHeaderCellElement?: TableHeaderCellElementRenderer;
};
const ThControl = forwardRef<HTMLTableCellElement, ThProps>(function Th(
  {
    column = {},
    dataColumns = [],
    operations = [],
    semanticLabelId,
    resizeHandle,
    headerActions,
    renderHeaderCellElement,
    tableLayout = "fixed",
    className,
    style,
    children,
    ...attrs
  },
  ref,
) {
  const dir = useDirection();
  const title = column.slots?.title ?? column.title;
  const titleNode = <span className="mp-table-th-title" id={semanticLabelId}>
    {children ?? (typeof title === "function" ? title() : title)}
  </span>;
  const hasActions = headerActions != null && headerActions !== false;
  const props: TableHeaderCellElementProps = {
    ...attrs,
    className: classes(
      "mp-table-th",
      getFixedCls("mp-table", column),
      column.cellClass,
      column.headerCellClass,
      className,
    ),
    style: {
      ...getStyle(column, { dataColumns, operations }, tableLayout, dir),
      ...column.cellStyle,
      ...column.headerCellStyle,
      ...style,
    },
    children: <>
      <div className={classes("mp-table-cell", hasActions && "mp-table-cell-with-actions")}>
        {hasActions ? <>
          <span className="mp-table-th-main">{titleNode}</span>
          <span className="mp-table-th-actions" role="presentation" onClick={event => event.stopPropagation()}>
            {headerActions}
          </span>
        </> : titleNode}
      </div>
      {resizeHandle}
    </>,
  };
  const custom = renderHeaderCellElement?.({ column, props, surface: "header" });
  if (!custom) return <th {...props} ref={ref} />;
  const Element = custom.type;
  return <Element key={custom.key} {...custom.props} ref={ref ?? custom.props.ref} />;
});
interface TdProps extends ComponentPropsWithoutRef<"td">, CellOptions {
  rowIndex?: number;
  record?: TableDataWithRaw;
  summary?: boolean;
  indentSize?: number;
  isFixedExpand?: boolean;
  containerWidth?: number;
  showExpandBtn?: boolean;
  renderExpandBtn?: (record: TableDataWithRaw) => ReactNode;
}
const TdControl = forwardRef<HTMLTableCellElement, TdProps>(function Td({
  column = {},
  dataColumns = [],
  operations = [],
  record = { key: "", raw: {} },
  rowIndex = 0,
  summary,
  indentSize,
  isFixedExpand,
  containerWidth,
  showExpandBtn,
  renderExpandBtn,
  ...attrs
}, ref) {
  const direction = useDirection();
  return (
    <DataCell
      {...attrs}
      ref={ref}
      layout={{
        prefix: "mp-table",
        columns: dataColumns,
        operations,
        mode: "fixed",
        direction,
      }}
      {...{ record, rowIndex, column, summary }}
      indent={indentSize}
      fixedExpandWidth={isFixedExpand ? containerWidth : undefined}
      expandButton={showExpandBtn ? renderExpandBtn?.(record) : undefined}
    />
  );
});
export type TheadInstance = HTMLTableSectionElement;
export type TbodyInstance = HTMLTableSectionElement;
export type TrInstance = HTMLTableRowElement;
export type ThInstance = HTMLTableCellElement;
export type TdInstance = HTMLTableCellElement;

const sectionProps = { className: String, style: Object };
const rowProps = { ...sectionProps, expand: Boolean, empty: Boolean, checked: Boolean, record: Object, rowIndex: Number };
const cellProps = {
  ...sectionProps, column: Object, dataColumns: Array, operations: Array,
  colSpan: Number, rowSpan: Number, headers: String,
};
const headerDefaults: { current: Partial<ThProps> } = { current: {} };
const cellDefaults: { current: Partial<TdProps> } = { current: {} };
export const Thead = withPropsDefaults<ComponentPropsWithoutRef<"thead">, TheadInstance>(TheadControl, sectionProps);
export const Tbody = withPropsDefaults<ComponentPropsWithoutRef<"tbody">, TbodyInstance>(TbodyControl, sectionProps);
export const Tr = withPropsDefaults<TrProps, TrInstance>(TrControl, rowProps);
export const Th = withPropsDefaults<ThProps, ThInstance>(ThControl, {
  ...cellProps, scope: String, semanticLabelId: String, tableLayout: String, resizeHandle: Object,
}, headerDefaults);
export const Td = withPropsDefaults<TdProps, TdInstance>(TdControl, {
  ...cellProps, record: Object, rowIndex: Number, summary: Boolean, indentSize: Number,
  isFixedExpand: Boolean, containerWidth: Number, showExpandBtn: Boolean, renderExpandBtn: Function,
}, cellDefaults);
