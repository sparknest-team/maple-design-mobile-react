"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { loadingProps } from "./props";
import { forwardRef } from "react";
import { loadingDefaults as loadingLocaleDefaults } from "../locale/defaults/loading";
import { useI18n } from "../locale/runtime";

import { LoadingGraphic } from "./LoadingGraphic";
import type { LoadingInstance, LoadingProps } from "./props";

export const loadingDefaults = { current: {} as Partial<LoadingProps> };

const LoadingControl = forwardRef<LoadingInstance, LoadingProps>(function Loading({
  type = "circle", size = "md", radius, loading = false, tip, hideIcon, icon, color,
  children, className, ...attrs
}, ref) {
  const { t } = useI18n(loadingLocaleDefaults);
  const custom = icon;
  const wrapped = children != null;
  const hasTip = tip != null && tip !== "" && tip !== false;
  const active = wrapped && loading;
  return <div {...attrs} ref={ref} className={["mp-loading", className].filter(Boolean).join(" ")}
    role={attrs.role ?? (wrapped ? undefined : "status")}
    aria-live={attrs["aria-live"] ?? (wrapped ? undefined : "polite")}
    aria-atomic={attrs["aria-atomic"] ?? (wrapped ? undefined : true)}
    aria-busy={active || attrs["aria-busy"]}>
    {!wrapped && !hasTip && <span className="mp-loading__sr-only">{t("loading.text", "Loading")}</span>}
    {wrapped && <div className={"mp-loading__content" + (active ? " mp-loading__content--active" : "")}>
      {children}{active && <div className="mp-loading__content-overlay" />}
    </div>}
    {(!wrapped || active) && (!hideIcon || hasTip) && <div className={"mp-loading__body" + (wrapped ? " mp-loading__inside" : "")}>
      {!hideIcon && (custom != null ? <div className="mp-loading__indicator" aria-hidden="true"
        style={{color, fontSize:typeof size === "number" ? size : undefined}}>{custom}</div> :
        <LoadingGraphic type={type} size={size} radius={radius} color={color} />)}
      {hasTip && <div className={"mp-loading__tip mp-loading__tip--" + (typeof size === "number" ? "numeric" : size)} style={{color}}>{tip}</div>}
    </div>}
  </div>;
});
export const Loading = withPropsDefaults<LoadingProps, LoadingInstance>(LoadingControl, loadingProps, loadingDefaults);
