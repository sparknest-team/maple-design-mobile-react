"use client";
import { IconClose } from "@maple-design/icons-react/icon-close";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { Icon } from "../icon";
import { commonDefaults } from "../locale/defaults/common";
import { useI18n } from "../locale/runtime";
import { toNumber } from "@maple-design/shared-react";
import { surfaceVariants, type SurfaceVariant } from "../utils/surface-variants";

export const noticeBarStatuses = ["info", "success", "warning", "danger"] as const;
export type NoticeBarStatus = (typeof noticeBarStatuses)[number];
export const noticeBarVariants = surfaceVariants;
export type NoticeBarVariant = SurfaceVariant;
export type NoticeBarInstance = HTMLDivElement;
export interface NoticeBarProps extends HTMLAttributes<HTMLDivElement> {
  text?: string;
  color?: string;
  background?: string;
  icon?: ReactNode;
  status?: NoticeBarStatus;
  variant?: NoticeBarVariant;
  closable?: boolean;
  scrollable?: boolean;
  paused?: boolean;
  speed?: number | string;
  delay?: number | string;
  action?: ReactNode;
  onReplay?: () => void;
  onClose?: (event: MouseEvent<HTMLElement>) => void;
}

export const noticeBarProps = {
  text: String,
  color: String,
  background: String,
  icon: { type: String, default: "info-circle" },
  status: { type: String, default: "warning", validator: (value: unknown) => noticeBarStatuses.includes(value as NoticeBarStatus) },
  variant: { type: String, default: "tonal", validator: (value: unknown) => noticeBarVariants.includes(value as NoticeBarVariant) },
  closable: { type: Boolean, default: false },
  scrollable: { type: Boolean, default: false },
  paused: { type: Boolean, default: false },
  speed: { type: [Number, String], default: 50 },
  delay: { type: [Number, String], default: 1 },
} as const;

const NoticeBarControl = forwardRef<NoticeBarInstance, NoticeBarProps>(
  function NoticeBar(
    {
      text,
      color,
      background,
      icon = "info-circle",
      status = "warning",
      variant = "tonal",
      closable = false,
      scrollable = false,
      paused = false,
      speed = 50,
      delay = 1,
      action,
      children,
      onReplay,
      onClose,
      className,
      style,
      ...attrs
    },
    ref,
  ) {
    const { t } = useI18n(commonDefaults);
    const [closed, setClosed] = useState(false);
    const [duration, setDuration] = useState(0);
    const content = useRef<HTMLDivElement>(null);
    const message = useRef<HTMLDivElement>(null);
    const measureCurrent = useRef<(() => void) | null>(null);
    useLayoutEffect(() => {
      const textElement = message.current;
      const container = content.current;
      const win = container?.ownerDocument.defaultView;
      if (!scrollable || closed || !container || !textElement || !win) return;
      const requested = toNumber(speed);
      const pixelsPerSecond = Number.isFinite(requested)
        ? Math.max(1, requested)
        : 1;
      let active = true;
      let lastDuration: number | undefined;
      const measure = () => {
        if (!active) return;
        const next = textElement.offsetWidth / pixelsPerSecond;
        if (active && next !== lastDuration) {
          lastDuration = next;
          setDuration(next);
        }
      };
      measureCurrent.current = measure;
      const observer = win.ResizeObserver && new win.ResizeObserver(measure);
      observer?.observe(container);
      observer?.observe(textElement);
      win.addEventListener("resize", measure);
      return () => {
        active = false;
        measureCurrent.current = null;
        observer?.disconnect();
        win.removeEventListener("resize", measure);
      };
    }, [scrollable, closed, speed]);
    useLayoutEffect(() => { measureCurrent.current?.(); });
    const delaySeconds = toNumber(delay);
    return (
      <div
        ref={ref}
        role="status"
        aria-live={scrollable ? "off" : "polite"}
        {...attrs}
        className={[
          "mp-notice-bar",
          "mp-notice-bar--status-" + status,
          "mp-notice-bar--variant-" + variant,
          "mp-notice-bar--" + status,
          "mp--box",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          color,
          background,
          ...style,
          ...(closed ? { display: "none" } : {}),
        }}
      >
        <div className="mp-notice-bar__left">
          {typeof icon === "string"
            ? icon && (
                <Icon
                  name={icon}
                  aria-hidden="true"
                  className="mp-notice-bar__icon"
                />
              )
            : icon}
        </div>
        <div className="mp-notice-bar__content" ref={content}>
          <div
            ref={message}
            className={
              "mp-notice-bar__text" +
              (scrollable ? " mp-notice-bar__text--scroll" : "")
            }
            style={
              scrollable
                ? {
                    animationDuration: duration + "s",
                    animationDelay: (Number.isFinite(delaySeconds) ? delaySeconds : 0) + "s",
                    animationPlayState: paused ? "paused" : "running",
                  }
                : undefined
            }
            onAnimationIteration={(event) => {
              if (event.target === event.currentTarget) onReplay?.();
            }}
          >
            {children ?? text}
          </div>
        </div>
        {(action != null || closable) && (
          <div className="mp-notice-bar__right">
            {action ?? (
              <Icon
                role="button"
                tabIndex={0}
                aria-label={t("common.close", "Close")}
                className="mp-notice-bar__close"
                onClick={(event) => {
                  if (!closed) {
                    setClosed(true);
                    onClose?.(event);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    event.currentTarget.click();
                  }
                }}
              >
                <IconClose />
              </Icon>
            )}
          </div>
        )}
      </div>
    );
  },
);

export const NoticeBar = withPropsDefaults<NoticeBarProps, NoticeBarInstance>(NoticeBarControl, noticeBarProps);
