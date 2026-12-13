import { useLayoutEffect } from "../../_utils/use-layout-effect";
import { useRef, useState, type KeyboardEvent } from "react";

interface Measurements {
  width: number;
  offsets: number[];
  widths: Map<string, number>;
  operationWidths: Map<string, number>;
  direction: "rtl" | "ltr";
}
function measure(
  viewport: HTMLElement,
  table: HTMLTableElement,
  auto: boolean,
  direction: string | undefined,
): Measurements {
  const offsets: number[] = [];
  let top = 0;
  for (const row of table.tHead?.rows ?? []) {
    offsets.push(top);
    top += row.getBoundingClientRect().height;
  }
  const widths = new Map<string, number>();
  const operationWidths = new Map<string, number>();
  if (auto) {
    const cells = [
      ...Array.from(table.tHead?.rows ?? []).flatMap((row) =>
        Array.from(row.cells),
      ),
      ...(Array.from(table.tBodies).find((body) =>
        body.rows[0]?.querySelector("[data-column-key],[data-operation-key]"),
      )?.rows[0]?.cells ?? []),
    ];
    for (const cell of cells) {
      const key = cell.dataset.columnLayoutKey ?? cell.dataset.columnKey;
      const operation = cell.dataset.operationKey;
      const target = operation ? operationWidths : widths;
      const field = operation ?? key;
      if (!field || target.has(field)) continue;
      const width = cell.getBoundingClientRect().width;
      if (width > 0) target.set(field, width);
    }
  }
  const inherited =
    viewport.ownerDocument.defaultView?.getComputedStyle(viewport).direction ||
    viewport.closest("[dir]")?.getAttribute("dir");
  return {
    width: Math.floor(viewport.clientWidth),
    offsets,
    widths,
    operationWidths,
    direction: (direction ?? inherited) === "rtl" ? "rtl" : "ltr",
  };
}
function same(a: Measurements, b: Measurements) {
  return (
    a.width === b.width &&
    a.direction === b.direction &&
    a.offsets.length === b.offsets.length &&
    a.offsets.every((n, i) => n === b.offsets[i]) &&
    a.operationWidths.size === b.operationWidths.size &&
    [...a.operationWidths].every(([k, v]) => b.operationWidths.get(k) === v) &&
    a.widths.size === b.widths.size &&
    [...a.widths].every(([k, v]) => b.widths.get(k) === v)
  );
}
export function useCoreViewport(auto: boolean, direction?: string, stickyHeader: boolean | number = false) {
  const viewport = useRef<HTMLDivElement>(null);
  const [grid, table] = useState<HTMLTableElement | null>(null);
  const [scrollPosition, setScrollPosition] = useState<"left" | "middle" | "right">();
  const [metrics, setMetrics] = useState<Measurements>(() => ({
    width: 0,
    offsets: [],
    widths: new Map(),
    operationWidths: new Map(),
    direction: direction === "rtl" ? "rtl" : "ltr",
  }));
  const refresh = useRef<() => void>(() => {});
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el || !grid) return;
    const view = el.ownerDocument.defaultView;
    let measuredDirection: "ltr" | "rtl" = "ltr";
    const updateScrollPosition = () => {
      const distance = el.scrollWidth - el.clientWidth;
      if (distance <= 1) {
        setScrollPosition(undefined);
        return;
      }
      const fromLeft = measuredDirection === "rtl" ? distance + el.scrollLeft : el.scrollLeft;
      setScrollPosition(fromLeft <= 1 ? "left" : distance - fromLeft <= 1 ? "right" : "middle");
    };
    const root = el.closest<HTMLElement>(".mp-table");
    const ancestors: HTMLElement[] = [];
    for (let node = root?.parentElement; node && node !== el.ownerDocument.body; node = node.parentElement)
      ancestors.push(node);
    const mutation = view?.MutationObserver && new view.MutationObserver(update);
    let live = true;
    function update() {
      if (!live) return;
      if (root && view) {
        // Probe the natural layout, including the caller's own max-width.
        // A capped shrink-to-fit ancestor would otherwise report our previous cap.
        root.removeAttribute("data-constrained-width");
        const natural = root.offsetWidth;
        let limit = natural;
        for (const ancestor of ancestors) {
          const width = ancestor.clientWidth;
          if (!width) continue;
          const style = view.getComputedStyle(ancestor);
          const content = width - (parseFloat(style.paddingLeft) || 0)
            - (parseFloat(style.paddingRight) || 0);
          if (content > 0 && content < limit - 1) limit = Math.floor(content);
        }
        if (limit < natural) {
          const cap = limit + "px";
          if (root.style.getPropertyValue("--mp-table-ancestor-width") !== cap)
            root.style.setProperty("--mp-table-ancestor-width", cap);
          root.setAttribute("data-constrained-width", "");
        } else root.style.removeProperty("--mp-table-ancestor-width");
        // The style mutation above belongs to this synchronous measurement.
        mutation?.takeRecords();
      }
      const next = measure(el!, grid!, auto, direction);
      measuredDirection = next.direction;
      updateScrollPosition();
      setMetrics((prev) => (same(prev, next) ? prev : next));
    }
    const observer = view?.ResizeObserver && new view.ResizeObserver(update);
    let observed = new Set<Element>();
    refresh.current = () => {
      const next = new Set<Element>([
        el, grid,
        ...ancestors,
        ...grid.querySelectorAll(
          "thead tr, thead th, tbody > tr:first-child > td",
        ),
      ]);
      for (const item of observed)
        if (!next.has(item)) observer?.unobserve(item);
      for (const item of next) if (!observed.has(item)) observer?.observe(item);
      observed = next;
      update();
    };
    for (let node: Element | null = el; node; node = node.parentElement)
      mutation?.observe(node, {
        attributes: true,
        attributeFilter: ["dir", "style", "class"],
      });
    view?.addEventListener("resize", update);
    el.addEventListener("scroll", updateScrollPosition, {passive: true});
    return () => {
      live = false;
      observer?.disconnect();
      mutation?.disconnect();
      root?.removeAttribute("data-constrained-width");
      root?.style.removeProperty("--mp-table-ancestor-width");
      view?.removeEventListener("resize", update);
      el.removeEventListener("scroll", updateScrollPosition);
      refresh.current = () => {};
    };
  }, [auto, direction, grid]);
  useLayoutEffect(() => {
    refresh.current();
  });
  useLayoutEffect(() => {
    const head = grid?.tHead;
    const body = viewport.current;
    const win = grid?.ownerDocument.defaultView;
    const root = body?.closest(".mp-table");
    if (stickyHeader === false || !head || !body || !root || !win) return;
    let outer = root.parentElement;
    while (outer && outer !== grid.ownerDocument.body && outer !== grid.ownerDocument.documentElement) {
      const overflowY = win.getComputedStyle(outer).overflowY;
      const scrollable =
        /^(auto|scroll|overlay)$/.test(overflowY) &&
        (outer.clientHeight === 0 || outer.scrollHeight > outer.clientHeight || outer.scrollTop > 0);
      if (scrollable) break;
      outer = outer.parentElement;
    }
    const scrollport = outer === grid.ownerDocument.body || outer === grid.ownerDocument.documentElement ? null : outer;
    const update = () => {
      const top = scrollport ? scrollport.getBoundingClientRect().top + scrollport.clientTop : 0;
      const offset = top + (typeof stickyHeader === "number" ? stickyHeader : 0)
        - body.getBoundingClientRect().top - body.clientTop;
      const available = body.clientHeight - head.getBoundingClientRect().height;
      head.style.setProperty("--mp-table-sticky-header-offset", Math.max(0, Math.min(offset, available)) + "px");
    };
    update();
    const observer = win.ResizeObserver && new win.ResizeObserver(update);
    for (const element of [body, head, scrollport]) if (element) observer?.observe(element);
    const target = scrollport ?? win;
    target.addEventListener("scroll", update, {passive:true});
    win.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      target.removeEventListener("scroll", update);
      win.removeEventListener("resize", update);
      head.style.removeProperty("--mp-table-sticky-header-offset");
    };
  }, [grid, stickyHeader]);
  const position = useRef(0);
  const dir =
    direction === "rtl" || direction === "ltr" ? direction : metrics.direction;
  const sign = dir === "rtl" ? -1 : 1;
  useLayoutEffect(() => {
    const el = viewport.current;
    if (el)
      el.scrollLeft =
        sign *
        Math.min(
          position.current,
          Math.max(0, el.scrollWidth - el.clientWidth),
        );
  }, [sign]);
  const onScroll = () => {
    const el = viewport.current;
    if (el)
      position.current = Math.max(
        0,
        Math.min(el.scrollWidth - el.clientWidth, sign * el.scrollLeft),
      );
  };
  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const el = event.currentTarget;
    if (
      event.target !== el ||
      !["Home", "End", "ArrowLeft", "ArrowRight"].includes(event.key)
    )
      return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? max
          : sign * (el.scrollLeft + (event.key === "ArrowRight" ? 40 : -40));
    el.scrollLeft = sign * Math.max(0, Math.min(max, next));
    onScroll();
  }
  return { viewport, table, metrics, dir, scrollPosition, onScroll, onKeyDown };
}
