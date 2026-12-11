"use client";
import { Children, Fragment, cloneElement, forwardRef, isValidElement, type CSSProperties,
  type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { Avatar, type AvatarProps } from "./Avatar";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { avatarGroupProps } from "./props";
import { AvatarGroupContext } from "./context";
import { Popover, type PopoverProps } from "../popover";

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement>, Pick<AvatarProps, "shape" | "size" | "autoFixFontSize"> {
  maxCount?: number;
  zIndexAscend?: boolean;
  maxStyle?: CSSProperties;
  maxPopoverProps?: Omit<PopoverProps, "children" | "content" | "renderReference">;
  offset?: number | string;
  vertical?: boolean;
}
export type AvatarGroupInstance = HTMLDivElement;
type Item = ReactElement<{children?:ReactNode; style?:CSSProperties}>;
function items(nodes:ReactNode, parentKey = ""): Item[] {
  return Children.toArray(nodes).flatMap(child => {
    if (!isValidElement<Item["props"]>(child)) return [];
    const key = parentKey + String(child.key);
    return child.type === Fragment ? items(child.props.children, key + "/") : [cloneElement(child, {key})];
  });
}
const AvatarGroupControl = forwardRef<AvatarGroupInstance, AvatarGroupProps>(function AvatarGroup({
  shape = "circle", size, autoFixFontSize = true, maxCount = 0, zIndexAscend, maxStyle, maxPopoverProps,
  offset, vertical, children, className, style, ...attrs
}, ref) {
  const all = items(children);
  const limit = Number.isInteger(maxCount) && maxCount > 0 ? maxCount : all.length;
  const visible = all.slice(0,limit), hidden = all.slice(limit);
  const layers = visible.length + Number(hidden.length > 0);
  const length = typeof offset === "number" ? Number.isFinite(offset) ? offset + "px" : undefined :
    typeof offset === "string" && /^-?\d+(\.\d+)?$/.test(offset) ? offset + "px" : offset;
  return <AvatarGroupContext.Provider value={{shape, size, autoFixFontSize}}>
    <div {...attrs} ref={ref} className={["mp-avatar-group", vertical && "mp-avatar-group--vertical", className].filter(Boolean).join(" ")}
      style={{"--mp-avatar-group-offset":length,...style} as CSSProperties}>
      {visible.map((child,index) => cloneElement(child, {style:{...child.props.style,zIndex:zIndexAscend ? index+1 : layers-index}}))}
      {hidden.length > 0 && <Popover {...maxPopoverProps} renderReference={undefined} content={<div className="mp-avatar-group__popover">{hidden}</div>}>
        <Avatar role="button" tabIndex={0} className="mp-avatar-group__max-count-avatar"
          style={{...maxStyle,zIndex:zIndexAscend ? layers : 1}}>{`+${hidden.length}`}</Avatar>
      </Popover>}
    </div>
  </AvatarGroupContext.Provider>;
});
export const AvatarGroup = withPropsDefaults<AvatarGroupProps, AvatarGroupInstance>(AvatarGroupControl, avatarGroupProps);
