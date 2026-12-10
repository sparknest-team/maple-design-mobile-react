import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type RefObject } from "react";

function pixelLength(value: string, fallback: number) {
  return /^\d+(\.\d+)?px$/.test(value) ? parseFloat(value) : fallback;
}
export function useCircleSize(host: RefObject<HTMLDivElement | null>,
  mode: string, length: string, stroke: string) {
  const [measurement, setMeasurement] = useState({ diameter: 0, thickness: 0 });
  const refresh = useRef<((width: string) => void) | null>(null);
  useLayoutEffect(() => {
    const circle = host.current;
    const view = circle?.ownerDocument.defaultView;
    if (!circle || !view) return;
    const gauge = circle.ownerDocument.createElement("span");
    gauge.setAttribute("aria-hidden", "true");
    Object.assign(gauge.style, {
      position: "absolute", visibility: "hidden", pointerEvents: "none", height: "0",
      minWidth: "0", maxWidth: "none", padding: "0", margin: "0", border: "0", boxSizing: "content-box",
    });
    circle.appendChild(gauge);
    let observing = true;
    const measure = () => {
      if (!observing) return;
      const diameter = pixelLength(view.getComputedStyle(circle).width, 0);
      const thickness = pixelLength(view.getComputedStyle(gauge).width, 0);
      setMeasurement(old => old.diameter === diameter && old.thickness === thickness ? old : { diameter, thickness });
    };
    refresh.current = width => { gauge.style.width = width; measure(); };
    const resize = view.ResizeObserver && new view.ResizeObserver(measure);
    resize?.observe(circle);
    resize?.observe(gauge);
    const styles = view.MutationObserver && new view.MutationObserver(measure);
    for (let ancestor: HTMLElement | null = circle; ancestor; ancestor = ancestor.parentElement) {
      styles?.observe(ancestor, {attributes:true, attributeFilter:["class", "style"]});
    }
    view.addEventListener("resize", measure);
    return () => {
      observing = false;
      refresh.current = null;
      resize?.disconnect();
      styles?.disconnect();
      view.removeEventListener("resize", measure);
      gauge.remove();
    };
  }, [host, mode]);
  useLayoutEffect(() => { refresh.current?.(stroke); }, [mode, length, stroke]);
  const diameter = Math.max(1, measurement.diameter || pixelLength(length, 64));
  return {diameter, thickness: Math.min(diameter * 0.99, measurement.thickness || pixelLength(stroke, 4))};
}
