"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createContext,
  forwardRef,
  useCallback,
  useId,
  useContext,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useViewportWidth } from "../row/viewport";
import { breakpoints, type Breakpoint } from "../row/context";
import { resolveItemData, setItemVisible } from "./utils";
import {
  isGridResponsive,
  isGridScalar,
  normalizeGridResponsive,
  resolveGridCols,
} from "./validation";
import type { GridItemData, ResponsiveValue } from "./types";
type Value = number | ResponsiveValue;
export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  cols?: Value;
  colGap?: Value;
  rowGap?: Value;
  collapsed?: boolean;
  collapsedRows?: number;
}
export interface GridItemProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  span?: Value;
  offset?: Value;
  suffix?: boolean;
  children?: ReactNode | ((scope: { overflow: boolean }) => ReactNode);
}
export type GridInstance = HTMLDivElement;
export type GridItemInstance = HTMLDivElement;
const responsive = (fallback: number) => ({
  type: [Number, Object],
  default: fallback,
  validator: isGridResponsive,
});
export const gridProps = {
  cols: responsive(24),
  rowGap: responsive(0),
  colGap: responsive(0),
  collapsed: { type: Boolean, default: false },
  collapsedRows: { type: Number, default: 1, validator: isGridScalar },
};
export const gridItemProps = {
  span: responsive(1),
  offset: responsive(0),
  suffix: { type: Boolean, default: false },
};
const descending = (Object.keys(breakpoints) as Breakpoint[]).reverse();
function resolve(value: Value | undefined, width: number, fallback: number) {
  const valid = normalizeGridResponsive(value, fallback);
  if (typeof valid === "number") return valid;
  for (const point of descending)
    if (breakpoints[point] <= width && valid[point] !== undefined)
      return valid[point];
  return fallback;
}
interface ItemEntry extends GridItemData {
  element: HTMLDivElement;
  id: string;
}
interface LayoutContext {
  cols: number;
  gap: number;
  overflow: boolean;
  hidden: Set<string>;
  register: (entry: ItemEntry) => () => void;
}
const Context = createContext<LayoutContext | null>(null);

const GridItemControl = forwardRef<GridItemInstance, GridItemProps>(
  function GridItem(
    { span, offset, suffix, children, className, style, ...attrs },
    ref,
  ) {
    const grid = useContext(Context),
      id = useId(),
      node = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => node.current!, []);
    const width = useViewportWidth(
      typeof span === "object" || typeof offset === "object",
      node,
    );
    const cols = grid?.cols ?? 24,
      gap = grid?.gap ?? 0;
    const data = resolveItemData(cols, {
      span: resolve(span, width, 1),
      offset: resolve(offset, width, 0),
      suffix,
    });
    const { span: used, offset: before } = data;
    const register = grid?.register;
    useLayoutEffect(() => {
      if (node.current && register)
        return register({
          id,
          element: node.current,
          span: used,
          offset: before,
          suffix,
        });
    }, [id, register, used, before, suffix]);
    return (
      <div
        {...attrs}
        ref={node}
        className={["mp-grid-item", className].filter(Boolean).join(" ")}
        style={{
          gridColumn: used
            ? `${suffix ? cols - used + 1 : "span " + used} / span ${used}`
            : undefined,
          marginInlineStart:
            before && used
              ? `calc(((100% - ${gap * (used - 1)}px) / ${used} * ${before}) + ${gap * before}px)`
              : undefined,
          ...style,
          ...(used === 0 || grid?.hidden.has(id) ? { display: "none" } : {}),
        }}
      >
        {typeof children === "function"
          ? children({ overflow: grid?.overflow ?? false })
          : children}
      </div>
    );
  },
);
const GridRoot = forwardRef<GridInstance, GridProps>(function Grid(
  {
    cols: columns,
    colGap,
    rowGap,
    collapsed = false,
    collapsedRows = 1,
    children,
    style,
    className,
    ...attrs
  },
  ref,
) {
  const root = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current!, []);
  const width = useViewportWidth(
    [columns, colGap, rowGap].some((v) => typeof v === "object"),
    root,
  );
  const cols = resolveGridCols(resolve(columns, width, 24)),
    gap = Math.max(0, resolve(colGap, width, 0));
  const registry = useRef(new Map<string, ItemEntry>());
  const [entries, setEntries] = useState<ItemEntry[]>([]);
  const synchronize = useCallback(() => {
    const next = [...registry.current.values()].sort((a, b) =>
      a.element.compareDocumentPosition(b.element) & 4 ? -1 : 1,
    );
    setEntries((old) =>
      old.length === next.length && old.every((v, i) => v === next[i])
        ? old
        : next,
    );
  }, []);
  const register = useCallback(
    (entry: ItemEntry) => {
      registry.current.set(entry.id, entry);
      synchronize();
      return () => {
        registry.current.delete(entry.id);
        synchronize();
      };
    },
    [synchronize],
  );
  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    const Observer = node.ownerDocument.defaultView?.MutationObserver;
    if (!Observer) return;
    const observer = new Observer(synchronize);
    observer.observe(node, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [synchronize]);
  useLayoutEffect(() => {
    synchronize();
  }, [children, synchronize]);
  const { overflow, displayIndexList } = setItemVisible({
    cols,
    collapsed,
    collapsedRows,
    itemDataList: entries,
  });
  const visible = new Set(displayIndexList);
  const hidden = new Set(
    entries.filter((_, i) => !visible.has(i)).map((entry) => entry.id),
  );
  return (
    <Context.Provider value={{ cols, gap, overflow, hidden, register }}>
      <div
        {...attrs}
        ref={root}
        className={["mp-grid", className].filter(Boolean).join(" ")}
        style={{
          gap: `${Math.max(0, resolve(rowGap, width, 0))}px ${gap}px`,
          gridTemplateColumns: `repeat(${cols}, minmax(0px, 1fr))`,
          ...style,
        }}
      >
        {children}
      </div>
    </Context.Provider>
  );
});
export const GridItem = withPropsDefaults<GridItemProps, GridItemInstance>(
  GridItemControl, gridItemProps,
);
export const Grid = Object.assign(
  withPropsDefaults<GridProps, GridInstance>(GridRoot, gridProps),
  { Item: GridItem },
);
