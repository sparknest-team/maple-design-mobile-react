"use client";
import { useLayoutEffect } from "../../../_utils/use-layout-effect";
import {
  Fragment,
  useMemo,
  type RefObject,
  type HTMLAttributes,
  useState,
  type ReactNode,
} from "react";
import { TableViewport, type TableViewportProps } from "../../layout/TableViewport";
import type { TableBodyRenderer, TableDataWithRaw } from "../../types";
import type { VirtualRowPlan, VirtualRowPositions } from "./row-plan";

export interface VirtualViewportOptions {
  height?: string | number;
  threshold?: number;
  estimatedSize?: number;
  fixedSize?: boolean;
  buffer?: number;
}

interface Props extends VirtualViewportOptions {
  maxHeight?: number | string;
  rows: TableDataWithRaw[];
  plan?: VirtualRowPlan;
  rowGroups?: ReadonlyMap<number, {start:number; end:number}>;
  prefix: string;
  renderBody?: TableBodyRenderer;
  viewportRef: RefObject<HTMLDivElement | null>;
  viewportAttrs: HTMLAttributes<HTMLDivElement>;
  horizontalOverflow: boolean;
  colSpan: number;
  headerRows?: number;
  tableRef?: import("react").Ref<HTMLTableElement>;
  tableStyle?: import("react").CSSProperties;
  summaryCount?: number;
  renderSummary?: (precedingRows?: number) => ReactNode;
  renderHeader: (positions?: VirtualRowPositions) => ReactNode;
  renderRow: (
    record: TableDataWithRaw,
    index: number,
    positions?: VirtualRowPositions,
  ) => ReactNode;
  scrollbar?: TableViewportProps["scrollbar"];
  onScroll?: () => void;
}

// Find the first prefix sum at or above the viewport boundary.
function boundary(offsets: number[], value: number, includeEqual = false) {
  let low = 0,
    high = offsets.length - 1;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (offsets[middle] < value || (includeEqual && offsets[middle] === value))
      low = middle + 1;
    else high = middle;
  }
  return low;
}

export function VirtualViewport({
  rows,
  scrollbar,
  plan,
  rowGroups,
  prefix, viewportRef:root, viewportAttrs,horizontalOverflow,
  colSpan,
  headerRows = 0,
  height = "auto",
  maxHeight,
  threshold = 0,
  estimatedSize = 30,
  fixedSize = false,
  buffer = 10,
  tableRef,
  tableStyle,
  summaryCount = 0,
  renderSummary,
  renderBody,
  renderHeader,
  renderRow,
  onScroll,
}: Props) {
  const [headerHeight,setHeaderHeight]=useState(0);
  const [scroll, setScroll] = useState(0);
  const [viewport, setViewport] = useState(
    typeof height === "number" ? height : 0,
  );
  const [sizes, setSizes] = useState(
    () => new Map<TableDataWithRaw["key"], number>(),
  );
  const estimate =
    Number.isFinite(estimatedSize) && estimatedSize > 0 ? estimatedSize : 30;
  const liveKeys = useMemo(()=>new Set(rows.map(row=>row.key)),[rows]);
  const offsets = useMemo(() => {
    const values = [0];
    for (const row of rows)
      values.push(
        values[values.length - 1] +
          (fixedSize ? estimate : (sizes.get(row.key) ?? estimate)),
      );
    return values;
  }, [rows, fixedSize, sizes, estimate]);
  const total = offsets[rows.length];
  const view = viewport > 0 ? viewport : 1;
  const top = Math.max(0, Math.min(scroll-headerHeight, total - view));
  const overscan = Number.isFinite(buffer)
    ? Math.max(0, Math.floor(buffer))
    : 0;
  const enabled = rows.length > threshold;
  let start = enabled
    ? Math.max(0, boundary(offsets, top, true) - 1 - overscan)
    : 0;
  const bottom=Math.max(0,scroll+view-headerHeight);
  let end = enabled ? Math.max(start+1,boundary(offsets, bottom)) : rows.length;
  while (end < rows.length && offsets[end + 1] === bottom) end++;
  end = Math.min(rows.length, end + overscan);
  start = rowGroups?.get(start)?.start ?? start;
  end = rowGroups?.get(end - 1)?.end ?? end;
  const visible = useMemo(() => rows.slice(start, end), [rows, start, end]);
  const range = useMemo(() => plan?.prepareRange?.(visible), [plan, visible]);
  const positions = range?.positions ?? plan?.positions;
  const rowCount = range?.listAttrs["aria-rowcount"] ?? positions?.rowCount;
  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const resize = () => {
      if (element.clientHeight > 0) setViewport(element.clientHeight);
      setHeaderHeight(element.querySelector(":scope > table > thead")?.getBoundingClientRect().height ?? 0);
    };
    resize();
    const win = element.ownerDocument.defaultView;
    if (!win?.ResizeObserver) {
      win?.addEventListener("resize", resize);
      return () => win?.removeEventListener("resize", resize);
    }
    const observer = new win.ResizeObserver(resize);
    observer.observe(element);
    const head=element.querySelector(":scope > table > thead");
    if(head) observer.observe(head);
    return () => observer.disconnect();
  }, [height, maxHeight,root,headerRows,renderHeader]);
  useLayoutEffect(() => {
    const element = root.current;
    if (!element || fixedSize || !enabled) return;
    const groups = Array.from(
      element.querySelectorAll<HTMLTableSectionElement>(
        ":scope > table > tbody[data-virtual-index]",
      ),
    );
    const measure = () => {
      const entries = groups.flatMap(group => {
        const first = Number(group.dataset.virtualIndex);
        const count = Number(group.dataset.virtualCount ?? 1);
        const height = group.getBoundingClientRect().height / count;
        return rows.slice(first, first + count).map(row => [row.key, height] as const);
      });
      setSizes((previous) => {
        let next = previous;
        for (const key of previous.keys()) {
          if (liveKeys.has(key)) continue;
          if (next === previous) next = new Map(previous);
          next.delete(key);
        }
        for (const [key, size] of entries) {
          if (!Number.isFinite(size) || size <= 0 || previous.get(key) === size)
            continue;
          if (next === previous) next = new Map(previous);
          next.set(key, size);
        }
        return next;
      });
    };
    measure();
    const Observer = element.ownerDocument.defaultView?.ResizeObserver;
    if (!Observer) return;
    const observer = new Observer(measure);
    groups.forEach((group) => observer.observe(group));
    return () => observer.disconnect();
  }, [visible, rows, rowGroups, fixedSize, enabled,root,liveKeys, renderBody]);
  function spacer(size: number) {
    return (
      size > 0 && (
        <tbody aria-hidden="true">
          <tr>
            <td
              colSpan={Math.max(1, colSpan)}
              style={{ height: size, padding: 0, border: 0 }}
            />
          </tr>
        </tbody>
      )
    );
  }
  return (
    <TableViewport
      {...viewportAttrs}
      scrollbar={scrollbar}
      data-tabs-no-swipe={horizontalOverflow ? "" : undefined}
      className={[prefix+"-container",prefix+"-body",horizontalOverflow && prefix+"-scroll-x"].filter(Boolean).join(" ")}
      viewportRef={root}
      style={{ height, maxHeight, overflow: "auto" }}
      onScroll={() => {
        setScroll(root.current?.scrollTop ?? 0);
        onScroll?.();
      }}
    >
      <table
        ref={tableRef}
        style={tableStyle}
        className={prefix + "-element"}
        aria-rowcount={rowCount !== undefined && rowCount >= 0 ? rowCount + summaryCount : rowCount}
      >
        {renderHeader(positions)}
        {spacer(offsets[start])}
        {visible.map((row, index) => {
          const first = start + index;
          const group = rowGroups?.get(first);
          if (group && first !== group.start) return null;
          const even = ((positions?.indices.get(row.key) ?? first + 1 + headerRows) - headerRows) % 2 === 0;
          const section = {
            "data-virtual-index": first,
            "data-virtual-count": group ? group.end - first : undefined,
            "data-even-start": even ? "" : undefined,
            children: group ? rows.slice(first, group.end).map((member, offset) => (
              <Fragment key={typeof member.key + ":" + member.key}>{renderRow(member, first + offset, positions)}</Fragment>
            )) : renderRow(row, first, positions),
          };
          return <Fragment key={typeof row.key + ":" + row.key}>
            {renderBody ? renderBody(section) : <tbody {...section} />}
          </Fragment>;
        })}
        {spacer(total - offsets[end])}
        {renderSummary?.(rowCount)}
      </table>
    </TableViewport>
  );
}
