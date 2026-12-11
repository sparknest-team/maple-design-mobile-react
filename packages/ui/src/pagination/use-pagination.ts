"use client";
import { createContext, useCallback, useEffect, useRef, useState } from "react";

export interface PaginationStateOptions {
  total: number;
  modelValue?: number;
  defaultValue?: number;
  pageSize?: number;
  defaultPageSize?: number;
  autoAdjust?: boolean;
  disabled?: boolean;
  baseSize?: number;
  bufferSize?: number;
  onModelValueChange?: (page: number) => void;
  onChange?: (page: number) => void;
  onPageSizeUpdate?: (size: number) => void;
  onPageSizeChange?: (size: number) => void;
}

interface PaginationParent {
  read: () => { page: number; pageSize: number };
  pageIsLocal: boolean;
}

export const PaginationParentContext = createContext<PaginationParent | null>(null);

function positive(value: number | undefined, fallback: number) {
  return value !== undefined && Number.isFinite(value) && value > 0
    ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(1, Math.trunc(value)))
    : fallback;
}

function legal(page: number, pages: number) {
  return Math.min(Math.max(1, pages), Math.max(1, Math.trunc(page)));
}

type PageListItem =
  | { type: "page"; key: number; pageNumber: number }
  | { type: "more"; key: "left" | "right"; step: number };

function visiblePages(
  current: number,
  pages: number,
  buffer: number,
  base: number,
) {
  const result: PageListItem[] = [];
  const active = legal(current, pages);
  const compact = pages >= base + buffer * 2;
  const left = compact && active > 2 + buffer;
  const right = compact && active < pages - buffer - 1;
  if (left)
    result.push(
      { type: "page", key: 1, pageNumber: 1 },
      { type: "more", key: "left", step: -(buffer * 2 + 1) },
    );
  const first = left ? Math.min(active - buffer, pages - buffer * 2) : 1;
  const last = right ? Math.max(active + buffer, buffer * 2 + 1) : pages;
  for (let page = first; page <= last; page++)
    result.push({ type: "page", key: page, pageNumber: page });
  if (right)
    result.push(
      { type: "more", key: "right", step: buffer * 2 + 1 },
      { type: "page", key: pages, pageNumber: pages },
    );
  return result;
}

export function usePagination(options: PaginationStateOptions, parent?: PaginationParent | null) {
  const [localPage, setPage] = useState<{ value: number; pageSize?: number }>(() => ({
    value: positive(options.defaultValue, 1),
  }));
  const localPageValue = useRef(localPage.value);
  const [localSize, setSize] = useState(positive(options.defaultPageSize, 10));
  const localSizeValue = useRef(localSize);
  const readPageSize = () => positive(parent?.read().pageSize ?? options.pageSize ?? localSizeValue.current, 10);
  const current = positive(options.modelValue ?? localPage.value, 1);
  const pageSize = positive(options.pageSize ?? localSize, 10);
  const total = Number.isFinite(options.total)
    ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.trunc(options.total)))
    : 0;
  const pages = Math.ceil(total / pageSize);
  const buffer =
    options.bufferSize !== undefined && Number.isFinite(options.bufferSize)
      ? Math.max(0, Math.min(100, Math.trunc(options.bufferSize)))
      : 2;
  const { modelValue, autoAdjust = true, onModelValueChange, onChange } = options;
  const publishPage = useCallback((page: number, size: number) => {
    localPageValue.current = page;
    setPage(previous => previous.value === page && previous.pageSize === size
      ? previous : { value: page, pageSize: size });
    onModelValueChange?.(page);
    onChange?.(page);
  }, [onModelValueChange, onChange]);
  const parentPageIsLocal = parent?.pageIsLocal;
  const previous = useRef({ pageSize, total, modelValue, localPage });
  useEffect(() => {
    const old = previous.current;
    previous.current = { pageSize, total, modelValue, localPage };
    const acceptedRequest = localPage !== old.localPage && (
      modelValue === undefined ||
      (parentPageIsLocal && modelValue === localPage.value)
    );
    if (
      !autoAdjust ||
      (old.modelValue !== modelValue && !acceptedRequest) ||
      (pageSize === old.pageSize && total === old.total)
    )
      return;
    // An explicit selection belongs to the page size accepted when it was made.
    const anchorSize = acceptedRequest ? localPage.pageSize ?? old.pageSize : old.pageSize;
    const next = legal(
      pageSize === anchorSize
        ? current
        : Math.ceil(((current - 1) * anchorSize + 1) / pageSize),
      pages,
    );
    if (next !== current) publishPage(next, pageSize);
  }, [pageSize, total, modelValue, localPage, current, pages, autoAdjust, parentPageIsLocal, publishPage]);
  return {
    current,
    pageSize,
    total,
    pages,
    buffer,
    pageList: visiblePages(
      current,
      pages,
      buffer,
      Math.min(201, positive(options.baseSize, 6)),
    ),
    changeCurrent(value: number) {
      const size = readPageSize();
      const next = legal(value, Math.ceil(total / size));
      if (options.disabled || !Number.isFinite(value)
        || next === positive(parent?.read().page ?? modelValue ?? localPageValue.current, 1))
        return;
      publishPage(next, size);
    },
    changePageSize(value: number) {
      const next = positive(value, 10);
      if (
        options.disabled ||
        !Number.isFinite(value) ||
        value <= 0 ||
        next === readPageSize()
      )
        return;
      localSizeValue.current = next;
      setSize(next);
      options.onPageSizeUpdate?.(next);
      options.onPageSizeChange?.(next);
    },
  };
}
