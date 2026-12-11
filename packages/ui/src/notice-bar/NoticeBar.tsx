"use client";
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
import { useI18n } from "../locale-provider/LocaleProvider";
import { toNumber } from "@maple-design/shared-react";

export type NoticeBarMode = "closeable" | undefined;
export type NoticeBarType = "info" | "success" | "warning" | "danger";
export type NoticeBarInstance = HTMLDivElement;
export interface NoticeBarProps extends HTMLAttributes<HTMLDivElement> {
  text?: string;
  color?: string;
  background?: string;
  icon?: ReactNode;
  type?: NoticeBarType;
  mode?: NoticeBarMode;
  scrollable?: boolean;
  paused?: boolean;
  speed?: number | string;
  delay?: number | string;
  action?: ReactNode;
  onReplay?: () => void;
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const noticeBarProps = {
  text: String,
  color: String,
  background: String,
  icon: { type: String, default: "info-circle" },
  type: { type: String, default: "warning" },
  mode: String,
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
      type = "warning",
      mode,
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
    const { t } = useI18n();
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
          "mp-notice-bar--" + type,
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
        {(action != null || mode === "closeable") && (
          <div className="mp-notice-bar__right">
            {action ?? (
              <button
                type="button"
                aria-label={t("common.close", "Close")}
                className="mp-notice-bar__close"
                onClick={(event) => {
                  if (!closed) {
                    setClosed(true);
                    onClose?.(event);
                  }
                }}
              >
                <Icon aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </Icon>
              </button>
            )}
          </div>
        )}
      </div>
    );
  },
);

export const NoticeBar = withPropsDefaults<NoticeBarProps, NoticeBarInstance>(NoticeBarControl, noticeBarProps);
