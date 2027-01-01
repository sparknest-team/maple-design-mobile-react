"use client";
import { IconPlus } from "@maple-design/icons-react/icon-plus";
import { IconMinus } from "@maple-design/icons-react/icon-minus";
import type { ReactNode } from "react";
import { tableDefaults } from "../../../locale/defaults/table";
import { useI18n } from "../../../locale/runtime";
import type { TableDataWithRaw } from "../../types";
import { useCellLoad, type useLazyData } from "./use-lazy-data";

export function ExpandButton({ record, expanded, lazy, tree, onToggle, icon }: {
  record: TableDataWithRaw;
  expanded: boolean;
  lazy: ReturnType<typeof useLazyData>;
  tree?: boolean;
  onToggle: () => void;
  icon?: ReactNode;
}) {
  const { t } = useI18n(tableDefaults);
  const pending = useCellLoad(record.raw, record.key, record.isLeaf,
    record.raw.children ?? lazy.getLazyChildren(record.raw), lazy);
  return <button type="button" className="mp-table-expand-btn" aria-expanded={expanded}
    aria-label={t(expanded ? "table.collapseRow" : "table.expandRow")}
    aria-busy={pending.isLoading || undefined} onClick={event => {
      event.stopPropagation();
      if (pending.isLoading) return;
      onToggle();
      if (tree) {
        const view = event.currentTarget.ownerDocument.defaultView;
        const report = (error: unknown) => {
          if (typeof view?.reportError === "function") view.reportError(error);
          else console.error(error);
        };
        try {void pending.load()?.catch(report);}
        catch (error) {report(error);}
      }
    }}>{icon ?? (expanded ? <IconMinus aria-hidden="true" /> : <IconPlus aria-hidden="true" />)}</button>;
}
