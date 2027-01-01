"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { createNamespace, elevationClass } from "@maple-design/shared-react";
import { paginationDefaults } from "../locale/defaults/pagination";
import { useI18n } from "../locale/runtime";
import type { usePagination } from "./use-pagination";

const { n } = createNamespace("pagination");
type State = ReturnType<typeof usePagination>;
type Direction = "previous" | "next";
interface ButtonOptions {
  state: State;
  disabled?: boolean;
  elevation?: boolean | number;
  renderPageItemStep?: (scope: { type: Direction }) => ReactNode;
}

function PageGlyph({ name, className }: { name: Direction | "more"; className?: string }) {
  const more = name === "more";
  const path = name === "previous" ? "M15.41 16.58 10.83 12l4.58-4.59L14 6l-6 6 6 6z" : "M8.59 16.58 13.17 12 8.59 7.41 10 6l6 6-6 6z";
  const dots = "M38 25v-2h2v2zM23 25v-2h2v2zM8 25v-2h2v2z";
  return (
    <svg viewBox={more ? "0 0 48 48" : "0 0 24 24"} fill={more ? "none" : "currentColor"}
      stroke={more ? "currentColor" : undefined} className={["mp-svg-icon", className].filter(Boolean).join(" ")}
      style={{ width: "1em", height: "1em", flexShrink: 0 }}
      strokeWidth={4} strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true" role="img">
      {more && <path fill="currentColor" stroke="none" d={dots} />}
      <path d={more ? dots : path} />
    </svg>
  );
}

export function PageStep({
  state,
  disabled,
  elevation = false,
  renderPageItemStep,
  direction,
}: ButtonOptions & { direction: Direction }) {
  const { t } = useI18n(paginationDefaults);
  const next = direction === "next";
  return (
    <button
      type="button"
      className={[n("item"), n(direction), elevationClass(elevation)]
        .filter(Boolean)
        .join(" ")}
      aria-label={t(next ? "paginationNext" : "paginationPrevious")}
      disabled={
        disabled ||
        !state.pages ||
        (next ? state.current >= state.pages : state.current <= 1)
      }
      onClick={() => state.changeCurrent(state.current + (next ? 1 : -1))}
    >
      {renderPageItemStep ? (
        renderPageItemStep({ type: direction })
      ) : (
        <PageGlyph name={direction} className={n("step-icon")} />
      )}
    </button>
  );
}

interface PageButtonsProps extends ButtonOptions {
  showMore?: boolean;
  pageItemStyle?: CSSProperties;
  activePageItemStyle?: CSSProperties;
  renderPageItem?: (scope: { page: number }) => ReactNode;
  renderPageItemEllipsis?: () => ReactNode;
}

export function PageButtons(props: PageButtonsProps) {
  const { state, disabled, elevation = false } = props;
  const { t } = useI18n(paginationDefaults);
  const list = useRef<HTMLUListElement>(null);
  const pendingFocus = useRef<{
    source: HTMLButtonElement;
    root: Document | ShadowRoot;
    page: number;
    cancel: () => void;
  } | null>(null);
  useLayoutEffect(() => {
    const pending = pendingFocus.current;
    if (!pending) return;
    const { source, root, page, cancel } = pending;
    if (source.isConnected && page === state.current) return;
    cancel();
    if (source.isConnected || list.current?.getRootNode() !== root) return;
    const doc = list.current.ownerDocument;
    const focused = root.activeElement ?? doc.activeElement;
    if (focused && focused !== doc.body && focused !== doc.documentElement) return;
    list.current.querySelector<HTMLButtonElement>('button[aria-current="page"]:not(:disabled)')?.focus();
  });
  useLayoutEffect(() => () => pendingFocus.current?.cancel(), []);
  function keepFocusAfterJump(source: HTMLButtonElement) {
    pendingFocus.current?.cancel();
    const root = source.getRootNode() as Document | ShadowRoot;
    if (root.activeElement !== source) return;
    const doc = source.ownerDocument;
    const cancel = () => {
      doc.removeEventListener("pointerdown", cancel, true);
      doc.removeEventListener("focusin", cancel, true);
      if (root !== doc) root.removeEventListener("focusin", cancel, true);
      pendingFocus.current = null;
    };
    doc.addEventListener("pointerdown", cancel, true);
    doc.addEventListener("focusin", cancel, true);
    if (root !== doc) root.addEventListener("focusin", cancel, true);
    pendingFocus.current = { source, root, page: state.current, cancel };
  }
  const label = (page: number) => `${t("paginationJump")} ${page}`;
  const itemClass = [n("item"), elevationClass(elevation)]
    .filter(Boolean)
    .join(" ");
  function ellipsis(step: number) {
    const target = Math.min(
      Math.max(1, state.pages),
      Math.max(1, state.current + step),
    );
    return (
      <button
        type="button"
        className={itemClass + " " + n("item-ellipsis")}
        disabled={disabled || !state.pages || target === state.current}
        aria-label={label(target)}
        onClick={(event) => {
          keepFocusAfterJump(event.currentTarget);
          state.changeCurrent(target);
        }}
      >
        {props.renderPageItemEllipsis ? (
          props.renderPageItemEllipsis()
        ) : (
          <PageGlyph name="more" />
        )}
      </button>
    );
  }
  return (
    <ul ref={list} className={n("list")}>
      <li>
        <PageStep {...props} direction="previous" />
      </li>
      {state.pageList.map((item) => {
        if (item.type === "more")
          return <li key={item.key}>{ellipsis(item.step)}</li>;
        const active = state.current === item.pageNumber;
        return (
          <li key={item.key}>
            <button
              type="button"
              className={
                active ? itemClass + " " + n("item--active") : itemClass
              }
              style={
                active
                  ? { ...props.pageItemStyle, ...props.activePageItemStyle }
                  : props.pageItemStyle
              }
              data-page={item.pageNumber}
              aria-current={active ? "page" : undefined}
              aria-label={label(item.pageNumber)}
              disabled={disabled}
              onClick={() => state.changeCurrent(item.pageNumber)}
            >
              {props.renderPageItem
                ? props.renderPageItem({ page: item.pageNumber })
                : item.pageNumber}
            </button>
          </li>
        );
      })}
      {props.showMore && <li>{ellipsis(state.buffer * 2 + 1)}</li>}
      <li>
        <PageStep {...props} direction="next" />
      </li>
    </ul>
  );
}
