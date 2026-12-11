"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useCallback,
  useContext,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { Badge, type BadgeProps } from "../badge";
import { Button, type ButtonProps } from "../button";
import { Icon } from "../icon";
import { Loading } from "../loading";
import { useRippleRef } from "../ripple";

type Name = string | number;
export type TabBarVariant = "standard" | "pill";
export type TabBarBeforeChange = (active: Name) => unknown;
export type TabBarInstance = HTMLDivElement;
export type TabBarItemInstance = HTMLButtonElement;
export interface TabBarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue"
> {
  value?: Name;
  defaultValue?: Name;
  loading?: boolean;
  fixed?: boolean;
  border?: boolean;
  safeArea?: boolean;
  placeholder?: boolean;
  zIndex?: number | string;
  variant?: TabBarVariant;
  activeColor?: string;
  inactiveColor?: string;
  beforeChange?: TabBarBeforeChange | readonly TabBarBeforeChange[];
  onChange?: (active: Name) => void;
  onValueChange?: (active: Name) => void;
  onGuardError?: (error: unknown, target: Name) => void;
  fab?: ReactNode;
  fabProps?: ButtonProps;
  onFabClick?: () => void;
}
type ItemSlot = ReactNode | ((scope: { active: boolean }) => ReactNode);
export interface TabBarItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "name" | "children" | "onClick"
> {
  name?: Name;
  label?: string;
  icon?: string;
  renderIcon?: ItemSlot;
  children?: ItemSlot;
  badge?: boolean | BadgeProps;
  onClick?: (value: Name) => void;
}
export const tabBarProps = {
  value: { type: [Number, String], default: undefined },
  defaultValue: { type: [Number, String], default: 0 },
  loading: Boolean,
  zIndex: [Number, String],
  fixed: Boolean,
  border: Boolean,
  variant: {
    type: String,
    default: "standard",
    validator: (v: string) => ["standard", "pill"].includes(v),
  },
  safeArea: Boolean,
  placeholder: Boolean,
  activeColor: String,
  inactiveColor: String,
  fabProps: Object,
  beforeChange: { type: [Function, Array], default: undefined },
};
export const tabBarItemProps = {
  name: [Number, String],
  label: String,
  icon: String,
  badge: { type: [Boolean, Object], default: false },
};
interface Entry {
  id: string;
  name?: Name;
}
interface Group {
  entries: Entry[];
  names: (Name | undefined)[];
  selected: number;
  loading: boolean;
  variant: TabBarVariant;
  activeColor?: string;
  inactiveColor?: string;
  fab: boolean;
  toggle: (name: Name) => void;
}
const Context = createContext<Group | null>(null);
const Position = createContext(-1);
const cls = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(" ");
function content(slot: ItemSlot, active: boolean) {
  return typeof slot === "function" ? slot({ active }) : slot;
}
const Item = forwardRef<TabBarItemInstance, TabBarItemProps>(function Item(
  {
    name,
    label,
    icon,
    renderIcon,
    children,
    badge,
    onClick,
    className,
    style,
    disabled,
    ...attrs
  },
  ref,
) {
  const ctx = useContext(Context),
    initialIndex = useContext(Position),
    id = useId(),
    node = useRef<HTMLButtonElement | null>(null);
  const ripple = useRippleRef<HTMLButtonElement>({
    disabled: disabled || ctx?.loading,
  });
  const bind = useCallback(
    (el: HTMLButtonElement | null) => {
      node.current = el;
      ripple(el);
    },
    [ripple],
  );
  useImperativeHandle(ref, () => node.current!, []);
  if (!ctx) throw Error("TabBarItem requires TabBar");
  const registered = ctx.entries.findIndex((item) => item.id === id);
  const index = registered >= 0 ? registered : initialIndex;
  const active = index >= 0 && index === ctx.selected,
    pill = ctx.variant === "pill",
    count = ctx.names.length;
  const prefix = "mp-tab-bar-item",
    gap =
      ctx.fab &&
      (count % 2
        ? index === count - 1 && "--right-space"
        : index === count / 2 - 1
          ? "--right-half-space"
          : index === count / 2 && "--left-half-space");
  const glyph =
    renderIcon != null ? (
      content(renderIcon, active)
    ) : icon ? (
      <Icon
        name={icon}
        className={prefix + "__icon"}
        mp-tab-bar-item-cover=""
      />
    ) : null;
  const badgeProps = typeof badge === "object" ? badge : { dot: true };
  return (
    <button
      {...attrs}
      ref={bind}
      type="button"
      aria-pressed={active}
      disabled={disabled || ctx.loading}
      data-mp-tab-item={id}
      data-mp-tab-name={name === undefined ? undefined : JSON.stringify(name)}
      className={cls(
        prefix,
        "mp--box",
        pill && prefix + "--variant-padding",
        active && !pill && prefix + "--active",
        gap && prefix + gap,
        className,
      )}
      style={{ color: active ? ctx.activeColor : ctx.inactiveColor, ...style }}
      onClick={(event) => {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        const target = name ?? index;
        onClick?.(target);
        ctx.toggle(target);
      }}
    >
      <div
        className={cls(
          prefix + "__icon-container",
          pill && prefix + "--variant-icon-container",
          pill && active && prefix + "--variant-active",
        )}
      >
        {badge ? (
          <Badge
            status="danger"
            size="xs"
            position="top-right"
            mode="floating"
            {...badgeProps}
            className={cls(prefix + "__badge", badgeProps.className)}
            mp-tab-bar-item-cover=""
          >
            {glyph ?? <></>}
          </Badge>
        ) : (
          glyph
        )}
      </div>
      <span className={prefix + "__label"}>
        {children === undefined ? label : content(children, active)}
      </span>
    </button>
  );
});
const itemDefaults: { current: Partial<TabBarItemProps> } = { current: {} };
export const TabBarItem = withPropsDefaults<
  TabBarItemProps,
  TabBarItemInstance
>(Item, tabBarItemProps, itemDefaults);
function positionChildren(
  children: ReactNode,
  names: (Name | undefined)[],
): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement<TabBarItemProps>(child) || child.type === TabBar)
      return child;
    if (child.type === TabBarItem) {
      const index = names.push(child.props.name === undefined ? itemDefaults.current.name : child.props.name) - 1;
      return <Position.Provider value={index}>{child}</Position.Provider>;
    }
    if (
      child.props.children != null &&
      typeof child.props.children !== "function"
    ) {
      const start = names.length;
      const nested = positionChildren(child.props.children, names);
      if (start !== names.length) return cloneElement(child, {}, nested);
    }
    return child;
  });
}
const Bar = forwardRef<TabBarInstance, TabBarProps>(function Bar(
  {
    value,
    defaultValue = 0,
    loading = false,
    fixed,
    border,
    safeArea,
    placeholder,
    zIndex,
    variant = "standard",
    activeColor,
    inactiveColor,
    beforeChange,
    onChange,
    onValueChange,
    onGuardError,
    fab,
    fabProps,
    onFabClick,
    children,
    className,
    style,
    ...attrs
  },
  ref,
) {
  const host = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => host.current!, []);
  const [local, setLocal] = useState(defaultValue),
    [previous, setPrevious] = useState(value);
  if (previous !== value) {
    setPrevious(value);
    if (value === undefined && previous !== undefined) setLocal(previous);
  }
  const active = value ?? local;
  const initial: (Name | undefined)[] = [];
  const positioned = positionChildren(children, initial);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [pending, setPending] = useState<Name>();
  const transaction = useRef<{ version: number; target?: Name }>({
    version: 0,
  });
  const listeners = useRef({ onChange, onValueChange, onGuardError });
  useLayoutEffect(() => {
    listeners.current = { onChange, onValueChange, onGuardError };
  }, [onChange, onValueChange, onGuardError]);
  const names = entries.length ? entries.map((e) => e.name) : initial;
  const explicit = names.findIndex(
    (name) => name !== undefined && name === active,
  );
  const selected =
    explicit >= 0
      ? explicit
      : names.findIndex((name, i) => name === undefined && i === active);
  const [height, setHeight] = useState<number>();
  const refresh = useCallback(() => {
    const el = host.current;
    if (!el) return;
    const next = Array.from(
      el.querySelectorAll<HTMLElement>("[data-mp-tab-item]"),
    )
      .filter((node) => node.closest("[data-mp-tab-bar]") === el)
      .map((node) => ({
        id: node.dataset.mpTabItem!,
        name:
          node.dataset.mpTabName === undefined
            ? undefined
            : (JSON.parse(node.dataset.mpTabName) as Name),
      }));
    setEntries((old) =>
      old.length === next.length &&
      old.every(
        (item, i) => item.id === next[i]!.id && item.name === next[i]!.name,
      )
        ? old
        : next,
    );
  }, []);
  useLayoutEffect(refresh);
  useLayoutEffect(() => {
    const el = host.current,
      win = el?.ownerDocument.defaultView;
    if (!el || !win) return;
    const observer = new win.MutationObserver(refresh);
    observer.observe(el, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-mp-tab-name"],
    });
    return () => observer.disconnect();
  }, [refresh]);
  useLayoutEffect(() => {
    if (!fixed || !placeholder) return;
    const el = host.current,
      win = el?.ownerDocument.defaultView;
    if (!el || !win) return;
    const measure = () => setHeight(el.getBoundingClientRect().height);
    measure();
    const observer = win.ResizeObserver && new win.ResizeObserver(measure);
    observer?.observe(el);
    win.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      win.removeEventListener("resize", measure);
    };
  }, [fixed, placeholder, variant, safeArea]);
  useLayoutEffect(() => {
    const job = transaction.current;
    job.version++;
    job.target = undefined;
    setPending(undefined);
    return () => {
      job.version++;
      job.target = undefined;
    };
  }, [entries, value, beforeChange, loading]);
  const clamped = useRef<string | undefined>(undefined);
  useLayoutEffect(() => {
    if (
      !entries.length ||
      selected >= 0 ||
      typeof active !== "number" ||
      entries.some((item) => item.name !== undefined)
    ) {
      clamped.current = undefined;
      return;
    }
    const next = Math.max(0, Math.min(active, entries.length - 1)),
      key = JSON.stringify([active, next]);
    if (next === active || clamped.current === key) return;
    clamped.current = key;
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }, [entries, active, selected, value, onValueChange]);
  async function toggle(next: Name) {
    const job = transaction.current;
    if (loading || job.target === next) return;
    const request = ++job.version;
    job.target = undefined;
    setPending(undefined);
    if (next === active) return;
    if (beforeChange) {
      job.target = next;
      setPending(next);
      try {
        const result = typeof beforeChange === "function"
          ? beforeChange(next)
          : beforeChange.map((guard) => guard(next));
        const results = await Promise.all(Array.isArray(result) ? result : [result]);
        if (request !== job.version || !results.every(Boolean)) return;
      } catch (error) {
        if (request === job.version) listeners.current.onGuardError?.(error, next);
        return;
      } finally {
        if (request === job.version) {
          job.target = undefined;
          setPending(undefined);
        }
      }
    }
    if (value === undefined) setLocal(next);
    listeners.current.onValueChange?.(next);
    listeners.current.onChange?.(next);
  }
  const fabButtonProps: ButtonProps =
    fabProps?.component === "a"
      ? {
          ...fabProps,
          onClick: (event: MouseEvent<HTMLAnchorElement>) => {
            fabProps.onClick?.(event);
            onFabClick?.();
          },
        }
      : {
          ...fabProps,
          onClick: (event: MouseEvent<HTMLButtonElement>) => {
            fabProps?.onClick?.(event);
            onFabClick?.();
          },
        };
  const busy = loading || pending !== undefined,
    hasFab = fab != null;
  return (
    <>
      <div
        {...attrs}
        role={attrs.role ?? "group"}
        ref={host}
        aria-busy={busy || undefined}
        data-mp-tab-bar=""
        className={cls(
          "mp-tab-bar",
          "mp--box",
          fixed && "mp-tab-bar--fixed",
          border && "mp-tab-bar--border",
          safeArea && "mp-tab-bar--safe-area",
          variant === "pill" && "mp-tab-bar--variant",
          className,
        )}
        style={{ zIndex: zIndex ?? "var(--mp-tab-bar-z-index)", ...style }}
      >
        {busy && (
          <span className="mp-pending-feedback" aria-busy="true">
            <Loading size="sm" />
          </span>
        )}
        <Context.Provider
          value={{
            entries,
            names,
            selected,
            loading,
            variant,
            activeColor,
            inactiveColor,
            fab: hasFab,
            toggle,
          }}
        >
          {positioned}
        </Context.Provider>
        {hasFab && (
          <Button
            status="primary"
            {...fabButtonProps}
            mp-tab-bar__fab=""
            className={cls(
              "mp-tab-bar__fab",
              names.length % 2
                ? "mp-tab-bar--fab-right"
                : "mp-tab-bar--fab-center",
              fabProps?.className,
            )}
          >
            {fab}
          </Button>
        )}
      </div>
      {fixed && placeholder && (
        <div className="mp-tab-bar__placeholder" style={{ height }} />
      )}
    </>
  );
});
export const TabBar = Object.assign(
  withPropsDefaults<TabBarProps, TabBarInstance>(Bar, tabBarProps, { current: {}, identityKeys: ["beforeChange"] }),
  { Item: TabBarItem },
);
