"use client";
import {
  forwardRef,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { HoverOverlay } from "../hover";
import { Icon } from "../icon";
import { actionSheetDefaults } from "../locale/defaults/action-sheet";
import { useI18n } from "../locale/runtime";
import { Popup, popupProps, type PopupProps } from "../popup";
import { useRippleRef } from "../ripple";

export interface ActionSheetItem {
  name: string;
  color?: string;
  icon?: string;
  iconSize?: string | number;
  namespace?: string;
  className?: string;
  disabled?: boolean;
}
type SheetPopupProps = Pick<
  PopupProps,
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "beforeClose"
  | "swipeToClose"
  | "swipeThreshold"
  | "overlay"
  | "overlayClass"
  | "overlayStyle"
  | "lockScroll"
  | "overlayClosable"
  | "escToClose"
  | "popupContainer"
  | "onOpen"
  | "onOpened"
  | "onClose"
  | "onClosed"
  | "onKeyEscape"
  | "onClickOverlay"
  | "onCloseError"
>;
export interface ActionSheetProps
  extends
    SheetPopupProps,
    Omit<
      HTMLAttributes<HTMLDivElement>,
      "onSelect" | "title" | "onClose" | "onOpen"
    > {
  title?: ReactNode;
  actions?: readonly ActionSheetItem[];
  closeOnClickAction?: boolean;
  safeArea?: boolean;
  onSelect?: (action: ActionSheetItem) => void;
}
export type ActionSheetInstance = HTMLDivElement;
export const actionSheetProps = {
  open: popupProps.open,
  defaultOpen: Boolean,
  title: String,
  actions: { type: Array, default: () => [] },
  beforeClose: Function,
  swipeToClose: Boolean,
  swipeThreshold: popupProps.swipeThreshold,
  overlay: popupProps.overlay,
  overlayClass: String,
  overlayStyle: Object,
  lockScroll: popupProps.lockScroll,
  overlayClosable: popupProps.overlayClosable,
  escToClose: popupProps.escToClose,
  popupContainer: popupProps.popupContainer,
  closeOnClickAction: { type: Boolean, default: true },
  safeArea: Boolean,
} as const;

function ActionButton({
  action,
  select,
}: {
  action: ActionSheetItem;
  select: (action: ActionSheetItem) => void;
}) {
  const [hover, setHover] = useState(false);
  const ripple = useRippleRef<HTMLButtonElement>({ disabled: action.disabled });
  return (
    <button
      type="button"
      ref={ripple}
      onMouseEnter={(e) =>
        setHover(
          !/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            e.currentTarget.ownerDocument.defaultView?.navigator.userAgent ??
              "",
          ),
        )
      }
      onMouseLeave={() => setHover(false)}
      disabled={action.disabled}
      className={[
        "mp-action-sheet__action-item",
        action.className,
        action.disabled && "mp-action-sheet--disabled",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ color: action.color }}
      onClick={() => select(action)}
    >
      {action.icon && (
        <Icon
          mp-action-sheet-cover=""
          className="mp-action-sheet__action-icon"
          name={action.icon}
          size={action.iconSize}
        />
      )}
      <div className="mp-action-sheet__action-name">{action.name}</div>
      <HoverOverlay hovering={!action.disabled && hover} />
    </button>
  );
}
const Sheet = forwardRef<ActionSheetInstance, ActionSheetProps>(
  function ActionSheet(
    {
      open,
      defaultOpen = false,
      title,
      actions = [],
      closeOnClickAction = true,
      safeArea,
      beforeClose,
      swipeToClose,
      swipeThreshold,
      overlay,
      overlayClass,
      overlayStyle,
      lockScroll,
      overlayClosable,
      escToClose,
      popupContainer,
      onOpenChange,
      onOpen,
      onOpened,
      onClose,
      onClosed,
      onCloseError,
      onClickOverlay,
      onKeyEscape,
      onSelect,
      className,
      children,
      "aria-label": label,
      "aria-labelledby": labelledby,
      ...attrs
    },
    ref,
  ) {
    const [local, setLocal] = useState(open ?? defaultOpen);
    const [previous, setPrevious] = useState(open);
    if (open !== previous) {
      setPrevious(open);
      if (open !== undefined) setLocal(open);
    }
    const requestedOpen = open ?? local;
    const opening = useRef<object | undefined>(undefined);
    useLayoutEffect(() => {
      opening.current = requestedOpen ? {} : undefined;
      return () => { opening.current = undefined; };
    }, [requestedOpen]);
    const titleId = "mp-action-sheet-title-" + useId();
    const { t } = useI18n(actionSheetDefaults);
    function change(value: boolean) {
      if (open === undefined) setLocal(value);
      onOpenChange?.(value);
    }
    function renderActions(isVisible: () => boolean) {
      function select(action: ActionSheetItem) {
        if (action.disabled || !isVisible()) return;
        const selectedOpening = opening.current;
        onSelect?.(action);
        if (closeOnClickAction && opening.current === selectedOpening && isVisible()) change(false);
      }
      const occurrences = new Map<string, number>();
      return actions.map(action => {
        const occurrence = occurrences.get(action.name) ?? 0;
        occurrences.set(action.name, occurrence + 1);
        return <ActionButton key={action.name + "-" + occurrence} action={action} select={select} />;
      });
    }
    return (
      <Popup
        open={requestedOpen}
        onOpenChange={change}
        placement="bottom"
        className="mp-action-sheet__popup-radius"
        {...{
          beforeClose,
          swipeToClose,
          swipeThreshold,
          overlay,
          overlayClass,
          overlayStyle,
          lockScroll,
          overlayClosable,
          escToClose,
          popupContainer,
          onOpen,
          onOpened,
          onClose,
          onClosed,
          onCloseError,
          onClickOverlay,
          onKeyEscape,
        }}
        safeAreaInsetBottom={safeArea}
        safeAreaInsetLeft={safeArea}
        safeAreaInsetRight={safeArea}
        closeOnRouteChange
        aria-label={label}
        aria-labelledby={labelledby ?? (label ? undefined : titleId)}
      >
        {({ close, pending, isVisible }) => (
          <div
            {...attrs}
            ref={ref}
            className={["mp-action-sheet mp--box", className]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="mp-action-sheet__header" data-popup-swipe-handle="">
              <div id={titleId}>
                <div className="mp-action-sheet__title">
                  {title ?? t("actionSheetTitle")}
                </div>
              </div>
              <button
                type="button"
                className="mp-action-sheet__close"
                disabled={pending}
                onClick={(e) => void close("close", e.nativeEvent)}
              >
                {t("dialogCancelButtonText")}
              </button>
            </div>
            {children ?? renderActions(isVisible)}
          </div>
        )}
      </Popup>
    );
  },
);
export const ActionSheetComponent = withPropsDefaults<
  ActionSheetProps,
  ActionSheetInstance
>(Sheet, actionSheetProps);
