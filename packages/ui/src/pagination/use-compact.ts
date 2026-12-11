"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useState, type RefObject } from "react";

export function useCompact(
  root: RefObject<HTMLElement | null>,
  responsive = true,
  breakpoint = 480,
) {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const element = root.current;
    const view = element?.ownerDocument.defaultView;
    if (!element || !view || !responsive) return;
    const measure = () => setWidth(element.getBoundingClientRect().width);
    measure();
    if (view.ResizeObserver) {
      const observer = new view.ResizeObserver(measure);
      observer.observe(element);
      return () => observer.disconnect();
    }
    view.addEventListener("resize", measure);
    return () => view.removeEventListener("resize", measure);
  }, [responsive, root]);
  return responsive && width > 0 && width <= breakpoint;
}
