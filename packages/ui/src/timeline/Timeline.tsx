"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { Children, Fragment, createContext, forwardRef, isValidElement, useContext, useId, useImperativeHandle, useRef, useState,
  type HTMLAttributes, type ReactNode } from "react";
import { Loading } from "../loading";


export type TimelineItemContentPlacement = "left" | "right" | "top" | "bottom";
export type TimelineMode = TimelineItemContentPlacement | "alternate";
export type TimelineLabelPosition = "relative" | "same";
export type TimelineDotType = "hollow" | "solid";
export type TimelineLineType = "solid" | "dashed" | "dotted";
type Orientation = "vertical" | "horizontal";
export interface TimelineSlots { children?: ReactNode; dot?: ReactNode; pendingContent?: ReactNode }
export interface TimelineItemSlots { children?: ReactNode; dot?: ReactNode; label?: ReactNode }
export interface TimelineProps extends HTMLAttributes<HTMLDivElement>, TimelineSlots {
  reverse?: boolean;
  orientation?: Orientation;
  mode?: TimelineMode;
  pending?: boolean | string;
  labelPosition?: TimelineLabelPosition;
}
export interface TimelineItemProps extends HTMLAttributes<HTMLDivElement>, TimelineItemSlots {
  dotColor?: string;
  dotType?: TimelineDotType;
  lineColor?: string;
  lineType?: TimelineLineType;
  contentPlacement?: TimelineItemContentPlacement;
}
export type TimelineInstance = HTMLDivElement;
export type TimelineItemInstance = HTMLDivElement;
export const timelineProps = {
  reverse: {type:Boolean},
  orientation: {type:String, default:"vertical", validator:(value: unknown) => value === "vertical" || value === "horizontal"},
  mode: {type:String, default:"left", validator:(value: string) => ["left","right","top","bottom","alternate"].includes(value)},
  pending: {type:[Boolean,String]},
  labelPosition: {type:String, default:"same", validator:(value: unknown) => value === "same" || value === "relative"},
} as const;
interface ItemLayout {
  order?: readonly string[];
  reverse?: boolean;
  index: number;
  last: boolean;
  orientation: Orientation;
  mode: TimelineMode;
  labelPosition?: TimelineLabelPosition;
}
const Layout = createContext<ItemLayout>({ index:0, last:true, orientation:"vertical", mode:"left" });

function hasContent(node: ReactNode): boolean {
  return node != null && typeof node !== "boolean";
}

function axisSide({mode, orientation, index}: ItemLayout, placement?: TimelineItemContentPlacement) {
  const [first, second] = orientation === "horizontal" ? ["top", "bottom"] : ["left", "right"];
  if (mode !== "alternate") return mode === second ? second : first;
  if (placement) return placement === first ? second : first;
  return index % 2 ? second : first;
}

const TimelineItemControl = forwardRef<TimelineItemInstance, TimelineItemProps>(function TimelineItem({
  dotType = "solid", dotColor, lineType = "solid", lineColor, label, contentPlacement, children, dot, className, ...attrs
}, ref) {
  const context = useContext(Layout);
  const marker = useId();
  const measuredIndex = context.order?.indexOf(marker) ?? -1;
  const layout = measuredIndex < 0 ? context : {...context, index:measuredIndex,
    last:measuredIndex === (context.reverse ? 0 : context.order!.length - 1)};

  const prefix = "mp" + "-timeline-item";
  const name = (part: string) => prefix + "-" + part;
  const labelNode = <div className={name("label")}>{label}</div>;
  const classes = [prefix, name(layout.orientation + "-" + axisSide(layout, contentPlacement)),
    layout.labelPosition && name("label-" + layout.labelPosition), layout.last && name("last"), className];
  return <div role="listitem" {...attrs} data-timeline-item={marker} ref={ref} className={classes.filter(Boolean).join(" ")}>
    <div className={name("dot-wrapper")}>
      <div className={name("dot-line") + " " + name("dot-line-is-" + layout.orientation)}
        style={{[layout.orientation === "horizontal" ? "borderTopStyle" : "borderLeftStyle"]:lineType, borderColor:lineColor}}/>
      <div className={name("dot-content")}>{hasContent(dot) ? <div className={name("dot-custom")}>{dot}</div> :
        <div className={name("dot") + " " + name("dot-" + dotType)} style={{[dotType === "solid" ? "backgroundColor" : "borderColor"]:dotColor}}/>}</div>
    </div>
    <div className={name("content-wrapper")}>
      {children != null && <div className={name("content")}>{children}</div>}
      {layout.labelPosition !== "relative" && labelNode}
    </div>
    {layout.labelPosition === "relative" && labelNode}
  </div>;
});

const timelineItemProps = {
  dotColor: String, dotType: String, lineType: String, lineColor: String,
  label: String, contentPlacement: String,
};
export const TimelineItem = withPropsDefaults<TimelineItemProps, TimelineItemInstance>(
  TimelineItemControl, timelineItemProps,
);

function collectChildren(children: ReactNode, parentKey = ""): {key:string; node:ReactNode; item:boolean}[] {
  return Children.toArray(children).flatMap((node,index) => {
    const key = JSON.stringify([parentKey,isValidElement(node) ? node.key : index]);
    if (isValidElement<{children?: ReactNode}>(node) && node.type === Fragment) {
      return collectChildren(node.props.children, key);
    }
    return [{key,node,item:isValidElement(node) && node.type === TimelineItem}];
  });
}
const TimelineRoot = forwardRef<TimelineInstance, TimelineProps>(function Timeline({
  reverse = false, orientation = "vertical", mode = "left", pending, labelPosition = "same",
  children, pendingContent, dot, className, ...attrs
}, ref) {
  const prefix = "mp" + "-timeline";
  const list = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => list.current!, []);
  const [order, setOrder] = useState<readonly string[]>([]);
  useLayoutEffect(() => {
    const host = list.current;
    if (!host) return;
    const measure = () => {
      const markers = [...host.querySelectorAll<HTMLElement>("[data-timeline-item]")]
        .filter(node => node.closest("[data-timeline-root]") === host)
        .map(node => node.dataset.timelineItem!);
      setOrder(previous => previous.length === markers.length && previous.every((id, i) => id === markers[i]) ? previous : markers);
    };
    measure();
    const Observer = host.ownerDocument.defaultView?.MutationObserver;
    const observer = Observer && new Observer(measure);
    observer?.observe(host, {childList:true, subtree:true});
    return () => observer?.disconnect();
  }, []);
  const nodes = collectChildren(children);
  const hasPendingContent = hasContent(pendingContent);
  if (pending || hasPendingContent) {
    const content = hasPendingContent ? pendingContent : typeof pending === "string" ? <div>{pending}</div> : null;
    const pendingDot = hasContent(dot) ? dot : <Loading size={12} />;
    nodes.push({key:"pending",item:true,node:<TimelineItem lineType="dashed" dot={pendingDot}>{content}</TimelineItem>});
  }
  const count = nodes.filter(entry => entry.item).length;
  let index = 0;
  const classes = [prefix, prefix + "-" + mode, prefix + "-direction-" + orientation, reverse && prefix + "-is-reverse", className];
  return <div role="list" {...attrs} data-timeline-root="" ref={list} className={classes.filter(Boolean).join(" ")}>
    {nodes.map(({key,node,item}) => {
      const position = index;
      if (item) index++;
      return <Layout.Provider key={key} value={{order, reverse, index:position, last:position === (reverse ? 0 : count - 1), orientation, mode, labelPosition}}>
        {node}
      </Layout.Provider>;
    })}
  </div>;
});
export const Timeline = Object.assign(withPropsDefaults<TimelineProps, TimelineInstance>(TimelineRoot, timelineProps), {Item: TimelineItem});
