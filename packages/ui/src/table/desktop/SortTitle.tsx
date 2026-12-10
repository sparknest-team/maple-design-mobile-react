import { IconCaretUp } from "@maple-design/icons-react/icon-caret-up";
import { IconCaretDown } from "@maple-design/icons-react/icon-caret-down";
import {useRef, useState, type SyntheticEvent} from "react";
import {useLayoutEffect} from "../../_utils/use-layout-effect";
import {Tooltip} from "../../tooltip";
import type {TableColumnData} from "../types";
import type {TableSortDirection} from "../features/sort";

interface SortTitleProps {
  column: TableColumnData;
  order?: TableSortDirection;
  onSort: (field: string, direction: TableSortDirection) => void;
}
function canSort(event: SyntheticEvent<HTMLElement>) {
  if (event.defaultPrevented) return false;
  const target = event.target as Element;
  if (!event.currentTarget.contains(target)) return false;
  const control = target.closest('input,textarea,select,button,a[href],[contenteditable]:not([contenteditable="false"]),[role="button"]');
  return !control || control === event.currentTarget;
}
export function SortTitle({column,order,onSort}: SortTitleProps) {
  const directions = column.sortable?.sortDirections ?? [];
  const title = column.slots?.title ?? column.title;
  const content = typeof title === "function" ? title() : title;
  const sortable = directions.length > 0 && !!column.dataIndex;
  const hasTooltip = Boolean(column.ellipsis && column.tooltip);
  const tooltipOptions = typeof column.tooltip === "object" ? column.tooltip : undefined;
  const label = useRef<HTMLSpanElement>(null);
  const [clippedTitle, setClippedTitle] = useState<string | null>(null);

  useLayoutEffect(() => {
    const labelNode = label.current;
    if (!hasTooltip || !labelNode) {
      setClippedTitle(null);
      return;
    }
    const measure = () => setClippedTitle(labelNode.scrollWidth > labelNode.clientWidth ? labelNode.textContent : null);
    measure();
    const {defaultView: view, fonts} = labelNode.ownerDocument;
    const resize = view?.ResizeObserver && new view.ResizeObserver(measure);
    resize?.observe(labelNode);
    const mutation = view?.MutationObserver && new view.MutationObserver(measure);
    mutation?.observe(labelNode, {attributes: true, childList: true, characterData: true, subtree: true});
    fonts?.addEventListener("loadingdone", measure);
    return () => {
      resize?.disconnect();
      mutation?.disconnect();
      fonts?.removeEventListener("loadingdone", measure);
    };
  }, [hasTooltip, sortable, content]);

  function cycle() {
    const next = !order ? directions[0] : order === directions[0] ? directions[1] : undefined;
    onSort(column.dataIndex!,next ?? "");
  }
  const labelNode = column.ellipsis
    ? <span ref={label} className="mp-table-th-label">{content}</span>
    : content;
  if (!sortable && !hasTooltip) return labelNode;
  const trigger = sortable ? <span role="button" tabIndex={0} className="mp-table-cell-with-sorter"
    onClick={event => { if (canSort(event)) cycle(); }}
    onKeyDown={event => {
      if ((event.key === "Enter" || event.key === " ") && canSort(event)) {event.preventDefault(); cycle();}
    }}>
    {labelNode}<span aria-hidden="true" className="mp-table-sorter">
      {(["ascend","descend"] as const).filter(direction => directions.includes(direction)).map(direction =>
        <span key={direction} className={"mp-table-sorter-icon"+(direction === order ? " mp-table-sorter-icon-active" : "")}>
          {direction === "ascend" ? <IconCaretUp /> : <IconCaretDown />}
        </span>)}
    </span>
  </span> : <span className="mp-table-th-tooltip-trigger"
    tabIndex={clippedTitle && !tooltipOptions?.disabled ? 0 : undefined}>{labelNode}</span>;
  if (!hasTooltip) return trigger;
  return <Tooltip content={clippedTitle} {...tooltipOptions}
    disabled={clippedTitle === null || tooltipOptions?.disabled}>{trigger}</Tooltip>;
}
