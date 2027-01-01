"use client";
import { IconChevronLeft } from "@maple-design/icons-react/icon-chevron-left";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, type HTMLAttributes, type MouseEventHandler, type ReactNode } from "react";
import { commonDefaults } from "../locale/defaults/common";
import { useI18n } from "../locale/runtime";

export interface PageHeaderSlots {
  header?: ReactNode;
  back?: ReactNode;
  avatar?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  extra?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}
export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title">, PageHeaderSlots {
  showBack?: boolean;
  backButtonAriaLabel?: string;
  onBack?: MouseEventHandler<HTMLButtonElement>;
}
export type PageHeaderInstance = HTMLDivElement;
export const pageHeaderProps = {
  showBack: Boolean, backButtonAriaLabel: String, title: String, subtitle: String, extra: String,
} as const;

const base = "mp-page-header";
function hasContent(value: ReactNode) {
  return value != null && typeof value !== "boolean" && value !== "";
}
function region(name: string, value: ReactNode) {
  return hasContent(value) ? <div className={base + "__" + name}>{value}</div> : null;
}
const PageHeaderControl = forwardRef<PageHeaderInstance, PageHeaderProps>(function PageHeader({
  showBack, backButtonAriaLabel, onBack, header, back, avatar, title, subtitle, extra,
  children, footer, className, ...attrs
}, ref) {
  const { t } = useI18n(commonDefaults);
  const backLabel = t("common.back", "Back");
  const heading = showBack || [avatar, title, subtitle, extra].some(hasContent);
  return <div {...attrs} ref={ref} className={[base + "__wrapper", className].filter(Boolean).join(" ")}>
    {region("header", header)}
    {heading && <header className={base}>
      <div className={base + "__main"}>
        {showBack && <button type="button" className={base + "__back"} onClick={event => {
          if (event.nativeEvent.composedPath().includes(event.currentTarget)) onBack?.(event);
        }} aria-label={backButtonAriaLabel ?? backLabel}>
          {back ?? <IconChevronLeft className={base + "__back-icon"} aria-hidden="true" />}
        </button>}
        {region("avatar", avatar)}
        {region("title", title)}
        {region("subtitle", subtitle)}
      </div>
      {region("extra", extra)}
    </header>}
    {region("content", children)}
    {region("footer", footer)}
  </div>;
});

export const PageHeader = withPropsDefaults<PageHeaderProps, PageHeaderInstance>(
  PageHeaderControl, pageHeaderProps,
);
