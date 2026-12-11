import type { HTMLAttributes, RefObject } from "react";
import { Scrollbar, type ListScrollbarProps } from "../../_components/selection-scrollbar/Scrollbar";

export interface TableViewportProps extends Omit<HTMLAttributes<HTMLDivElement>, "onScroll"> {
  viewportRef: RefObject<HTMLDivElement | null>;
  scrollbar?: boolean | ListScrollbarProps;
  onScroll?: () => void;
}

export function TableViewport({ viewportRef, scrollbar, ...attrs }: TableViewportProps) {
  if (!scrollbar) return <div {...attrs} ref={viewportRef} />;
  const options = typeof scrollbar === "object" ? scrollbar : undefined;
  return <Scrollbar {...options} {...attrs} viewportRef={viewportRef} />;
}
