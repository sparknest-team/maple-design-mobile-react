"use client";
import { isDevelopment } from "../../_utils/development";
import { useLayoutEffect } from "../../_utils/use-layout-effect";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { placePopupHost } from "../../trigger/popup-host";
import { Pagination } from "../../pagination";
import { PaginationParentContext } from "../../pagination/use-pagination";
import { useThemeScope } from "../../theme-provider/ThemeProvider";
import type { TablePaginationConfig, TablePaginationSlotProps } from "../types";

const subscribe = () => () => {};
const clientSnapshot = () => false;
const serverSnapshot = () => true;

interface TablePaginationProps {
  pagination?: boolean | TablePaginationConfig;
  page: number;
  pageSize: number;
  readPagination?: () => { page: number; pageSize: number };
  filteredTotal: number;
  hasRows: boolean;
  stickyPagination?: boolean | number;
  dir?: "ltr" | "rtl";
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  renderPagination?: (scope: TablePaginationSlotProps) => ReactNode;
  left?: ReactNode;
  right?: ReactNode;
  scrollbar?: ReactNode;
}

export function TablePagination({
  pagination,
  page,
  pageSize,
  readPagination,
  filteredTotal,
  hasRows,
  stickyPagination = false,
  dir,
  onPageChange,
  onPageSizeChange,
  renderPagination,
  left,
  right,
  scrollbar,
}: TablePaginationProps) {
  const {
    container,
    align,
    total = filteredTotal,
    modelValue: _modelValue,
    pageSize: _pageSize,
    defaultValue: _defaultValue,
    defaultPageSize: _defaultPageSize,
    onChange: configChange,
    onPageSizeChange: configSizeChange,
    ...options
  } = typeof pagination === "object" ? pagination : {};
  const anchor = useRef<HTMLSpanElement>(null);
  const mount = useRef<HTMLDivElement | null>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const hydrating = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const theme = useThemeScope();
  const visible = pagination !== false && hasRows;
  useLayoutEffect(() => {
    const marker = anchor.current;
    if (!visible || !marker) {
      setHost(null);
      return;
    }
    const node = marker.ownerDocument.createElement("div");
    node.style.display = "contents";
    mount.current = node;
    setHost(node);
    return () => {
      node.remove();
      mount.current = null;
    };
  }, [visible]);
  useLayoutEffect(() => {
    const node = mount.current, marker = anchor.current;
    if (!visible || !marker || !node) return;
    const placeInline = () => {
      if (marker.parentElement) placePopupHost(node, marker.parentElement, marker.nextSibling, true);
    };
    if (!container) {
      placeInline();
      return;
    }
    let active = true;
    const resolve = () => {
      try {
        const target = typeof container === "string" ? marker.ownerDocument.querySelector(container) : container;
        if (target) {
          placePopupHost(node, target, undefined, true);
          return true;
        }
      } catch {
        /* An invalid selector follows the missing-container path. */
      }
      return false;
    };
    if (!resolve()) {
      placeInline();
      queueMicrotask(() => {
        if (active && !resolve() && isDevelopment)
          console.warn(`[Table] Pagination target not found: ${container}`);
      });
    }
    return () => {
      active = false;
    };
  }, [container, visible]);
  if (!visible) return null;
  const scope: TablePaginationSlotProps = {
    page,
    pageSize,
    total,
    onChange(next) {
      onPageChange(next);
      configChange?.(next);
    },
    onPageSizeChange(next) {
      onPageSizeChange(next);
      configSizeChange?.(next);
    },
  };
  const sticky = stickyPagination !== false;
  const pager = (
    <div
      {...theme}
      dir={dir}
      className={[
        "mp-table-pagination",
        "mp-table-pagination-" + (align === "start" ? "left" : "right"),
        sticky && "mp-table-pagination-sticky",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {left}
      {renderPagination ? (
        renderPagination(scope)
      ) : (
        <PaginationParentContext.Provider value={readPagination ? { read: readPagination, pageIsLocal: _modelValue === undefined } : null}>
          <Pagination
            {...options}
            total={total}
            modelValue={page}
            pageSize={pageSize}
            onChange={scope.onChange}
            onPageSizeChange={scope.onPageSizeChange}
          />
        </PaginationParentContext.Provider>
      )}
      {right}
    </div>
  );
  const content = sticky ? (
    <div
      {...theme}
      dir={dir}
      className="mp-table-footer-sticky"
      style={{
        ...theme?.style,
        bottom:
          typeof stickyPagination === "number" ? stickyPagination : undefined,
      }}
    >
      {scrollbar}
      {pager}
    </div>
  ) : (
    pager
  );
  return (
    <>
      <span hidden ref={anchor} />
      {hydrating ? content : host && createPortal(content, host)}
    </>
  );
}
