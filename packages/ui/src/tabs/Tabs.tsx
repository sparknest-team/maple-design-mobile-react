"use client";
import { anchorDirection, observeAnchorDirection } from "../trigger/anchor-direction";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { fieldsetDisablesControl } from "../_utils/use-fieldset-disabled";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  Children,
  Component,
  forwardRef,
  Fragment,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type RefObject,
  type ReactElement,
  type ReactNode,
  type Ref,
  type SyntheticEvent,
} from "react";
import { componentSizes, type ComponentSize } from "../utils/constants";
import { resolvePropsDefaults, withPropsDefaults } from "../_utils/with-props-defaults";
import { LocaleDirectionContext } from "../locale-provider/direction";
import { tabsDefaults } from "../locale/defaults/tabs";
import { useI18n } from "../locale/runtime";

export type TabsName = string | number;
export type TabsVariant =
  "line" | "card" | "outline" | "plain" | "capsule" | "enclosed";
export type TabsTrigger = "click" | "hover";
export type TabsIndicatorPosition = "normal" | "reverse";
export type TabsScrollPosition = "start" | "end" | "center" | "auto" | number;
export type TabsActivationMode = "manual" | "automatic";
export type TabsBeforeChange = (
  name: TabsName,
  previousName: TabsName | undefined,
) => boolean | void | Promise<boolean | void>;
export interface TabsEmits {
  onChange?: (name: TabsName) => void;
  onTabClick?: (name: TabsName, event: Event) => void;
  onAdd?: (event: Event) => void;
  onDelete?: (name: TabsName, event: Event) => void;
}
export interface TabsSlots {
  children?: ReactNode;
}
export interface TabNavSlots extends TabsSlots {
  title?: ReactNode;
  icon?: ReactNode;
}
export type TabPaneSlots = TabNavSlots;
export type TabItemSlots = TabsSlots;
export type TabsItemsSlots = TabsSlots;
export interface TabsNavsSlots extends TabsSlots {
  prefix?: ReactNode;
  suffix?: ReactNode;
  addIcon?: ReactNode;
}
export interface TabsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange">, TabsEmits {
  ref?: Ref<HTMLDivElement>;
  value?: TabsName;
  defaultValue?: TabsName;
  size?: ComponentSize;
  variant?: TabsVariant;
  tabListAriaLabel?: string;
  orientation?: "horizontal" | "vertical";
  indicatorPosition?: TabsIndicatorPosition;
  editable?: boolean;
  showAddButton?: boolean;
  autoSwitch?: boolean;
  lazyLoad?: boolean;
  destroyOnHide?: boolean;
  justify?: boolean;
  animation?: boolean;
  hideContent?: boolean;
  swipeable?: boolean;
  activationMode?: TabsActivationMode;
  trigger?: TabsTrigger;
  scrollPosition?: TabsScrollPosition;
  scrollButtons?: boolean | "auto";
  itemClass?: string;
  itemStyle?: CSSProperties;
  itemWrapperClass?: string;
  itemWrapperStyle?: CSSProperties;
  tabClass?: string;
  tabStyle?: CSSProperties;
  flush?: boolean;
  beforeChange?: TabsBeforeChange;
}
type Native = Omit<HTMLAttributes<HTMLDivElement>, "title" | "prefix">;
export interface TabNavProps extends Native, TabNavSlots {
  name: TabsName;
  disabled?: boolean;
  closable?: boolean;
  itemVertical?: boolean;
  ref?: Ref<HTMLDivElement>;
}
export interface TabItemProps extends Native {
  name: TabsName;
  lazyLoad?: boolean;
  destroyOnHide?: boolean;
  flush?: boolean;
  ref?: Ref<HTMLDivElement>;
}
export interface TabPaneProps extends TabNavProps {
  lazyLoad?: boolean;
  destroyOnHide?: boolean;
  flush?: boolean;
}
export interface TabsNavsExpose {
  resize(): void;
}
export interface TabsNavsProps extends Native, TabsNavsSlots {
  ref?: Ref<TabsNavsExpose>;
}
export interface TabsItemsProps extends Native {
  ref?: Ref<HTMLDivElement>;
}
export type TabsInstance = HTMLDivElement;
export type TabNavInstance = HTMLDivElement;
export type TabPaneInstance = HTMLDivElement;
export type TabItemInstance = HTMLDivElement;
export type TabsItemsInstance = HTMLDivElement;
export type TabsNavsInstance = TabsNavsExpose;

const n = (suffix = "") => "mp-tabs" + suffix;
const cls = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(" ");
const navigation = {
  name: { type: [String, Number], required: true },
  title: String,
  disabled: Boolean,
  closable: { type: Boolean, default: true },
  itemVertical: Boolean,
};
const panel = {
  name: navigation.name,
  lazyLoad: { type: Boolean, default: undefined },
  destroyOnHide: { type: Boolean, default: undefined },
  flush: { type: Boolean, default: undefined },
};
export const tabNavProps = navigation,
  tabItemProps = panel,
  tabPaneProps = { ...navigation, ...panel },
  tabsNavsProps = {},
  tabsItemsProps = {};
const choice = (initial: string, values: string[]) => ({
  type: String,
  default: initial,
  validator: (v: string) => values.includes(v),
});
export const tabsProps = {
  value: { type: [String, Number], default: undefined },
  defaultValue: { type: [String, Number], default: undefined },
  variant: choice("line", [
    "line",
    "card",
    "outline",
    "plain",
    "capsule",
    "enclosed",
  ]),
  size: {
    type: String,
    validator: (v: ComponentSize) => componentSizes.includes(v),
  },
  tabListAriaLabel: String,
  orientation: choice("horizontal", ["horizontal", "vertical"]),
  indicatorPosition: choice("normal", ["normal", "reverse"]),
  editable: Boolean,
  showAddButton: Boolean,
  autoSwitch: Boolean,
  lazyLoad: Boolean,
  destroyOnHide: Boolean,
  justify: Boolean,
  animation: Boolean,
  itemClass: String,
  itemStyle: Object,
  itemWrapperClass: String,
  itemWrapperStyle: Object,
  tabClass: String,
  tabStyle: Object,
  hideContent: Boolean,
  trigger: choice("click", ["click", "hover"]),
  scrollPosition: {
    type: [String, Number],
    default: "auto",
    validator: (v: TabsScrollPosition) =>
      typeof v === "number"
        ? Number.isFinite(v)
        : ["auto", "start", "center", "end"].includes(v),
  },
  scrollButtons: {
    type: [Boolean, String],
    default: "auto",
    validator: (v: unknown) => typeof v === "boolean" || v === "auto",
  },
  activationMode: choice("automatic", ["automatic", "manual"]),
  swipeable: Boolean,
  flush: Boolean,
  beforeChange: Function,
};
interface State {
  direction?: "rtl" | "ltr";
  options: TabsProps;
  enabled: TabsName[];
  panels: Set<TabsName>;
  active?: TabsName;
  stop?: TabsName;
  id: (name: TabsName, part: string) => string;
  setFocus: (name: TabsName) => void;
  select: (name: TabsName) => void;
  add: (event: Event) => void;
  remove: (name: TabsName, event: Event, source: HTMLElement) => void;
}
const Context = createContext<State | null>(null);
function useTabs() {
  const ctx = useContext(Context);
  if (!ctx) throw Error("A tabs child requires Tabs");
  return ctx;
}
function scope(el: HTMLElement) {
  return el.getRootNode() as Document | ShadowRoot;
}
function canActivateButton(event: SyntheticEvent<HTMLButtonElement>) {
  return !event.currentTarget.matches(":disabled") && eventOriginatesWithin(event);
}
function focusTab(from: HTMLElement, id: string) {
  const target = scope(from).getElementById(id);
  if (!target || target.matches(":disabled")) return false;
  target.focus();
  return target.isConnected && scope(target).activeElement === target && !target.matches(":disabled");
}
const tabNavPropsDefaults = {current: {} as Partial<TabNavProps>};
const TabNavControl = forwardRef<TabNavInstance, TabNavProps>(function TabNav({
  name,
  title,
  icon,
  children,
  disabled,
  closable = true,
  itemVertical,
  className,
  style,
  ...attrs
}, ref) {
  const ctx = useTabs(),
    o = ctx.options,
    { t } = useI18n(tabsDefaults),
    selected = name === ctx.active;
  return (
    <div
      {...attrs}
      ref={ref}
      style={{ ...o.tabStyle, ...style }}
      className={cls(
        n("__tab"),
        selected && n("--tab-active"),
        disabled && n("--tab-disabled"),
        o.tabClass,
        className,
      )}
    >
      <button
        type="button"
        role="tab"
        className={cls(n("__tab-button"), itemVertical && n("--item-vertical"))}
        id={ctx.id(name, "tab")}
        aria-selected={selected}
        aria-keyshortcuts={o.editable && closable ? "Delete" : undefined}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        aria-controls={ctx.panels.has(name) ? ctx.id(name, "panel") : undefined}
        tabIndex={!disabled && name === ctx.stop ? 0 : -1}
        onFocus={(e) => { if (e.target === e.currentTarget && canActivateButton(e)) ctx.setFocus(name); }}
        onPointerEnter={(e) => {
          if (o.trigger === "hover" && e.pointerType === "mouse" && canActivateButton(e))
            ctx.select(name);
        }}
        onClick={(e) => {
          if (!canActivateButton(e)) return;
          ctx.select(name);
          o.onTabClick?.(name, e.nativeEvent);
        }}
        onKeyDown={(e) => {
          if (
            e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229 ||
            e.altKey || e.ctrlKey || e.metaKey || !canActivateButton(e)
          ) return;
          if (e.key === "Delete" && o.editable && closable) {
            e.preventDefault();
            ctx.remove(name, e.nativeEvent, e.currentTarget);
            return;
          }
          const vertical = o.orientation === "vertical",
            reverse = anchorDirection(e.currentTarget, ctx.direction) === "rtl";
          const prev = vertical
              ? "ArrowUp"
              : reverse
                ? "ArrowRight"
                : "ArrowLeft",
            next = vertical
              ? "ArrowDown"
              : reverse
                ? "ArrowLeft"
                : "ArrowRight";
          const index = ctx.enabled.indexOf(name),
            length = ctx.enabled.length;
          let target: TabsName | undefined;
          if (e.key === "Home") target = ctx.enabled[0];
          else if (e.key === "End") target = ctx.enabled.at(-1);
          else if (e.key === prev || e.key === next)
            target =
              ctx.enabled[
                (index + (e.key === next ? 1 : -1) + length) % length
              ];
          if (target === undefined) return;
          e.preventDefault();
          if (focusTab(e.currentTarget, ctx.id(target, "tab")) && o.activationMode !== "manual")
            ctx.select(target);
        }}
      >
        {icon != null && <span className={n("__icon")}>{icon}</span>}
        <span id={ctx.id(name, "title")} className={n("__tab-title")}>
          {title ?? children ?? String(name)}
        </span>
      </button>
      {o.editable && closable && (
        <button
          type="button"
          className={n("__close")}
          tabIndex={-1}
          disabled={disabled}
          aria-labelledby={ctx.id(name, "close") + " " + ctx.id(name, "title")}
          onClick={(e) => { if (canActivateButton(e)) ctx.remove(name, e.nativeEvent, e.currentTarget); }}
        >
          <span id={ctx.id(name, "close")} className={n("__visually-hidden")}>
            {t("tabs.close")}
          </span>
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
});
export const TabNav = withPropsDefaults<TabNavProps, TabNavInstance>(TabNavControl, tabNavProps, tabNavPropsDefaults);
interface PanelFocusProps {
  active: boolean;
  target?: string;
  panel: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}
class PanelFocus extends Component<PanelFocusProps> {
  getSnapshotBeforeUpdate(previous: PanelFocusProps) {
    const panel = this.props.panel.current;
    if (!previous.active || this.props.active || !panel) return null;
    const root = scope(panel),
      origin = root.activeElement;
    return origin && panel.contains(origin) ? { root, origin } : null;
  }
  componentDidUpdate(
    _previous: PanelFocusProps,
    _state: unknown,
    snapshot: { root: Document | ShadowRoot; origin: Element } | null,
  ) {
    if (!snapshot || !this.props.target) return;
    const { root, origin } = snapshot,
      current = root.activeElement;
    if (!current || current === origin || current === origin.ownerDocument.body)
      root.getElementById(this.props.target)?.focus();
  }
  render() {
    return this.props.children;
  }
}
const tabItemPropsDefaults = {current: {} as Partial<TabItemProps>};
const TabItemControl = forwardRef<TabItemInstance, TabItemProps>(function TabItem({
  name,
  lazyLoad,
  destroyOnHide,
  flush,
  children,
  className,
  style,
  ...attrs
}, ref) {
  const ctx = useTabs(),
    o = ctx.options,
    active = ctx.active === name,
    mergedFlush = flush ?? o.flush ?? false;
  const panelRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => panelRef.current!, []);
  const [visited, visit] = useState(active);
  if (active && !visited) visit(true);
  const mounted =
    active ||
    (!(destroyOnHide ?? o.destroyOnHide) &&
      (!(lazyLoad ?? o.lazyLoad) || visited));
  return (
    <PanelFocus
      active={active}
      target={ctx.active === undefined ? undefined : ctx.id(ctx.active, "tab")}
      panel={panelRef}
    >
      <div
        {...attrs}
        ref={panelRef}
        id={ctx.id(name, "panel")}
        role="tabpanel"
        aria-labelledby={ctx.id(name, "tab")}
        hidden={!active}
        tabIndex={0}
        className={cls(
          n("__content-item"),
          active && n("--content-item-active"),
          o.itemWrapperClass,
          className,
        )}
        style={{ ...o.itemWrapperStyle, ...style }}
      >
        {mounted && (
          <div className={cls(n("__pane"), mergedFlush && n("__pane--flush"), o.itemClass)} style={o.itemStyle}>
            {children}
          </div>
        )}
      </div>
    </PanelFocus>
  );
});
export const TabItem = withPropsDefaults<TabItemProps, TabItemInstance>(TabItemControl, tabItemProps, tabItemPropsDefaults);
const tabPanePropsDefaults = {current: {} as Partial<TabPaneProps>};
const TabPaneControl = forwardRef<TabPaneInstance, TabPaneProps>(function TabPane({
  title: _title,
  icon: _icon,
  disabled: _disabled,
  closable: _closable,
  itemVertical: _vertical,
  ...props
}, ref) {
  return <TabItem {...props} ref={ref} />;
});
export const TabPane = withPropsDefaults<TabPaneProps, TabPaneInstance>(TabPaneControl, tabPaneProps, tabPanePropsDefaults);
const TabsItemsControl = forwardRef<TabsItemsInstance, TabsItemsProps>(function TabsItems({
  children, className, onTouchStart, onTouchCancel, onTouchEnd, ...attrs
}, ref) {
  const ctx = useTabs(),
    o = ctx.options,
    origin = useRef<{ id: number; x: number; y: number } | null>(null);
  return (
    <div
      {...attrs}
      ref={ref}
      hidden={o.hideContent}
      className={cls(
        n("__content"),
        o.swipeable && n("--swipeable"),
        o.animation && n("--animated"),
        className,
      )}
      onTouchStart={(e) => {
        if (!e.nativeEvent.composedPath().includes(e.currentTarget)) return;
        onTouchStart?.(e);
        const p = e.touches[0];
        origin.current =
          !e.defaultPrevented &&
          !fieldsetDisablesControl(e.currentTarget) &&
          o.swipeable &&
          p &&
          e.touches.length === 1 &&
          !(e.target as Element).closest(
            "input,textarea,select,button,a,[contenteditable=true],[data-tabs-no-swipe]",
          )
            ? { id: p.identifier, x: p.clientX, y: p.clientY }
            : null;
      }}
      onTouchCancel={(e) => {
        if (!e.nativeEvent.composedPath().includes(e.currentTarget)) return;
        const start = origin.current;
        if (start && Array.from(e.changedTouches).some(p => p.identifier === start.id))
          origin.current = null;
        onTouchCancel?.(e);
      }}
      onTouchEnd={(e) => {
        if (!e.nativeEvent.composedPath().includes(e.currentTarget)) return;
        const start = origin.current,
          p = start && Array.from(e.changedTouches).find(point => point.identifier === start.id);
        if (p) origin.current = null;
        onTouchEnd?.(e);
        if (
          e.defaultPrevented ||
          fieldsetDisablesControl(e.currentTarget) ||
          !o.swipeable ||
          !start ||
          !p ||
          e.touches.length ||
          ctx.active === undefined
        )
          return;
        const dx = p.clientX - start.x,
          dy = p.clientY - start.y,
          index = ctx.enabled.indexOf(ctx.active);
        if (index < 0 || Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy))
          return;
        const target =
          ctx.enabled[
            index + (dx < 0 ? 1 : -1) * (anchorDirection(e.currentTarget, ctx.direction) === "rtl" ? -1 : 1)
          ];
        if (target !== undefined) ctx.select(target);
      }}
    >
      {children}
    </div>
  );
});
export const TabsItems = withPropsDefaults<TabsItemsProps, TabsItemsInstance>(TabsItemsControl, tabsItemsProps);
const TabsNavsControl = forwardRef<TabsNavsInstance, TabsNavsProps>(function TabsNavs({
  children,
  prefix,
  suffix,
  addIcon,
  className,
  ...attrs
}, ref) {
  const ctx = useTabs(),
    o = ctx.options,
    { t } = useI18n(tabsDefaults),
    list = useRef<HTMLDivElement>(null),
    [overflow, setOverflow] = useState(false),
    [reversed, setReversed] = useState(false);
  const vertical = o.orientation === "vertical",
    position = o.scrollPosition;
  const resize = useCallback(() => {
    const el = list.current;
    if (!el) return;
    const extent = vertical ? el.clientHeight : el.clientWidth;
    const reverse = !vertical && anchorDirection(el, ctx.direction) === "rtl";
    setReversed(reverse);
    setOverflow((vertical ? el.scrollHeight : el.scrollWidth) > extent);
    const tab = el.querySelector<HTMLElement>("[aria-selected=true]");
    if (!tab || extent <= 0) return;
    const box = el.getBoundingClientRect(),
      rect = tab.getBoundingClientRect();
    const start = vertical ? rect.top - box.top : rect.left - box.left,
      end = start + (vertical ? rect.height : rect.width) - extent;
    const delta =
      position === "center"
        ? (start + end) / 2
        : position === "start"
          ? reverse
            ? end
            : start
          : position === "end"
            ? reverse
              ? start
              : end
            : typeof position === "number"
              ? reverse
                ? end + position
                : start - position
              : start < 0
                ? start
                : Math.max(0, end);
    if (vertical) el.scrollTop += delta;
    else el.scrollLeft += delta;
  }, [vertical, position, ctx.direction]);
  useImperativeHandle(ref, () => ({ resize }), [resize]);
  useLayoutEffect(() => {
    const el = list.current,
      win = el?.ownerDocument.defaultView;
    if (!el || !win) return;
    const observer = win.ResizeObserver && new win.ResizeObserver(resize);
    const stopDirection = observeAnchorDirection(el, ctx.direction, resize);
    observer?.observe(el);
    for (const child of el.children) observer?.observe(child);
    resize();
    win.addEventListener("resize", resize);
    function wheel(e: WheelEvent) {
      if (
        el &&
        !vertical &&
        el.scrollWidth > el.clientWidth &&
        Math.abs(e.deltaY) > Math.abs(e.deltaX)
      ) {
        e.preventDefault();
        el.scrollLeft += e.deltaY * (anchorDirection(el, ctx.direction) === "rtl" ? -1 : 1);
      }
    }
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      stopDirection?.();
      observer?.disconnect();
      win.removeEventListener("resize", resize);
      el.removeEventListener("wheel", wheel);
    };
  }, [resize, vertical, children, ctx.active, ctx.direction, o.size, o.variant]);
  function button(direction: number) {
    if (!overflow || o.scrollButtons === false) return null;
    return (
      <button
        type="button"
        className={cls(
          n("__scroll-button"),
          (o.scrollButtons ?? "auto") === "auto" && n("--scroll-auto"),
        )}
        aria-label={t(direction < 0 ? "tabs.previous" : "tabs.next")}
        onClick={(e) => {
          if (!canActivateButton(e)) return;
          const el = list.current;
          if (!el) return;
          if (vertical) el.scrollTop += direction * el.clientHeight;
          else el.scrollLeft += direction * el.clientWidth * (anchorDirection(el, ctx.direction) === "rtl" ? -1 : 1);
        }}
      >
        {direction < 0 !== reversed ? "‹" : "›"}
      </button>
    );
  }
  return (
    <div className={n("__nav")}>
      {prefix}
      {button(-1)}
      <div
        {...attrs}
        ref={list}
        role="tablist"
        aria-orientation={o.orientation ?? "horizontal"}
        aria-label={
          attrs["aria-label"] ??
          (attrs["aria-labelledby"] ? undefined : o.tabListAriaLabel)
        }
        className={cls(n("__nav-list"), className)}
      >
        {children}
      </div>
      {button(1)}
      {o.editable && o.showAddButton && (
        <button
          type="button"
          className={n("__add")}
          aria-label={t("tabs.add")}
          onClick={(e) => { if (canActivateButton(e)) ctx.add(e.nativeEvent); }}
        >
          {addIcon ?? "+"}
        </button>
      )}
      {suffix}
    </div>
  );
});
export const TabsNavs = withPropsDefaults<TabsNavsProps, TabsNavsInstance>(TabsNavsControl, tabsNavsProps);
function flatten(nodes: ReactNode): ReactNode[] {
  return Children.toArray(nodes).flatMap((node) =>
    isValidElement<{ children?: ReactNode }>(node) && node.type === Fragment
      ? flatten(node.props.children)
      : [node],
  );
}
function isPane(node: ReactNode): node is ReactElement<TabPaneProps> {
  return isValidElement<TabPaneProps>(node) && node.type === TabPane;
}
const View = forwardRef<TabsInstance, TabsProps>(function View(props, ref) {
  const {
    children,
    value,
    defaultValue,
    variant = "line",
    size,
    orientation,
    indicatorPosition,
    justify,
    className,
    ...rest
  } = props;
  const attrs = Object.fromEntries(
    Object.entries(rest).filter(
      ([k]) =>
        !Object.hasOwn(tabsProps, k) &&
        !["onChange", "onTabClick", "onDelete", "onAdd"].includes(k),
    ),
  );
  const uid = useId(),
    [local, setLocal] = useState(defaultValue),
    [focused, setFocus] = useState<TabsName>();
  const inheritedDirection = useContext(LocaleDirectionContext);
  const nodes = flatten(children),
    panes = nodes.filter(isPane),
    paneProps = panes.map(pane => resolvePropsDefaults(pane.props, tabPanePropsDefaults.current) as TabPaneProps),
    navs: TabNavProps[] = [],
    panels = new Set<TabsName>();
  function collect(items: ReactNode[]) {
    for (const node of items) {
      if (
        !isValidElement<{ children?: ReactNode }>(node) ||
        node.type === Tabs ||
        node.type === TabPane ||
        node.type === TabItem ||
        node.type === TabNav
      )
        continue;
      const nested = flatten(node.props.children);
      if (node.type === TabsNavs) {
        for (const child of nested)
          if (isValidElement<TabNavProps>(child) && child.type === TabNav)
            navs.push(resolvePropsDefaults(child.props, tabNavPropsDefaults.current) as TabNavProps);
      } else if (node.type === TabsItems) {
        for (const child of nested) {
          if (!isValidElement<TabItemProps>(child)) continue;
          const name = child.type === TabItem
            ? child.props.name ?? tabItemPropsDefaults.current.name
            : child.props.name;
          if (name !== undefined) panels.add(name);
        }
      } else collect(nested);
    }
  }
  collect(nodes);
  for (const pane of paneProps) {
    navs.push(resolvePropsDefaults(pane, tabNavPropsDefaults.current) as TabNavProps);
    panels.add(pane.name);
  }
  const enabled = navs.filter((x) => !x.disabled).map((x) => x.name);
  const active =
    value ??
    (local !== undefined && enabled.includes(local) ? local : enabled[0]);
  const stop =
    focused !== undefined && enabled.includes(focused)
      ? focused
      : active !== undefined && enabled.includes(active)
        ? active
        : enabled[0];
  const pendingAdd = useRef<{names: Set<TabsName>; active: TabsName | undefined} | null>(null);
  const [guardPending, setGuardPending] = useState(false);
  const guardTaskRef = useRef<{ id: number; target: TabsName } | null>(null);
  const guardSeqRef = useRef(0);
  const mountedRef = useRef(true);
  const cancelGuard = useCallback(() => {
    if (guardTaskRef.current) {
      guardTaskRef.current = null;
      if (mountedRef.current) setGuardPending(false);
    }
  }, []);
  const prevGuardDeps = useRef({ value, beforeChange: props.beforeChange });
  useLayoutEffect(() => {
    if (
      prevGuardDeps.current.value !== value ||
      prevGuardDeps.current.beforeChange !== props.beforeChange
    ) {
      prevGuardDeps.current = { value, beforeChange: props.beforeChange };
      guardTaskRef.current = null;
      setGuardPending(false);
    }
  }, [value, props.beforeChange]);
  const selection = useRef<{
    active: TabsName | undefined;
    controlled: boolean;
    enabled: TabsName[];
    beforeChange: TabsProps["beforeChange"];
    onChange: TabsProps["onChange"];
  } | null>(null);
  const commitSelect = useCallback((name: TabsName) => {
    const state = selection.current;
    if (!state || state.active === name || !state.enabled.includes(name)) return;
    if (!state.controlled) {
      // A second interaction in the same batch must see the accepted local value.
      state.active = name;
      setLocal(name);
    }
    state.onChange?.(name);
  }, []);
  const select = useCallback((name: TabsName) => {
    const state = selection.current;
    if (!state || !state.enabled.includes(name)) return;
    if (state.active === name) {
      cancelGuard();
      return;
    }
    if (!state.beforeChange) {
      pendingAdd.current = null;
      commitSelect(name);
      return;
    }
    if (guardTaskRef.current?.target === name) return;
    pendingAdd.current = null;
    let guardResult: boolean | void | Promise<boolean | void>;
    try {
      guardResult = state.beforeChange(name, state.active);
    } catch {
      cancelGuard();
      return;
    }
    if (
      guardResult != null &&
      typeof (guardResult as PromiseLike<boolean | void>).then === "function"
    ) {
      const taskId = ++guardSeqRef.current;
      guardTaskRef.current = { id: taskId, target: name };
      setGuardPending(true);
      Promise.resolve(guardResult).then(
        (allowed) => {
          if (!mountedRef.current || guardTaskRef.current?.id !== taskId) return;
          guardTaskRef.current = null;
          setGuardPending(false);
          if (allowed === false) return;
          commitSelect(name);
        },
        () => {
          if (!mountedRef.current || guardTaskRef.current?.id !== taskId) return;
          guardTaskRef.current = null;
          setGuardPending(false);
        },
      );
      return;
    }
    cancelGuard();
    if (guardResult === false) return;
    commitSelect(name);
  }, [cancelGuard, commitSelect]);
  const id = (name: TabsName, part: string) =>
    uid + "-" + part + "-" + typeof name + "-" + encodeURIComponent(name);
  const pending = useRef<{
    name: TabsName;
    index: number;
    source: HTMLElement;
    root: Document | ShadowRoot;
    cancel: () => void;
  } | null>(null);
  useLayoutEffect(() => {
    selection.current = {active, controlled: value !== undefined, enabled, beforeChange: props.beforeChange, onChange: props.onChange};
    const request = pendingAdd.current;
    if (request) {
      if (!props.autoSwitch || request.active !== active) pendingAdd.current = null;
      else if (enabled.some(name => !request.names.has(name))) select(enabled.at(-1)!);
    }
    const job = pending.current;
    if (!job || navs.some((x) => x.name === job.name)) return;
    const current = job.root.activeElement,
      target = enabled[Math.min(job.index, enabled.length - 1)];
    job.cancel();
    if (
      target !== undefined &&
      (!current ||
        current === job.source ||
        current === job.source.ownerDocument.body)
    )
      job.root.getElementById(id(target, "tab"))?.focus();
  });
  useLayoutEffect(
    () => {
      mountedRef.current = true;
      return () => {
        mountedRef.current = false;
        guardTaskRef.current = null;
        selection.current = null;
        pending.current?.cancel();
        pendingAdd.current = null;
      };
    },
    [],
  );
  function remove(name: TabsName, event: Event, el: HTMLElement) {
    pendingAdd.current = null;
    pending.current?.cancel();
    const root = scope(el),
      source = root.activeElement as HTMLElement | null;
    if (source && el.parentElement?.contains(source)) {
      const doc = el.ownerDocument;
      const cancel = () => {
        doc.removeEventListener("focusin", cancel, true);
        doc.removeEventListener("pointerdown", cancel, true);
        pending.current = null;
      };
      doc.addEventListener("focusin", cancel, true);
      doc.addEventListener("pointerdown", cancel, true);
      pending.current = {
        name,
        index: enabled.indexOf(name),
        source,
        root,
        cancel,
      };
    }
    props.onDelete?.(name, event);
  }
  function add(event: Event) {
    if (!props.onAdd) return;
    pendingAdd.current = props.autoSwitch
      ? {names: new Set(navs.map(nav => nav.name)), active}
      : null;
    props.onAdd(event);
  }
  return (
    <Context.Provider
      value={{
        options: props,
        direction: props.dir === "rtl" || props.dir === "ltr" ? props.dir : inheritedDirection,
        enabled,
        panels,
        active,
        stop,
        id,
        setFocus,
        select,
        add,
        remove,
      }}
    >
      <div
        {...attrs}
        aria-busy={
          guardPending ||
          (attrs["aria-busy"] as HTMLAttributes<HTMLDivElement>["aria-busy"])
        }
        ref={ref}
        dir={props.dir}
        className={cls(
          n(),
          n("--variant-" + variant),
          n("--size-" + (size ?? "md")),
          orientation === "vertical" && n("--vertical"),
          justify && n("--justify"),
          indicatorPosition === "reverse" && n("--indicator-reverse"),
          props.flush && n("--flush"),
          className,
        )}
      >
        {panes.length ? (
          <>
            {nodes.filter((node) => !isPane(node))}
            <TabsNavs>
              {paneProps.map(p => (
                <TabNav
                  key={id(p.name, "nav")}
                  name={p.name}
                  title={p.title}
                  icon={p.icon}
                  disabled={p.disabled}
                  closable={p.closable}
                  itemVertical={p.itemVertical}
                />
              ))}
            </TabsNavs>
            <TabsItems>{panes}</TabsItems>
          </>
        ) : (
          children
        )}
      </div>
    </Context.Provider>
  );
});
export const Tabs = Object.assign(withPropsDefaults<TabsProps, TabsInstance>(View, tabsProps), {
  TabPane,
  TabNav,
  TabsNavs,
  TabItem,
  TabsItems,
});
