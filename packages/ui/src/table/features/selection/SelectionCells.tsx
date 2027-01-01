"use client";
import type { ReactNode, ThHTMLAttributes, TdHTMLAttributes } from "react";
import { Checkbox } from "../../../checkbox";
import { Radio } from "../../../radio";
import { tableDefaults } from "../../../locale/defaults/table";
import { useI18n } from "../../../locale/runtime";
import type { TableDataWithRaw, TableRowSelection } from "../../types";
import { getLeafKeys, selectionStatus, type useRowSelection } from "./state";
interface CellOptions {
  config: TableRowSelection;
  selection: ReturnType<typeof useRowSelection>;
}
export function SelectionHeader({
  config,
  titleContent,
  selection,
  className,
  ...attrs
}: CellOptions & {titleContent?: ReactNode} & ThHTMLAttributes<HTMLTableCellElement>) {
  const { t } = useI18n(tableDefaults);
  const prefix = "mp-table";
  const all = !selection.isRadio && config.showCheckedAll;
  const name = selection.isRadio ? "radio" : "checkbox";
  const fallback = t("table.selectionColumn");
  const label = all
    ? t("table.selectAll")
    : fallback === "table.selectionColumn"
      ? "Selection"
      : fallback;
  return (
    <th
      {...attrs}
      aria-label={titleContent ? undefined : label}
      data-operation-key={"selection-" + name}
      className={[
        prefix + "-th",
        prefix + "-operation",
        all && prefix + "-checkbox",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {all ? (
        <Checkbox
          {...selection.headerStatus}
          uninjectGroupContext
          ariaLabel={titleContent ? undefined : label}
          onChange={(value) => selection.handleSelectAll(Boolean(value))}
        >
          {titleContent}
        </Checkbox>
      ) : (
        titleContent
      )}
    </th>
  );
}
export function SelectionCell({
  record,
  config,
  selection,
  className,
  ...attrs
}: CellOptions &
  TdHTMLAttributes<HTMLTableCellElement> & { record: TableDataWithRaw }) {
  const { t } = useI18n(tableDefaults);
  const prefix = "mp-table";
  const name = selection.isRadio ? "radio" : "checkbox";
  const label = t("table.selectRow", "Select row {0}").replace("{0}", String(record.key));
  const subtree =
    !selection.isRadio && config.checkStrictly === false && !record.isLeaf;
  const leaves = subtree ? getLeafKeys(record) : [];
  const checked = selection.selectedRowKeys.includes(record.key);
  const status = subtree
    ? selectionStatus(
        leaves.filter((k) => selection.currentSelectedRowKeys.includes(k))
          .length,
        leaves.length,
      )
    : { checked, indeterminate: false };
  const common = {
    ariaLabel: label,
    disabled: record.disabled,
    uninjectGroupContext: true,
  };
  return (
    <td
      {...attrs}
      data-operation-key={"selection-" + name}
      className={[
        prefix + "-td",
        prefix + "-operation",
        prefix + "-" + name,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span onClick={(e) => e.stopPropagation()}>
        {selection.isRadio ? (
          <Radio
            {...common}
            checked={checked}
            onChange={(value) => selection.handleSelect(Boolean(value), record)}
          />
        ) : (
          <Checkbox
            {...common}
            {...status}
            onChange={(value) =>
              subtree
                ? selection.handleSelectAllLeafs(record, Boolean(value))
                : selection.handleSelect(Boolean(value), record)
            }
          />
        )}
      </span>
    </td>
  );
}
