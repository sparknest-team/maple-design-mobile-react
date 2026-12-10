import type { ReactNode } from "react";
import type { TableDataWithRaw, TableRowKey } from "../../types";
type RowKey = TableDataWithRaw["key"];
export interface VirtualRowPositions<Detail = ReactNode> {
  indices: Map<RowKey, number>;
  extraIndices: Map<RowKey, number>;
  details: Map<RowKey, Detail>;
  rowCount: number;
}
export interface VirtualRange<Detail = ReactNode> {
  positions?: VirtualRowPositions<Detail>;
  listAttrs: { "aria-rowcount": number };
}
export interface VirtualRowPlan<Detail = ReactNode> {
  positions?: VirtualRowPositions<Detail>;
  prepareRange?: (items: TableDataWithRaw[]) => VirtualRange<Detail>;
}

/** Count structural rows first. Evaluate conditional detail renderers only for the visible range. */
export function createVirtualRowPlan<Detail>(options: {
  virtual?: {
    threshold?: number;
    data?: unknown;
    component?: unknown;
    listAttrs?: unknown;
  };
  records: TableDataWithRaw[];
  headerRows: number;
  expandedRowKeys: TableRowKey[];
  showEmptyTree: boolean;
  customRow?: boolean;
  customBody?: boolean;
  hasExpandSlot?: boolean;
  hasDetailRenderer?: boolean;
  renderExpandContent: (record: TableDataWithRaw) => Detail;
}): VirtualRowPlan<Detail> | undefined {
  const {
    virtual,
    records,
    headerRows,
    expandedRowKeys,
    showEmptyTree,
    customRow,
    customBody,
    hasExpandSlot,
    hasDetailRenderer,
    renderExpandContent,
  } = options;
  if (
    !virtual ||
    !records.length ||
    customRow ||
    customBody ||
    virtual.data !== undefined ||
    virtual.component !== undefined ||
    virtual.listAttrs !== undefined ||
    (virtual.threshold && records.length <= virtual.threshold)
  )
    return undefined;
  const expanded = new Set(expandedRowKeys);
  let firstOptionalIndex = Infinity;
  let optionalCount = 0;
  const createPositions = (rowCount: number): VirtualRowPositions<Detail> => ({
    indices: new Map(),
    extraIndices: new Map(),
    details: new Map(),
    rowCount,
  });
  const visit = (
    records: TableDataWithRaw[],
    positions: VirtualRowPositions<Detail>,
    renderDetails: boolean,
  ): boolean => {
    for (const record of records) {
      if (positions.indices.has(record.key)) return false;
      positions.indices.set(record.key, ++positions.rowCount);
      if (!expanded.has(record.key)) continue;
      if (record.hasSubtree) {
        if (record.children?.length === 0 && showEmptyTree)
          positions.extraIndices.set(record.key, ++positions.rowCount);
        else if (
          record.children &&
          !visit(record.children, positions, renderDetails)
        )
          return false;
      } else if (
        typeof record.expand === "function" ||
        (!record.expand && !hasExpandSlot && hasDetailRenderer)
      ) {
        if (renderDetails) {
          const content = renderExpandContent(record);
          positions.details.set(record.key, content);
          if (content)
            positions.extraIndices.set(record.key, ++positions.rowCount);
        } else {
          firstOptionalIndex = Math.min(firstOptionalIndex, positions.rowCount);
          optionalCount++;
        }
      } else if (record.expand || hasExpandSlot)
        positions.extraIndices.set(record.key, ++positions.rowCount);
    }
    return true;
  };
  // Use stable keys across server-rendered virtual items. This pass counts
  // unconditional rows once, without invoking any business callbacks.
  const baseline = createPositions(headerRows);
  if (!visit(records, baseline, false)) return undefined;
  if (!optionalCount) return { positions: baseline };
  const prepareRange = (items: TableDataWithRaw[]): VirtualRange<Detail> => {
    const firstIndex = items.length
      ? baseline.indices.get(items[0].key)
      : undefined;
    if (firstIndex === undefined || firstOptionalIndex < firstIndex) {
      // An offscreen predecessor can change the position of every visible row.
      return { listAttrs: { "aria-rowcount": -1 } };
    }
    const positions = createPositions(firstIndex - 1);
    visit(items, positions, true);
    const total =
      positions.details.size === optionalCount
        ? baseline.rowCount +
          Array.from(positions.details.values()).filter(Boolean).length
        : -1;
    positions.rowCount = total;
    return { positions, listAttrs: { "aria-rowcount": total } };
  };
  return { prepareRange };
}
