import type { LoadingProps } from "./props";
const counts = { wave: 5, cube: 4, rect: 8, disappear: 3 };
function diameter(radius: string | number) {
  const length = String(radius).trim();
  const numeric = /^([+-]?(?:\d*\.)?\d+)([a-z%]*)$/i.exec(length);
  return numeric ? (Number(numeric[1]) * 2) + (numeric[2] || "px") : `calc(2 * ${length})`;
}
export function LoadingGraphic({ type = "circle", size = "md", color, radius }: Pick<LoadingProps, "type" | "size" | "color" | "radius">) {
  const suffix = typeof size === "number" ? "numeric" : size;
  const length = typeof size === "number" ? size : undefined;
  const n = (part: string) => "mp-loading__" + part;
  if (type === "circle") {
    const width = radius == null ? length : diameter(radius);
    return <div className={n("circle")} aria-hidden="true">
      <span className={n("circle-block") + " " + n("circle-block--" + suffix)} style={{width, height:width, color}}>
        <svg viewBox="25 25 50 50"><circle cx="50" cy="50" r="20" fill="none" /></svg>
      </span>
    </div>;
  }
  if (!Object.hasOwn(counts, type)) return null;
  return <div key={type} className={n(type) + " " + n(type + "--" + suffix)} aria-hidden="true" style={{width:length, height:length}}>
    {Array.from({length: counts[type]}, (_, index) => <span key={index} className={n(type + "-item") + " " + n(type + "-item--" + suffix)} style={{backgroundColor:color}} />)}
  </div>;
}
