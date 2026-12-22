"use client";
import { IconCheck } from "@maple-design/icons-react/icon-check";
import { anchorDirection } from "../trigger/anchor-direction";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  useCallback,
  useId,
  useRef,
  type KeyboardEvent,
} from "react";
import { positiveLength } from "../utils/size-length";

interface ColumnProps {
  label: string;
  values: readonly string[];
  labels?: readonly string[];
  selectedValues?: readonly string[];
  value: string;
  disabled?: boolean;
  optionHeight?: number | string;
  optionCount?: number | string;
  allowReselect?: boolean;
  onChoose: (value: string) => boolean;
}
export function WheelColumn({
  label,
  values,
  labels,
  selectedValues,
  value,
  disabled,
  optionHeight,
  optionCount,
  allowReselect,
  onChoose,
}: ColumnProps) {
  const root = useRef<HTMLDivElement>(null),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId(),
    index = values.indexOf(value);
  const height = positiveLength(optionHeight, "44px"),
    count =
      Number(optionCount) > 0 && Number.isFinite(Number(optionCount))
        ? Number(optionCount)
        : 6;
  const signature = values.join(",");
  const itemHeight = useCallback(() => {
    return (
      root.current
        ?.querySelector<HTMLElement>("[role=option]")
        ?.getBoundingClientRect().height ||
      parseFloat(height) ||
      44
    );
  }, [height]);
  const locate = useCallback(
    (i: number) => {
      if (root.current && i >= 0) root.current.scrollTop = i * itemHeight();
    },
    [itemHeight],
  );
  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    let live = true;
    function sync() {
      if (!live || root.current !== node) return;
      clearTimeout(timer.current);
      locate(index);
    }
    sync();
    const Observer = node.ownerDocument.defaultView?.ResizeObserver;
    const observer = Observer && new Observer(sync);
    observer?.observe(node);
    return () => {
      live = false;
      observer?.disconnect();
      clearTimeout(timer.current);
    };
  }, [index, locate, count, signature, disabled]);
  const latest = useRef({ onChoose, values, index, disabled, allowReselect, locate });
  useLayoutEffect(() => {
    latest.current = { onChoose, values, index, disabled, allowReselect, locate };
  });
  function choose(i: number, explicit = false) {
    const state = latest.current;
    if (
      !state.disabled &&
      i >= 0 &&
      i < state.values.length &&
      (i !== state.index || (explicit && state.allowReselect))
    )
      state.onChoose(state.values[i]!);
    // The observer and controlled value can change during the selection callback.
    const committed = latest.current;
    committed.locate(committed.index);
  }
  function key(event: KeyboardEvent<HTMLDivElement>) {
    if (
      disabled || !values.length ||
      event.defaultPrevented ||
      event.keyCode === 229 ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.nativeEvent.isComposing
    )
      return;
    if (allowReselect && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      choose(index, true);
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      const rtl = anchorDirection(event.currentTarget) === "rtl";
      const columns = Array.from(
        event.currentTarget.parentElement!.querySelectorAll<HTMLElement>(
          "[role=listbox]:not([aria-disabled=true])",
        ),
      );
      const next =
        columns[
          columns.indexOf(event.currentTarget) +
            ((event.key === "ArrowRight") !== rtl ? 1 : -1)
        ];
      if (next) {
        event.preventDefault();
        event.stopPropagation();
        next.focus();
      }
      return;
    }
    const i =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? values.length - 1
          : event.key === "ArrowUp"
            ? Math.max(0, index - 1)
            : event.key === "ArrowDown"
              ? Math.min(values.length - 1, index + 1)
              : undefined;
    if (i !== undefined) {
      event.preventDefault();
      choose(i);
    }
  }
  const spacer = "calc(" + height + " * " + (count - 1) / 2 + ")";
  return (
    <div
      ref={root}
      role="listbox"
      aria-label={label}
      aria-disabled={disabled || !values.length || undefined}
      aria-activedescendant={index >= 0 ? id + "-" + index : undefined}
      tabIndex={disabled || !values.length ? -1 : 0}
      className="mp-date-wheel__column"
      style={{
        position: "relative",
        zIndex: 1,
        height: "calc(" + height + " * " + count + ")",
        overflowY: disabled ? "hidden" : "auto",
        scrollbarWidth: "none",
        scrollSnapType: "y mandatory",
        overscrollBehavior: "contain",
        flex: "1 1 0",
        minWidth: 0,
      }}
      onKeyDown={key}
      onScroll={() => {
        clearTimeout(timer.current);
        if (disabled || !root.current) return;
        timer.current = setTimeout(() => {
          if (root.current)
            choose(Math.round(root.current.scrollTop / itemHeight()));
        }, 100);
      }}
    >
      <div aria-hidden="true" style={{ height: spacer }} />
      {values.map((v, i) => {
        const marked = Boolean(selectedValues?.includes(v));
        return (
          <div
            key={v}
            id={id + "-" + i}
            role="option"
            aria-selected={i === index}
            className={[
              "mp-date-wheel__option",
              "mp-picker__option",
              marked && "mp-picker__option--selected",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{
              height,
              display: "grid",
              placeItems: "center",
              scrollSnapAlign: "center",
            }}
            onClick={() => choose(i, true)}
          >
            <span className="mp-picker__text">{labels?.[i] ?? v}</span>
            {marked && !disabled && (
              <IconCheck
                className="mp-picker__option-check"
                mp-picker-cover=""
                aria-hidden="true"
              />
            )}
          </div>
        );
      })}
      <div aria-hidden="true" style={{ height: spacer }} />
    </div>
  );
}
