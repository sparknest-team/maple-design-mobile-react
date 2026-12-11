"use client";
import { useRef, useState } from "react";
import { useLayoutEffect } from "../../../_utils/use-layout-effect";
interface PageOptions {
  modelValue?: number;
  defaultValue?: number;
  pageSize?: number;
  defaultPageSize?: number;
}
export function useTablePage(
  pagination: boolean | PageOptions | undefined,
  onPageChange?: (page: number) => void,
  onPageSizeChange?: (size: number) => void,
) {
  const config = typeof pagination === "object" ? pagination : undefined;
  const [localPage, setPage] = useState(config?.defaultValue ?? 1);
  const [localSize, setSize] = useState(config?.defaultPageSize ?? 10);
  const page = config?.modelValue;
  const pageSize = config?.pageSize;
  const controlled = useRef({ page, pageSize });
  // A custom pager can make both requests before React commits either state update.
  const requested = useRef({ page: localPage, pageSize: localSize });
  useLayoutEffect(() => { controlled.current = { page, pageSize }; }, [page, pageSize]);
  return {
    page: page ?? localPage,
    pageSize: pageSize ?? localSize,
    readPagination() {
      return {
        page: controlled.current.page ?? requested.current.page,
        pageSize: controlled.current.pageSize ?? requested.current.pageSize,
      };
    },
    handlePageChange(page: number) {
      requested.current.page = page;
      setPage(page);
      onPageChange?.(page);
    },
    handlePageSizeChange(size: number) {
      requested.current.pageSize = size;
      setSize(size);
      onPageSizeChange?.(size);
    },
  };
}
