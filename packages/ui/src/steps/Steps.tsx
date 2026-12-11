"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { anchorDirection } from "../trigger/anchor-direction";
import { LocaleDirectionContext } from "../locale-provider/direction";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import {
  Children,
  Fragment,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type ReactElement,
  type KeyboardEvent,
} from "react";

export type StepsType = "default" | "arrow" | "dot" | "navigation";
export type StepStatus = "wait" | "process" | "finish" | "error";
export type StepsSize = "sm" | "md";
export type StepsContentPlacement = "right" | "bottom";
export type StepsInstance = HTMLDivElement;
export type StepInstance = HTMLDivElement;
export type StepsStepInstance = StepInstance;
interface StepScope {
  index: number;
  status: StepStatus;
  active: boolean;
  disabled: boolean;
}
type StepContent = ReactNode | ((scope: StepScope) => ReactNode);
export interface StepProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "title"
> {
  title?: StepContent;
  children?: StepContent;
  description?: StepContent;
  icon?: StepContent;
  node?: StepContent;
  disabled?: boolean;
  status?: StepStatus;
}
export interface StepsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
  modelValue?: number;
  defaultValue?: number;
  type?: StepsType;
  orientation?: "horizontal" | "vertical";
  contentPlacement?: StepsContentPlacement;
  size?: StepsSize;
  status?: StepStatus;
  showLine?: boolean;
  changeable?: boolean;
  finishIcon?: StepContent;
  errorIcon?: StepContent;
  onValueChange?: (current: number) => void;
  onChange?: (current: number, previous: number, event: Event) => void;
}
const validIndex = (value: number) => Number.isSafeInteger(value) && value >= 0;
const normalizeIndex = (value: number) => validIndex(value) ? value : 1;
const statusProp = {
  type: String,
  validator: (value: string) =>
    ["wait", "process", "finish", "error"].includes(value),
};
export const stepsProps = {
  type: {
    type: String,
    default: "default",
    validator: (v: string) =>
      ["default", "arrow", "dot", "navigation"].includes(v),
  },
  orientation: {
    type: String,
    default: "horizontal",
    validator: (v: string) => ["horizontal", "vertical"].includes(v),
  },
  contentPlacement: {
    type: String,
    default: "right",
    validator: (v: string) => ["right", "bottom"].includes(v),
  },
  modelValue: { type: Number, validator: validIndex },
  defaultValue: { type: Number, default: 1, validator: validIndex },
  status: { ...statusProp, default: "process" },
  size: {
    type: String,
    default: "md",
    validator: (v: string) => ["sm", "md"].includes(v),
  },
  showLine: { type: Boolean, default: true },
  changeable: { type: Boolean, default: false },
} as const;
export const stepProps = {
  title: String,
  description: String,
  status: statusProp,
  disabled: { type: Boolean, default: false },
} as const;
const base = "mp-steps";
interface ItemContext {
  index: number;
  current: number;
  status: StepStatus;
  nextError: boolean;
  tabStop: boolean;
  changeable: boolean;
  type: StepsType;
  tail: boolean;
  finishIcon?: StepContent;
  errorIcon?: StepContent;
  focus: (index: number) => void;
  select: (index: number, event: Event) => void;
}
const Item = createContext<ItemContext | undefined>(undefined);
const content = (slot: StepContent, scope: StepScope) =>
  typeof slot === "function" ? slot(scope) : slot;

const StepControl = forwardRef<StepInstance, StepProps>(function Step(
  {
    title,
    children,
    description,
    status,
    icon,
    node,
    disabled = false,
    className,
    onClick,
    onKeyDown,
    onFocus,
    ...attrs
  },
  ref,
) {
  const item = useContext(Item);
  const index = item?.index ?? 0,
    active = item?.current === index;
  const scope = {
    index,
    active,
    disabled,
    status: status ?? item?.status ?? "process",
  };
  const prefix = base + "-item";
  function activate(event: Event) {
    if (!disabled) item?.select(index, event);
  }
  const statusIcon =
    scope.status === "finish"
      ? item?.finishIcon
      : scope.status === "error"
        ? item?.errorIcon
        : undefined;
  const mark =
    scope.status === "finish" || scope.status === "error" ? (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          d={
            scope.status === "finish"
              ? "m4 12 5 5 11-11"
              : "m6 6 12 12M18 6 6 18"
          }
        />
      </svg>
    ) : (
      index
    );
  return (
    <div
      role={item?.changeable ? "button" : "listitem"}
      aria-disabled={item?.changeable ? disabled : undefined}
      aria-current={active ? "step" : undefined}
      {...attrs}
      ref={ref}
      data-step-index={item?.index}
      tabIndex={
        item
          ? item.changeable && item.tabStop && !disabled
            ? 0
            : -1
          : attrs.tabIndex
      }
      className={[
        prefix,
        prefix + "-" + scope.status,
        active && prefix + "-active",
        item?.nextError && prefix + "-next-error",
        disabled && prefix + "-disabled",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onFocus={(e) => {
        onFocus?.(e);
        if (!disabled && e.nativeEvent.composedPath().includes(e.currentTarget)) item?.focus(index);
      }}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && e.nativeEvent.composedPath().includes(e.currentTarget)) activate(e.nativeEvent);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (
          !e.defaultPrevented &&
          item?.changeable &&
          e.target === e.currentTarget &&
          (e.key === "Enter" || e.key === " ")
        ) {
          e.preventDefault();
          activate(e.nativeEvent);
        }
      }}
    >
      {item?.tail && <div className={prefix + "-tail"} />}
      {item?.type !== "arrow" && (
        <div className={prefix + "-node"}>
          {node !== undefined
            ? content(node, scope)
            : item?.type !== "dot" && (
                <div className={base + "-icon"}>
                  {content(icon ?? statusIcon ?? mark, scope)}
                </div>
              )}
        </div>
      )}
      <div className={prefix + "-content"}>
        {(title != null || children != null) && (
          <div className={prefix + "-title"}>
            {content(title ?? children, scope)}
          </div>
        )}
        {description != null && (
          <div className={prefix + "-description"}>
            {content(description, scope)}
          </div>
        )}
      </div>
    </div>
  );
});
function flatten(
  children: ReactNode,
  path = "",
): Array<{ key: string; child: ReactNode }> {
  return Children.toArray(children).flatMap((child, index) => {
    const key =
      path + JSON.stringify(isValidElement(child) ? child.key : index);
    return isValidElement<{ children?: ReactNode }>(child) &&
      child.type === Fragment
      ? flatten(child.props.children, key + "/")
      : [{ key, child }];
  });
}
function isItem(child: ReactNode): child is ReactElement<StepProps> {
  return isValidElement(child) && typeof child.type !== "string";
}
const StepsRoot = forwardRef<StepsInstance, StepsProps>(function Steps(
  {
    children,
    modelValue,
    defaultValue = 1,
    type = "default",
    orientation = "horizontal",
    contentPlacement = "right",
    size = "md",
    status = "process",
    showLine = true,
    changeable = false,
    finishIcon,
    errorIcon,
    onValueChange,
    onChange,
    onKeyDown,
    className,
    ...attrs
  },
  ref,
) {
  const dir = useContext(LocaleDirectionContext);
  const [local, setLocal] = useState(defaultValue),
    [focused, setFocused] = useState<number>();
  const latestLocal = useRef(local);
  useLayoutEffect(() => { latestLocal.current = local; }, [local]);
  const current = normalizeIndex(modelValue ?? local);
  const vertical =
    orientation === "vertical" && type !== "arrow" && type !== "navigation";
  const bottom =
    type === "dot"
      ? !vertical
      : type !== "navigation" && contentPlacement === "bottom";
  const nodes = flatten(children),
    items = nodes.map((n) => n.child).filter(isItem);
  const enabled = items.flatMap((node, i) =>
    (node.props.disabled ?? stepDefaults.current.disabled) ? [] : [i + 1],
  );
  const tabStop =
    focused != null && enabled.includes(focused)
      ? focused
      : enabled.includes(current)
        ? current
        : enabled[0];
  function statusAt(index: number): StepStatus {
    return (
      items[index - 1]?.props.status ?? stepDefaults.current.status ??
      (index < current ? "finish" : index > current ? "wait" : status)
    );
  }
  function select(index: number, event: Event) {
    const previous = normalizeIndex(modelValue ?? latestLocal.current);
    if (!changeable || index === previous) return;
    latestLocal.current = index;
    setLocal(index);
    onValueChange?.(index);
    onChange?.(index, previous, event);
  }
  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || !changeable) return;
    const root = event.currentTarget,
      target = event.target as HTMLElement;
    if (
      !target.matches?.("[data-step-index]") ||
      target.closest("[data-steps-root]") !== root
    )
      return;
    const buttons = Array.from(
      root.querySelectorAll<HTMLElement>(
        '[data-step-index]:not([aria-disabled="true"])',
      ),
    ).filter((el) => el.closest("[data-steps-root]") === root);
    const index = buttons.indexOf(target);
    if (index < 0) return;
    const rtl = anchorDirection(root, dir) === "rtl";
    const next = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight",
      previous = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";
    const to =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? buttons.length - 1
          : event.key === next
            ? Math.min(index + 1, buttons.length - 1)
            : event.key === previous
              ? Math.max(index - 1, 0)
              : undefined;
    if (to !== undefined) {
      event.preventDefault();
      buttons[to]?.focus();
    }
  }
  let index = 0;
  return (
    <div
      role={changeable ? "group" : "list"}
      {...attrs}
      ref={ref}
      data-steps-root=""
      onKeyDown={navigate}
      className={[
        base,
        base + (vertical ? "-vertical" : "-horizontal"),
        base + "-label-" + (bottom ? "vertical" : "horizontal"),
        base + "-mode-" + type,
        base + "-size-" + size,
        changeable && base + "-changeable",
        showLine && base + "-show-line",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {nodes.map(({ key, child }) => {
        if (!isItem(child)) return <Fragment key={key}>{child}</Fragment>;
        index++;
        return (
          <Item.Provider
            key={key}
            value={{
              index,
              current,
              status: statusAt(index),
              nextError:
                index < items.length && statusAt(index + 1) === "error",
              tabStop: index === tabStop,
              type,
              changeable,
              tail: showLine && (bottom || vertical),
              finishIcon,
              errorIcon,
              focus: setFocused,
              select,
            }}
          >
            {child}
          </Item.Provider>
        );
      })}
    </div>
  );
});
const stepDefaults: { current: Partial<StepProps> } = { current: {} };
export const Step = withPropsDefaults<StepProps, StepInstance>(
  StepControl, stepProps, stepDefaults,
);
export const Steps = Object.assign(
  withPropsDefaults<StepsProps, StepsInstance>(StepsRoot, stepsProps),
  { Step },
);
