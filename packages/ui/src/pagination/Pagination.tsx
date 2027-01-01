"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { paginationProps } from "./props";
import {
  forwardRef,
  useContext,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
  type ReactNode,
  type CSSProperties,
} from "react";
import { createNamespace, type ComponentSize } from "@maple-design/shared-react";
import { paginationDefaults } from "../locale/defaults/pagination";
import { useI18n } from "../locale/runtime";
import { PageButtons, PageStep } from "./PageButtons";
import { PageJumper } from "./PageJumper";
import { PageOptions, type PaginationPageSizeProps } from "./PageOptions";
import { PaginationParentContext, usePagination, type PaginationStateOptions } from "./use-pagination";
import { useCompact } from "./use-compact";

export interface PaginationProps
  extends
    PaginationStateOptions,
    Omit<
      HTMLAttributes<HTMLElement>,
      "defaultValue" | "onChange" | "children"
    > {
  simple?: boolean;
  responsive?: boolean;
  compactBreakpoint?: number;
  hideOnSinglePage?: boolean;
  showTotal?: boolean;
  showMore?: boolean;
  showJumper?: boolean;
  showPageSize?: boolean;
  size?: ComponentSize;
  elevation?: boolean | number;
  pageSizeOptions?: readonly number[];
  pageSizeProps?: PaginationPageSizeProps;
  pageItemStyle?: CSSProperties;
  activePageItemStyle?: CSSProperties;
  renderTotal?: (scope: { total: number }) => ReactNode;
  renderPageItem?: (scope: { page: number }) => ReactNode;
  renderPageItemStep?: (scope: { type: "previous" | "next" }) => ReactNode;
  renderPageItemEllipsis?: () => ReactNode;
  jumperPrepend?: ReactNode;
  jumperAppend?: ReactNode;
}
export type PaginationInstance = HTMLElement;
const { n } = createNamespace("pagination");
const PaginationControl = forwardRef<PaginationInstance, PaginationProps>(
  function Pagination(
    {
      total,
      value,
      defaultValue,
      pageSize,
      defaultPageSize,
      onChange,
      onPageSizeChange,
      baseSize,
      bufferSize,
      disabled,
      autoAdjust,
      simple,
      responsive,
      compactBreakpoint,
      hideOnSinglePage,
      showTotal,
      showMore,
      showJumper,
      showPageSize,
      size = "md",
      elevation,
      pageSizeOptions,
      pageSizeProps,
      pageItemStyle,
      activePageItemStyle,
      renderTotal,
      renderPageItem,
      renderPageItemStep,
      renderPageItemEllipsis,
      jumperPrepend,
      jumperAppend,
      className,
      style,
      ...attrs
    },
    ref,
  ) {
    const root = useRef<HTMLElement>(null);
    useImperativeHandle(ref, () => root.current!, []);
    const compact = useCompact(root, responsive, compactBreakpoint);
    const simpleMode = simple || compact;
    const parent = useContext(PaginationParentContext);
    const state = usePagination({
      total,
      value,
      defaultValue,
      pageSize,
      defaultPageSize,
      onChange,
      onPageSizeChange,
      baseSize,
      bufferSize,
      disabled,
      autoAdjust,
    }, parent);
    const { t } = useI18n(paginationDefaults);
    const currentPage = state.current;
    const jumperDraftCacheRef = useRef<{ page: number; text: string | undefined }>({
      page: currentPage,
      text: undefined,
    });
    useLayoutEffect(() => {
      if (jumperDraftCacheRef.current.page !== currentPage) {
        jumperDraftCacheRef.current = { page: currentPage, text: undefined };
      }
    }, [currentPage]);
    const buttons = {
      state, disabled, renderPageItemStep,
      elevation: typeof elevation === "number" && !Number.isFinite(elevation) ? 2 : elevation,
    };
    const options = showPageSize && (
      <PageOptions
        compact={compact}
        pageSize={state.pageSize}
        sizeOptions={pageSizeOptions}
        size={size}
        disabled={disabled}
        selectProps={pageSizeProps}
        onChange={state.changePageSize}
      />
    );
    const navigation = (
      <nav
        ref={root}
        aria-label={t("paginationNavigation")}
        {...attrs}
        style={
          hideOnSinglePage && state.pages <= 1
            ? { ...style, display: "none" }
            : style
        }
        className={[
          n(),
          n("--size-" + size),
          simpleMode && n("--simple"),
          compact && n("--compact"),
          disabled && n("--disabled"),
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {showTotal && (
          <span className={n("total")}>
            {renderTotal
              ? renderTotal({ total: state.total })
              : t("paginationTotal").replace("{0}", String(state.total))}
          </span>
        )}
        {!simpleMode && (
          <PageButtons
            {...buttons}
            {...{
              showMore,
              pageItemStyle,
              activePageItemStyle,
              renderPageItem,
              renderPageItemEllipsis,
            }}
          />
        )}
        {(simpleMode || showPageSize || showJumper) && (
          <div className={n(simpleMode ? "simple-wrap" : "controls")}>
            {simpleMode && <PageStep {...buttons} direction="previous" />}
            {!simpleMode && options}
            {(simpleMode || showJumper) && (
              <PageJumper
                current={currentPage}
                draftCacheRef={jumperDraftCacheRef}
                pages={state.pages}
                simple={simpleMode}
                size={size}
                disabled={disabled}
                prepend={jumperPrepend}
                append={simpleMode ? undefined : jumperAppend}
                onChange={state.changeCurrent}
              />
            )}
            {simpleMode && <PageStep {...buttons} direction="next" />}
          </div>
        )}
        {simpleMode && showPageSize && (
          <div className={n("controls")}>{options}</div>
        )}
      </nav>
    );
    return <PaginationParentContext.Provider value={null}>{navigation}</PaginationParentContext.Provider>;
  },
);

export const Pagination = withPropsDefaults<PaginationProps, PaginationInstance>(PaginationControl, paginationProps);
