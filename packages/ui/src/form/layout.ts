"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useRef, useState, type CSSProperties } from "react";
import type { ColProps } from "../col";

export type FormLabelAlign = "start" | "end" | "left" | "right";
export type FormContentAlign = FormLabelAlign | "center";
export type FormColProps = ColProps;
export type FormLabelFlex = string | number;
export interface FormLayoutProps {
  labelAlign?: FormLabelAlign;
  contentAlign?: FormContentAlign;
  labelColProps?: FormColProps;
  wrapperColProps?: FormColProps;
  labelColStyle?: CSSProperties;
  wrapperColStyle?: CSSProperties;
  labelColFlex?: FormLabelFlex;
}

export const justify = {start:"flex-start", end:"flex-end", left:"left", right:"right", center:"center"} as const;

export function useLabelWidths() {
  const widths = useRef(new Map<HTMLElement | number | symbol, number>());
  const [maxWidth, setMaxWidth] = useState(0);
  const reportWidth = useCallback((node: HTMLElement | number | symbol, width?: number) => {
    if (width === widths.current.get(node)) return;
    if (width === undefined) widths.current.delete(node);
    else widths.current.set(node, width);
    setMaxWidth(Math.max(0, ...widths.current.values()));
  }, []);
  return {maxWidth, reportWidth};
}

export function useLabelMeasurement(enabled: boolean, hasTooltip: boolean, report?: ReturnType<typeof useLabelWidths>["reportWidth"], labelComponent = "label") {
  const labelRef = useRef<HTMLElement>(null);
  const tooltipRef = useRef<HTMLButtonElement>(null);
  const measure = useCallback(() => {
    const node = labelRef.current;
    if (!enabled || !node || !report) return;
    const button = tooltipRef.current;
    const style = button && button.ownerDocument.defaultView?.getComputedStyle(button);
    const margins = style ? (parseFloat(style.marginLeft) || 0) + (parseFloat(style.marginRight) || 0) : 0;
    report(node, node.offsetWidth + (button?.offsetWidth ?? 0) + margins);
  }, [enabled, report]);
  useLayoutEffect(() => {
    const node = labelRef.current;
    const view = node?.ownerDocument.defaultView;
    if (!enabled || !node || !view || !report) return;
    let live = true;
    const update = () => { if (live) measure(); };
    update();
    const observer = view.ResizeObserver ? new view.ResizeObserver(update) : undefined;
    observer?.observe(node, {box:"border-box"});
    if (hasTooltip && tooltipRef.current) observer?.observe(tooltipRef.current, {box:"border-box"});
    if (!observer) view.addEventListener("resize", update);
    return () => { live = false; observer?.disconnect(); view.removeEventListener("resize", update); report(node); };
  }, [enabled, report, measure, hasTooltip, labelComponent]);
  useLayoutEffect(measure);
  return {labelRef, tooltipRef};
}

export function useContentHeight(enabled: boolean) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  useLayoutEffect(() => {
    const node = contentRef.current;
    const view = node?.ownerDocument.defaultView;
    if (!enabled || !node || !view) return;
    let live = true;
    const measure = () => { if (live) setHeight(node.getBoundingClientRect().height); };
    measure();
    const observer = view.ResizeObserver ? new view.ResizeObserver(measure) : undefined;
    observer?.observe(node);
    if (!observer) view.addEventListener("resize", measure);
    return () => { live = false; observer?.disconnect(); view.removeEventListener("resize", measure); };
  }, [enabled]);
  return {contentRef, height: enabled && height !== undefined ? height + "px" : undefined};
}
