export function offsetPixels(value: number | string | undefined, node?: Element) {
  const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(px|rem|vw|vh|vmin|vmax)?$/i.exec(String(value ?? 0).trim());
  const view = node?.ownerDocument.defaultView;
  if (!match || !view) return 0;
  let unit = 1;
  switch (match[2]?.toLowerCase()) {
    case "rem": unit = parseFloat(view.getComputedStyle(view.document.documentElement).fontSize); break;
    case "vw": unit = view.innerWidth / 100; break;
    case "vh": unit = view.innerHeight / 100; break;
    case "vmin": unit = Math.min(view.innerWidth, view.innerHeight) / 100; break;
    case "vmax": unit = Math.max(view.innerWidth, view.innerHeight) / 100; break;
  }
  const result = Number(match[1]) * unit;
  return Number.isFinite(result) ? result : 0;
}
