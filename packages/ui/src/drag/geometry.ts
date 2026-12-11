export type DragAxis = "x" | "y" | "xy";
export type DragAttraction = DragAxis;
const sides = ["top", "bottom", "left", "right"] as const;
export type DragBoundary = Partial<Record<(typeof sides)[number], number | string>>;
const length = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(px|rem|vw|vh|vmin|vmax)?$/i;
export function isDragAxis(value: unknown): value is DragAxis {
  return value === "x" || value === "y" || value === "xy";
}
function parseLength(value: unknown) {
  if (typeof value !== "string" && typeof value !== "number") return;
  const match = length.exec(String(value).trim());
  if (!match || !Number.isFinite(Number(match[1]))) return;
  return { amount: Number(match[1]), unit: match[2]?.toLowerCase() };
}
export function isDragBoundary(value: unknown): boolean {
  return typeof value === "object" && value !== null && sides.every(side => {
    const size = (value as DragBoundary)[side];
    return size === undefined || !!parseLength(size);
  });
}
function pixels(value: unknown, view: Window) {
  const parsed = parseLength(value);
  if (!parsed) return 0;
  const { innerWidth: w, innerHeight: h } = view;
  const scales: Record<string, number> = { vw: w / 100, vh: h / 100, vmin: Math.min(w,h) / 100, vmax: Math.max(w,h) / 100 };
  const factor = parsed.unit === "rem" ? parseFloat(view.getComputedStyle(view.document.documentElement).fontSize) || 16 : scales[parsed.unit ?? "px"] ?? 1;
  const result = parsed.amount * factor;
  return Number.isFinite(result) ? result : 0;
}
export interface Point { x: number; y: number }
export function measureDrag(node: HTMLElement, local: boolean, boundary?: DragBoundary) {
  const view = node.ownerDocument.defaultView!;
  const parent = local ? node.offsetParent as HTMLElement | null : null;
  const rect = node.getBoundingClientRect();
  const root = parent?.getBoundingClientRect();
  const x = rect.left - (root?.left ?? 0) - (parent?.clientLeft ?? 0) + (parent?.scrollLeft ?? 0);
  const y = rect.top - (root?.top ?? 0) - (parent?.clientTop ?? 0) + (parent?.scrollTop ?? 0);
  const minX = pixels(boundary?.left, view), minY = pixels(boundary?.top, view);
  const maxX = Math.max(minX, (parent?.clientWidth ?? view.innerWidth) - pixels(boundary?.right, view) - rect.width);
  const maxY = Math.max(minY, (parent?.clientHeight ?? view.innerHeight) - pixels(boundary?.bottom, view) - rect.height);
  return { x, y, minX, minY, maxX, maxY };
}
export function constrain(point: Point, box: ReturnType<typeof measureDrag>, attract?: DragAttraction): Point {
  function coordinate(value: number, min: number, max: number, axis: "x" | "y") {
    if (isDragAxis(attract) && attract.includes(axis)) return value - min <= max - value ? min : max;
    return Math.max(min, Math.min(max, value));
  }
  return { x: coordinate(point.x, box.minX, box.maxX, "x"), y: coordinate(point.y, box.minY, box.maxY, "y") };
}
