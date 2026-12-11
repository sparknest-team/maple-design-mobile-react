"use client";
import { loadingDefaults } from "../loading/Loading";
import { LoadingGraphic } from "../loading/LoadingGraphic";
import type { LoadingProps } from "../loading/props";

type IndicatorProps = Pick<LoadingProps, "type" | "color" | "icon"> & { size: NonNullable<LoadingProps["size"]> };

export function LoadingIndicator({size, type, color, icon}: IndicatorProps) {
  const defaults = loadingDefaults.current;
  const { radius, hideIcon, tip } = defaults;
  const graphicColor = color ?? defaults.color;
  const custom = icon;
  const hasTip = tip != null && tip !== false && tip !== "";
  return <span className="mp-loading" aria-hidden="true">
    {(!hideIcon || hasTip) && <span className="mp-loading__body">
      {!hideIcon && (custom != null
        ? <span className="mp-loading__indicator" style={{fontSize: typeof size === "number" ? size : undefined, color: graphicColor}}>{custom}</span>
        : <LoadingGraphic type={type ?? defaults.type} size={size} color={graphicColor} radius={radius} />)}
      {hasTip && <span className={"mp-loading__tip mp-loading__tip--" + (typeof size === "number" ? "numeric" : size)} style={{color: graphicColor}}>{tip}</span>}
    </span>}
  </span>;
}
