"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { tableProps } from "./props";
import {forwardRef, Fragment, useId, useState, useImperativeHandle, useRef, type HTMLAttributes, type ReactNode, type Ref} from "react";
import type {ComponentSize} from "@maple-design/shared-react";
import {Loading, type LoadingProps} from "../loading";
import {Empty} from "../empty";
import {TablePagination} from "./desktop/TablePagination";
import {TableColumn, hasTableContent, useDeclaredColumns} from "./TableColumn";
import {TableDirection, Thead, Tbody, Tr, Th, Td} from "./structure";
import {buildHeaderAssociations} from "./header-association";
import type { TableBodyRenderer, TableCellElementRenderer, TableHeadRenderer, TableHeaderCellElementRenderer, TableRowRenderer } from "./types";
import {orderPhysicalColumns} from "./column-direction";
import {DEFAULT_OPERATION_WIDTH,updateColumnsWidth} from "./hooks/use-columns-layout";
import {TableViewport, type TableViewportProps} from "./layout/TableViewport";
import {useCoreViewport} from "./layout/use-core-viewport";
import {getGroupColumns} from "./render/columns";
import {classes as rowClasses} from "./render/classes";
import { SummaryRows } from "./features/summary/SummaryRows";
import { buildSummaryRows, type TableSummary } from "./features/summary/data";
import { buildCellSpans, type TableSpanMethod } from "./features/span/cell-spans";
import {useTableEvents, type TableInteractionEvents} from "./render/use-table-events";
import {DataCell, type CellScope} from "./render/DataCell";
import {ExpandButton} from "./features/expansion/ExpandButton";
import {useExpand} from "./features/expansion/state";
import {useLazyData, type TableLoadMore} from "./features/expansion/use-lazy-data";
import {useRowSelection} from "./features/selection/state";
import {SelectionCell,SelectionHeader} from "./features/selection/SelectionCells";
import {getFixedCls,getOperationStyle} from "./render/cell-layout";
import {getColumnLayoutKey, getExtraColumnWidth, isTableExtraColumn, markTableExtraColumn, resolveExtraColumnConfig, type TableExtraColumnConfig} from "./extra-column";
import {useRowDrag} from "./features/drag/use-row-drag";
import {pageTableRows} from "./features/pagination/compute";
import {useTableFilters} from "./features/filter";
import {copyFilters} from "./features/filter/compute";
import {prepareRows, rawRow} from "./features/rows";
import {useTableSorting, type TableSortDirection} from "./features/sort";
import {ColumnResizeHandle} from "./desktop/ColumnResizeHandle";
import { tableDefaults } from "../locale/defaults/table";
import { useI18n } from "../locale/runtime";
import {VirtualViewport,type VirtualViewportOptions} from "./features/virtual/VirtualViewport";
import {createVirtualRowPlan,type VirtualRowPositions} from "./features/virtual/row-plan";
import {SortTitle} from "./desktop/SortTitle";
import {useTablePage} from "./features/pagination/state";
import type {TableComponents, TableDraggable, TableBorder, TableChangeExtra, TableColumnData, TableData, TableDataWithRaw, TablePaginationConfig, TablePaginationSlotProps, TableRowKey, TableOperationColumn} from "./types";

export interface TableInstance extends HTMLDivElement {
  expand(keys:TableRowKey | TableRowKey[], expanded?:boolean):void;
  expandAll(expanded?:boolean):void;
  select(keys: TableRowKey | TableRowKey[], checked?: boolean): void;
  selectAll(checked?: boolean): void;
  clearFilters(fields?: string | string[]): void;
  resetFilters(fields?: string | string[]): void;
  clearSorters(): void;
  resetSorters(): void;
}
type SelectionOptions = Omit<Parameters<typeof useRowSelection>[0], "rows" | "page">;
type ExpansionOptions = Omit<Parameters<typeof useExpand>[0], "allRowKeys">;
export interface TableProps extends Omit<HTMLAttributes<HTMLDivElement>, "dir" | "onChange" | "onSelect" | "draggable">, SelectionOptions, ExpansionOptions, TableInteractionEvents {
  components?: TableComponents;
  draggable?: TableDraggable;
  renderDragHandleIcon?: () => ReactNode;
  loadMore?: TableLoadMore;
  indentSize?: number;
  showEmptyTree?: boolean;
  hideExpandButtonOnEmpty?: boolean;
  renderExpandRow?: (record:TableData)=>ReactNode;
  renderExpandIcon?: (expanded:boolean,record:TableData)=>ReactNode;
  ref?: Ref<TableInstance>;
  onFilterChange?: (field: string, values: string[]) => void;
  onSorterChange?: (field: string, direction: TableSortDirection) => void;
  onChange?: (current: TableData[], extra: TableChangeExtra, sorted: TableDataWithRaw[]) => void;
  dir?: "ltr" | "rtl";
  columns?: TableColumnData[];
  data?: TableData[];
  rowKey?: string;
  rowClass?: TableColumnData["cellClass"] | ((record: TableData, rowIndex: number) => TableColumnData["cellClass"]);
  showHeader?: boolean;
  size?: ComponentSize;
  bordered?: boolean | TableBorder;
  stripe?: boolean;
  hoverable?: boolean;
  loading?: boolean | Omit<LoadingProps,"children">;
  columnResizable?: boolean;
  onColumnResize?: (dataIndex:string, width:number)=>void;
  virtualListProps?: VirtualViewportOptions;
  fit?: boolean;
  tableLayout?: "fixed" | "auto";
  height?: number | string;
  maxHeight?: number | string;
  empty?: ReactNode;
  footer?: ReactNode;
  pagination?: boolean | TablePaginationConfig;
  scrollbar?: TableViewportProps["scrollbar"];
  stickyHeader?: boolean | number;
  stickyPagination?: boolean | number;
  paginationLeft?: ReactNode;
  paginationRight?: ReactNode;
  renderPagination?: (scope: TablePaginationSlotProps) => ReactNode;
  onPageChange?: (page:number) => void;
  onPageSizeChange?: (size:number) => void;
  renderCell?: (scope:CellScope) => ReactNode;
  renderCellElement?: TableCellElementRenderer;
  renderHeaderCellElement?: TableHeaderCellElementRenderer;
  renderHead?: TableHeadRenderer;
  renderBody?: TableBodyRenderer;
  renderRow?: TableRowRenderer;
  summary?: TableSummary;
  summaryText?: string;
  spanAll?: boolean;
  spanMethod?: TableSpanMethod;
  summarySpanMethod?: TableSpanMethod;
  renderSummaryCell?: (scope:CellScope) => ReactNode;
  extraColumn?: boolean | TableExtraColumnConfig;
  /** Reserved for row numbering, matching the mobile Table contract. */
  rowNumber?: boolean | object;
  filterIconAlignLeft?: boolean;
  renderActions?: (scope: { column: TableColumnData; dataIndex: string }) => ReactNode;
  renderExtraHeader?: (column: TableColumnData) => ReactNode;
  renderExtraCell?: (scope: CellScope) => ReactNode;
  cellSlots?: Record<string,(scope:CellScope) => ReactNode>;
}
const TableRoot = forwardRef<TableInstance, TableProps>(function Table({expandable,expandedKeys,defaultExpandedKeys,defaultExpandAllRows,onExpand,onExpandedChange,onExpandedKeysChange,
  components,draggable,renderDragHandleIcon,loadMore,indentSize=16,showEmptyTree,hideExpandButtonOnEmpty,renderExpandRow,renderExpandIcon,rowSelection,selectedKeys,defaultSelectedKeys,onSelect,onSelectAll,onSelectionChange,onSelectedKeysChange,onFilterChange,onSorterChange,onChange,columns=[],data=[],rowKey="key",showHeader=true,stickyHeader=false,tableLayout:requestedLayout="fixed",fit=true,scrollbar,virtualListProps,columnResizable,onColumnResize,dir,height,maxHeight,size="md",bordered=true,stripe,hoverable=true,loading=false,
  empty,footer,pagination=true,stickyPagination,paginationLeft,paginationRight,renderPagination,onPageChange,onPageSizeChange,onCellClick,onRowClick,onRowDoubleClick,onRowContextMenu,onRowTouchStart,onRowTouchEnd,onRowTouchCancel,
  onCellDoubleClick,onCellContextMenu,onCellMouseEnter,onCellMouseLeave,onHeaderClick,
  spanMethod,spanAll=false,summary,summaryText="Summary",summarySpanMethod,renderSummaryCell,rowClass,renderCell,renderCellElement,renderHeaderCellElement,renderHead,renderBody,renderRow:customRow,cellSlots,extraColumn,rowNumber: _rowNumber,filterIconAlignLeft: _filterIconAlignLeft,renderActions,renderExtraHeader,renderExtraCell,children,className,...attrs}, ref) {
  const id=useId();
  const interaction=useTableEvents({onRowClick,onRowDoubleClick,onRowContextMenu,onRowTouchStart,onRowTouchEnd,onRowTouchCancel,
    onCellClick,onCellDoubleClick,onCellContextMenu,onCellMouseEnter,onCellMouseLeave,onHeaderClick});
  const {t}=useI18n(tableDefaults);
  const structural=hasTableContent(children);
  const splitStickyHeader = !structural && !virtualListProps && showHeader && stickyHeader !== false && height == null && maxHeight == null;
  const sizing=useCoreViewport(requestedLayout==="auto" && !splitStickyHeader,dir,showHeader && !splitStickyHeader ? stickyHeader : false);
  const direction=sizing.dir;
  const headerPanel=useRef<HTMLDivElement>(null);
  const syncHeaderScroll = () => {
    const panel = headerPanel.current;
    const viewport = sizing.viewport.current;
    if (panel && viewport && panel.scrollLeft !== viewport.scrollLeft) {
      panel.scrollLeft = viewport.scrollLeft;
    }
  };
  const handleViewportScroll = () => {
    sizing.onScroll();
    syncHeaderScroll();
  };
  const [resizing,setResizing]=useState<string | null>(null);
  const resizeOwner=useRef<HTMLElement | null>(null);
  const [columnWidths,setColumnWidths]=useState<Record<string,number>>(()=>Object.create(null));
  function resizeColumn(field:string,width:number) {
    setColumnWidths(previous=>Object.assign(Object.create(null),previous,{[field]:width}));
    onColumnResize?.(field,width);
  }
  const declared=useDeclaredColumns(children);
  const baseColumns = declared.length ? declared : columns;
  const extra = resolveExtraColumnConfig(extraColumn);
  const width = getExtraColumnWidth(size, extra.width);
  const displayColumns = extra.enabled ? [...baseColumns, markTableExtraColumn<TableColumnData>({
    dataIndex: extra.dataIndex, title: "", fixed: extra.fixed, align: extra.align, width,
    cellClass: "mp-table-extra-column-cell", headerCellClass: "mp-table-extra-column-cell",
    slotName: "extra-column-cell", render: () => null,
    cellStyle: requestedLayout === "auto" ? { width, minWidth: width, maxWidth: width } : undefined,
  })] : baseColumns;
  const {dataColumns,groupColumns}=getGroupColumns(displayColumns,new Map(),columnWidths,direction);
  const businessColumns = extra.enabled ? dataColumns.filter(column => !isTableExtraColumn(column)) : dataColumns;
  const slots = renderExtraCell ? {...cellSlots, "extra-column-cell": renderExtraCell} : cellSlots;
  const tableLayout = maxHeight != null || splitStickyHeader || dataColumns.some(column=>column.ellipsis) ? "fixed" : requestedLayout;
  const hasFixedColumn = dataColumns.some(column => column.fixed);
  const operation: TableOperationColumn = {name:rowSelection?.type === "radio" ? "selection-radio" : "selection-checkbox",
    title:rowSelection?.title, width:rowSelection?.width ?? 40, fixed:!!(rowSelection?.fixed || hasFixedColumn)};
  const expandOperation: TableOperationColumn = {name:"expand",title:expandable?.title,width:expandable?.width ?? 40,
    fixed:!!(expandable?.fixed || hasFixedColumn)};
  const dragMode = draggable ? draggable.type ?? "row" : undefined;
  const handleOperation: TableOperationColumn = {name:"drag-handle", title:draggable?.title, width:draggable?.width ?? 40,
    fixed:!!(draggable?.fixed || hasFixedColumn)};
  const defaults = [...(dragMode==="handle" ? [handleOperation] : []), ...(expandable ? [expandOperation] : []), ...(rowSelection ? [operation] : [])];
  const operations = components?.operations ? components.operations({
    dragHandle: dragMode==="handle" ? handleOperation : undefined,
    expand: expandable ? expandOperation : undefined,
    selection: rowSelection ? operation : undefined,
  }).map(column => ({...column})) : defaults;
  const boundary = direction==="rtl" ? operations.find(op => op.fixed) : operations.at(-1);
  if (boundary?.fixed && (direction==="rtl" || !dataColumns.some(column => column.fixed==="left"))) boundary.isLastLeftFixed = true;
  const widths=updateColumnsWidth({containerWidth:sizing.metrics.width,dataColumns,operations,fit});
  if (tableLayout==="auto") {
    for (const column of dataColumns) {
      const measured=sizing.metrics.widths.get(getColumnLayoutKey(column)!);
      if (measured !== undefined) column._realWidth=measured;
    }
    for (const op of operations) op._realWidth=sizing.metrics.operationWidths.get(op.name);
  }
  const byLayoutColumn = new Map<TableColumnData, TableOperationColumn>();
  const operationColumns = operations.map(op => {
    const column: TableColumnData = {width:op.width ?? DEFAULT_OPERATION_WIDTH, _realWidth:op._realWidth, fixed:op.fixed ? "left" : undefined,
      rowSpan:Math.max(1,groupColumns.length), isLastLeftFixed:op.isLastLeftFixed};
    byLayoutColumn.set(column, op);
    return column;
  });
  function withSelection(columns:TableColumnData[],include:boolean) {
    return orderPhysicalColumns(include ? [...operationColumns,...columns] : columns,column=>column.fixed,direction);
  }
  const leaves=withSelection(dataColumns,true);
  const headerRows=groupColumns.length ? groupColumns : operations.length ? [[]] : [];
  const headings=headerRows.map((group,level)=>withSelection(group,level===0)
    .map((column,index)=>({id:id+"-h-"+level+"-"+index,column,colSpan:column.colSpan,rowSpan:column.rowSpan})));
  const {headersForSpan}=buildHeaderAssociations(headings);
  const headersFor = (start: number, width: number) => {
    if (!showHeader) return undefined;
    const ids = headersForSpan(start, width);
    if (!ids.length) return undefined;
    return (splitStickyHeader ? ids.map(item => item + "-body") : ids).join(" ");
  };
  useLayoutEffect(() => {
    if (!splitStickyHeader) return;
    const panel = headerPanel.current;
    const viewport = sizing.viewport.current;
    if (panel && viewport && panel.scrollLeft !== viewport.scrollLeft) {
      panel.scrollLeft = viewport.scrollLeft;
    }
  }, [splitStickyHeader, direction, sizing.metrics.width, widths.bodyWidth, sizing.viewport]);
  const root = useRef<HTMLDivElement>(null);
  const sorterRevision = useRef(0);
  const filterRevision = useRef(0);
  const sorting = useTableSorting({columns:businessColumns,onChange(field,next,effective) {
    const current = ++sorterRevision.current;
    onSorterChange?.(field,next);
    if (current === sorterRevision.current) notify("sorter",{sorter:effective});
  }});
  const filtering = useTableFilters({columns:businessColumns,onChange(field,next,effective) {
    const current = ++filterRevision.current;
    onFilterChange?.(field,next);
    if (current === filterRevision.current) notify("filter",{filters:effective});
  }});
  const {page,pageSize,handlePageChange,handlePageSizeChange,readPagination}=useTablePage(pagination,
    next => {onPageChange?.(next); notify("pagination",{});},
    next => {onPageSizeChange?.(next); notify("pagination",{});});
  const lazy = useLazyData(data,rowKey,loadMore);
  const allRowKeys:TableRowKey[]=[];
  function collect(records:TableData[]) {
    for (const record of records) {
      allRowKeys.push(record[rowKey]);
      if (record.children) collect(record.children);
    }
  }
  collect(data);
  const expansion = useExpand({expandable,expandedKeys,defaultExpandedKeys,defaultExpandAllRows,onExpand,onExpandedChange,onExpandedKeysChange,allRowKeys});
  const rowOptions = {data,columns:businessColumns,rowKey,sorter:sorting.sorter,filters:filtering.filters,lazy:!!loadMore,hideExpandButtonOnEmpty,
    getLazyChildren:lazy.getLazyChildren,pagination:!!pagination,page,pageSize};
  const {sorted,filtered}=prepareRows(rowOptions);
  function readSortedRows() {
    const filters = filtering.readFilters();
    const sorter = sorting.readSorter();
    return filters !== rowOptions.filters ||
      sorter?.field !== rowOptions.sorter?.field ||
      sorter?.direction !== rowOptions.sorter?.direction
      ? prepareRows({ ...rowOptions, filters, sorter }).sorted
      : sorted;
  }
  const drag = useRowDrag(
    sorted, dragMode, (next, source) => notify("drag", {dragTarget:source}, next), readSortedRows,
  );
  const rows = pageTableRows(drag.rows, pagination, page, pageSize);
  const bodySpan = buildCellSpans(rows, dataColumns, operations, spanAll, spanMethod);
  const logicalColumns = [...operationColumns, ...dataColumns];
  const logicalIndexes = new Map(logicalColumns.map((column, index) => [column, index]));
  const selection = useRowSelection({rows,page,rowSelection,selectedKeys,defaultSelectedKeys,
    onSelect,onSelectAll,onSelectionChange,onSelectedKeysChange}, () => {
    const { page: currentPage, pageSize: currentPageSize } = readPagination();
    return pageTableRows(
      drag.applyDrag(readSortedRows()), pagination, currentPage, currentPageSize,
    );
  }, () => readPagination().page);
  const commands = {
    expand:expansion.expand, expandAll:expansion.expandAll,
    select:selection.select, selectAll:selection.selectAll,
    clearFilters:filtering.clearFilters, resetFilters:filtering.resetFilters,
    clearSorters:sorting.clearSorters, resetSorters:sorting.resetSorters,
  };
  const currentCommands = useRef<typeof commands | null>(null);
  useLayoutEffect(() => {
    currentCommands.current = commands;
    return () => { currentCommands.current = null; };
  });
  useImperativeHandle(ref, () => Object.assign(root.current!, {
    selectAll: (checked) => currentCommands.current?.selectAll(checked),
    select: (keys, checked) => currentCommands.current?.select(keys, checked),
    expandAll: (expanded) => currentCommands.current?.expandAll(expanded),
    expand: (keys, expanded) => currentCommands.current?.expand(keys, expanded),
    resetFilters: (fields) => currentCommands.current?.resetFilters(fields),
    clearFilters: (fields) => currentCommands.current?.clearFilters(fields),
    resetSorters: () => currentCommands.current?.resetSorters(),
    clearSorters: () => currentCommands.current?.clearSorters(),
  } satisfies typeof commands), []);
  function notify(type: TableChangeExtra["type"], overrides: Partial<TableChangeExtra>, reordered?: TableDataWithRaw[]) {
    if (!onChange) return;
    const extra = {type, ...readPagination(), filters:filtering.readFilters(), sorter:sorting.readSorter(), ...overrides};
    const all = reordered ?? drag.applyDrag(prepareRows({...rowOptions,sorter:extra.sorter,filters:extra.filters}).sorted);
    const current = pageTableRows(all, pagination, extra.page, extra.pageSize);
    onChange(current.map(rawRow), {...extra, filters:copyFilters(extra.filters)}, all);
  }
  const layout={prefix:"mp-table",mode:tableLayout,direction,columns:dataColumns,operations};
  function operationAttrs(op: TableOperationColumn, column: TableColumnData) {
    return {"data-operation-key":op.name, className:rowClasses("mp-table-operation",
      op.name==="expand" && "mp-table-expand", op.name==="drag-handle" && "mp-table-drag-handle",getFixedCls("mp-table",column)),
      style:getOperationStyle(op,operations,direction,dataColumns,tableLayout)};
  }
  function detailFor(record:TableDataWithRaw) {
    return record.expand ? (typeof record.expand==="function" ? record.expand() : record.expand)
      : renderExpandRow ? renderExpandRow(record.raw) : expandable?.expandedRowRender?.(record.raw);
  }
  function renderRow(record:TableDataWithRaw,rowIndex:number,indent:number,positions?:VirtualRowPositions,allowDrag=true):ReactNode {
      const key=record.key;
      const expanded=expansion.expandedRowKeys.includes(key);
      const detail=positions?.details.has(key) ? positions.details.get(key) : detailFor(record);
      function toggle(tree:boolean) {
        return <ExpandButton record={record} expanded={expanded} tree={tree} lazy={lazy}
          icon={(renderExpandIcon ?? expandable?.icon)?.(expanded,record.raw)}
          onToggle={()=>expansion.handleExpand(key,record.raw)}/>;
      }
      const props = {
        ...(allowDrag ? drag.targetEvents(record) : {}),
        ...(dragMode==="row" ? drag.sourceEvents(record, allowDrag) : {}),
        className: rowClasses("mp-table-tr", dragMode==="row" && "mp-table-tr-draggable", drag.source===record.raw && "mp-table-tr-drag", selection.selectedRowKeys.includes(key) && "mp-table-tr-checked",
          typeof rowClass === "function" ? rowClass(record.raw, rowIndex) : rowClass),
        "aria-rowindex": positions?.indices.get(key),
        "data-row-key": key,
        ...interaction.row(record.raw),
        children: leaves.map((column, index) => {
          const span = bodySpan(record, logicalIndexes.get(column)!);
          if (!span) return null;
          const attrs = {
            rowSpan: span.rowSpan > 1 ? span.rowSpan : undefined,
            colSpan: span.colSpan > 1 ? span.colSpan : undefined,
            headers: headersFor(index, span.colSpan),
          };
          const op = byLayoutColumn.get(column);
          if (op) {
            const cellAttrs = {...operationAttrs(op,column), ...attrs};
            const cellKey = "operation:"+op.name;
            if (!op.render && op.name===operation.name && rowSelection)
              return <SelectionCell key={cellKey} {...cellAttrs} record={record} selection={selection} config={rowSelection}/>;
            const handle = op.name==="drag-handle";
            return <td key={cellKey} {...cellAttrs} {...(handle && dragMode==="handle" ? drag.sourceEvents(record,allowDrag) : {})}>
              {op.render ? op.render(record.raw) : handle ? renderDragHandleIcon?.() ?? <span aria-hidden="true">⠿</span> :
                op.name==="expand" && detail ? toggle(false) : null}
            </td>;
          }
          return <DataCell key={"data:"+getColumnLayoutKey(column)} layout={layout} {...attrs} column={column}
            indent={column===dataColumns[0] ? indent - (record.hasSubtree ? 20 : 0) : undefined}
            expandButton={column===dataColumns[0] && record.hasSubtree ? toggle(true) : undefined}
            record={record} resizing={!isTableExtraColumn(column) && resizing===column.dataIndex}
            sorted={!isTableExtraColumn(column) && !!sorting.sorter && sorting.sorter.field===column.dataIndex}
            rowIndex={rowIndex} renderCell={renderCell} renderCellElement={renderCellElement} cellSlots={slots}
            {...interaction.cell(record.raw,column)}/>;
        }),
      };
      return <Fragment key={key == null ? rowIndex : typeof key+":"+key}>
        {customRow ? customRow({ record: record.raw, rowIndex, props }) : <tr {...props} />}
        {expanded && (record.hasSubtree ? record.children?.length ? record.children.map((child,index)=>renderRow(child,index,indent+indentSize,positions,allowDrag && drag.source!==record.raw))
          : record.children && showEmptyTree && <tr aria-rowindex={positions?.extraIndices.get(key)}><td className="mp-table-td" colSpan={leaves.length || 1}>{empty ?? <Empty/>}</td></tr>
          : detail ? <tr aria-rowindex={positions?.extraIndices.get(key)} className="mp-table-tr-expand"><td className="mp-table-td" colSpan={leaves.length || 1}>{detail}</td></tr> : null)}
      </Fragment>;
  }
  const totals = structural ? [] : buildSummaryRows(summary, summaryText, rowKey, dataColumns, rows);
  function renderSummary(precedingRows?: number) {
    if (!totals.length) return null;
    return <SummaryRows rows={totals} layout={layout} precedingRows={precedingRows} spanMethod={summarySpanMethod}
      headersForSpan={headersFor}
      renderCell={renderSummaryCell} renderCellElement={renderCellElement} rowClass={rowClass} renderRow={customRow} rowEvents={interaction.row}
      cellEvents={interaction.cell}/>;
  }
  const overflow = !structural && widths.hasHorizontalOverflow;
  const border = typeof bordered === "boolean" ? {wrapper:bordered} : {wrapper:true,...bordered};
  const scrollportVisible = stickyHeader !== false || (stickyPagination ?? false) !== false;
  const classes = ["mp-table",scrollportVisible && "mp-table-scrollport-visible",drag.source && "mp-table-dragging","mp-table-size-"+size,border.wrapper && "mp-table-border",border.cell && "mp-table-border-cell",
    !border.cell && border.headerCell && "mp-table-border-header-cell",!border.cell && border.bodyCell && "mp-table-border-body-cell",
    rowSelection && "mp-table-type-selection",stripe && "mp-table-stripe",hoverable && "mp-table-hover",tableLayout === "fixed" && "mp-table-layout-fixed",className];
  const loadingProps = typeof loading === "boolean" ? {loading} : loading;
  const scrollFrameClass = [
    "mp-table-scroll-frame",
    splitStickyHeader && "mp-table-sticky-split",
    sizing.scrollPosition && "mp-table-scroll-position-" + sizing.scrollPosition,
    !structural && leaves.some(column => column.fixed === "left") && "mp-table-has-fixed-col-left",
    !structural && leaves.some(column => column.fixed === "right") && "mp-table-has-fixed-col-right",
  ].filter(Boolean).join(" ");
  const baseIndent=rows.some(record=>record.hasSubtree) ? 20 : 0;
  const headerCount=showHeader ? headings.length : 0;
  const renderColGroup = () => tableLayout === "fixed" ? (
    <colgroup>{leaves.map(column => <col key={byLayoutColumn.has(column) ? "operation:" + byLayoutColumn.get(column)!.name : "data:" + getColumnLayoutKey(column)} style={{ width: column._realWidth ?? column.width }} />)}</colgroup>
  ) : null;
  const renderSemanticHeader = () => (
    <thead className="mp-table-semantic-thead" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
      {headings.map((group, i) => (
        <tr key={i}>
          {group.map(({ column, id: headerId, colSpan, rowSpan }) => {
            const op = byLayoutColumn.get(column);
            const order = !op && !isTableExtraColumn(column) && sorting.sorter && sorting.sorter.field === column.dataIndex ? sorting.sorter.direction : undefined;
            const cellProps = {
              id: headerId + "-body",
              scope: (column.children?.length ? "colgroup" : "col") as "colgroup" | "col",
              colSpan,
              rowSpan,
              "aria-sort": (order === "ascend" ? "ascending" : order === "descend" ? "descending" : undefined) as "ascending" | "descending" | undefined,
            };
            const custom = !op ? renderHeaderCellElement?.({ column, props: cellProps, surface: "body" }) : undefined;
            const label = custom?.props["aria-label"]?.trim() || undefined;
            const labelledBy = custom?.props["aria-labelledby"]?.trim() || undefined;
            return <th key={headerId} {...cellProps} aria-label={labelledBy ? undefined : label} aria-labelledby={labelledBy ?? (label ? undefined : headerId)} />;
          })}
        </tr>
      ))}
    </thead>
  );
  const pinInternalHeader = !splitStickyHeader && (stickyHeader !== false || height != null || maxHeight != null || virtualListProps != null);
  const renderHeader = (positions?: VirtualRowPositions) => {
    const head = showHeader ? {
      className: pinInternalHeader ? "mp-table-thead-sticky" : undefined,
      children: headings.map((group, i) => <tr key={i} aria-rowindex={positions ? i+1 : undefined}>{group.map(({column,id,colSpan,rowSpan})=>{
            const op = byLayoutColumn.get(column);
            if (op) {
              const attrs = operationAttrs(op,column);
              const title = typeof op.title==="function" ? op.title() : op.title;
              if (op.name===operation.name && rowSelection) return <SelectionHeader key={id} id={id} scope="col"
                rowSpan={rowSpan} {...attrs} titleContent={title} config={rowSelection} selection={selection}/>;
              return <th key={id} id={id} scope="col" rowSpan={rowSpan} {...attrs}>{title}</th>;
            }
            const action = isTableExtraColumn(column);
            const order = !action && sorting.sorter && sorting.sorter.field === column.dataIndex ? sorting.sorter.direction : undefined;
            const field=column.dataIndex;
            const canResize=!action && columnResizable && tableLayout==="fixed" && field && !column.children?.length &&
              column!==groupColumns[i]?.at(-1);
            const resizeHandle=canResize && <ColumnResizeHandle field={field} title={typeof column.title==="string" ? column.title : field}
              requestedWidth={column._resizeWidth} width={column._realWidth ?? column.width} direction={direction}
              ownerRef={resizeOwner} setActive={setResizing} onWidth={resizeColumn}/>;
            const headerActions = !action && !column.children?.length && field && renderActions
              ? renderActions({column, dataIndex:field}) : undefined;
            return <Th headerActions={headerActions} resizeHandle={resizeHandle} key={id} id={id} scope={column.children?.length ? "colgroup" : "col"} column={column}
              renderHeaderCellElement={renderHeaderCellElement} onClick={interaction.header(column)}
              className={[order && "mp-table-col-sorted", !action && resizing===field && "mp-table-th-resizing"].filter(Boolean).join(" ")} aria-sort={order === "ascend" ? "ascending" : order === "descend" ? "descending" : undefined}
              data-column-layout-key={getColumnLayoutKey(column) !== field ? getColumnLayoutKey(column) : undefined}
              data-column-key={column.children?.length ? undefined : column.dataIndex} tableLayout={tableLayout}
              dataColumns={dataColumns} operations={operations} colSpan={colSpan} rowSpan={rowSpan}>
              {action ? renderExtraHeader?.(column) : <SortTitle column={column} order={order} onSort={sorting.setSorter}/>}
            </Th>;
      })}</tr>),
    } : undefined;
    return <>
      {renderColGroup()}
      {head && (renderHead?.(head) ?? <thead {...head} />)}
    </>;
  };
  const plan=createVirtualRowPlan({virtual:virtualListProps, records:rows, headerRows:headerCount,
    customBody:!!renderBody, customRow:!!customRow,
    expandedRowKeys:expansion.expandedRowKeys, showEmptyTree:!!showEmptyTree,
    hasDetailRenderer:!!(renderExpandRow || expandable?.expandedRowRender),renderExpandContent:detailFor});
  const virtual = virtualListProps && !structural && rows.length > 0;
  const bodyRows = virtual || structural ? null : rows.length
    ? rows.map((record, index) => renderRow(record, index, baseIndent))
    : <tr className="mp-table-tr-empty"><td colSpan={Math.max(1, leaves.length)}>{empty ?? <Empty />}</td></tr>;
  return <TableDirection.Provider value={direction}><div {...attrs} ref={root} dir={dir} className={classes.filter(Boolean).join(" ")} aria-busy={attrs["aria-busy"] ?? (loadingProps.loading || undefined)}>
    <Loading {...loadingProps}>
    <div className={scrollFrameClass}>{virtual ?
      <VirtualViewport key={scrollbar ? "custom" : "native"} scrollbar={scrollbar} {...virtualListProps} height={virtualListProps.height ?? height} maxHeight={maxHeight}
        viewportRef={sizing.viewport} viewportAttrs={{role:"region",tabIndex:0,"aria-label":t("table.scrollable"),onKeyDown:sizing.onKeyDown}}
        horizontalOverflow={overflow} prefix="mp-table" tableRef={sizing.table} tableStyle={{tableLayout,width:widths.bodyWidth || "100%"}}
        rows={rows} plan={plan} rowGroups={bodySpan.rowGroups} colSpan={leaves.length} headerRows={headerCount} renderHeader={renderHeader} summaryCount={totals.length} renderSummary={renderSummary}
        renderRow={(record,index,positions)=>renderRow(record,index,baseIndent,positions)} renderBody={renderBody} onScroll={sizing.onScroll}/> :
    <>
      {splitStickyHeader && (
        <div
          className="mp-table-header-sticky"
          style={{
            direction: "ltr",
            top: typeof stickyHeader === "number" ? stickyHeader : 0,
          }}
        >
          <div className="mp-table-header" ref={headerPanel} dir={direction} style={{ overflow: "hidden" }}>
            <table className="mp-table-element" style={{ tableLayout, width: widths.bodyWidth ? widths.bodyWidth : "100%" }}>
              {renderHeader()}
            </table>
          </div>
        </div>
      )}
      <TableViewport viewportRef={sizing.viewport} scrollbar={scrollbar} role="region" aria-label={t("table.scrollable")} className={overflow ? "mp-table-container mp-table-scroll-x" : "mp-table-container"}
        data-tabs-no-swipe={overflow ? "" : undefined} onScroll={handleViewportScroll} onKeyDown={sizing.onKeyDown}
        tabIndex={0} style={{height:virtualListProps?.height ?? height,maxHeight,overflow:"auto"}}>
        <table ref={sizing.table} className="mp-table-element" style={{tableLayout,width:!structural && widths.bodyWidth ? widths.bodyWidth : "100%"}}>
          {structural ? children : <>
            {splitStickyHeader ? <>
              {renderColGroup()}
              {renderSemanticHeader()}
            </> : renderHeader()}
            {renderBody ? renderBody({ children: bodyRows }) : <tbody>{bodyRows}</tbody>}
            {renderSummary()}
          </>}
        </table>
      </TableViewport>
    </>}</div>
    {footer}
    {!structural && <TablePagination pagination={pagination} page={page} pageSize={pageSize} readPagination={readPagination} filteredTotal={filtered.length}
      hasRows={filtered.length>0} dir={dir} stickyPagination={stickyPagination} left={paginationLeft} right={paginationRight}
      renderPagination={renderPagination} onPageChange={handlePageChange} onPageSizeChange={handlePageSizeChange}/>}
    </Loading>
  </div></TableDirection.Provider>;
});
const ConfigurableTable = withPropsDefaults<TableProps, TableInstance>(TableRoot, tableProps);
type CompoundTable = typeof ConfigurableTable & {
  Thead: typeof Thead;
  Tbody: typeof Tbody;
  Tr: typeof Tr;
  Th: typeof Th;
  Td: typeof Td;
  Column: typeof TableColumn;
};
export const Table: CompoundTable = Object.assign(ConfigurableTable,{Thead,Tbody,Tr,Th,Td,Column:TableColumn});
