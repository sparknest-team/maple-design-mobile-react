"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { inertAttribute } from "../_utils/inert";
import { forwardRef, useContext, useId, useRef, useState, type HTMLAttributes } from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { FormFieldContext, mergeDescription } from "../form/context";
import { useI18n } from "../locale-provider/LocaleProvider";
import { IconChevronLeft } from "@maple-design/icons-react/icon-chevron-left";
import { toNumber } from "@maple-design/shared-react";
import { Icon } from "../icon";
import { Popup, popupProps, type PopupProps } from "../popup";
import { useRippleRef } from "../ripple";

export type NumberKeyboardTheme = "default" | "custom";
export type NumberKeyboardInstance = HTMLDivElement;
type LayerProps = Pick<PopupProps, "open" | "defaultOpen" | "overlay" | "overlayStyle" | "overlayClass" |
  "overlayClosable" | "lockScroll" | "popupContainer" | "escToClose" | "onOpenChange" | "onOpen" |
  "onOpened" | "onClose" | "onClosed" | "onKeyEscape">;
export interface NumberKeyboardProps extends LayerProps, Omit<HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onInput" | "onChange" | "onBlur" | "children" | "onClose"> {
  value?: string;
  defaultValue?: string;
  theme?: NumberKeyboardTheme;
  maxLength?: number | string;
  extraKey?: string | readonly string[];
  deleteButtonText?: string;
  closeButtonText?: string;
  showDeleteKey?: boolean;
  randomKeyOrder?: boolean;
  hideOnClickOutside?: boolean;
  safeArea?: boolean;
  onValueChange?: (value: string) => void;
  onChange?: (value: string) => void;
  onInput?: (key: string) => void;
  onDelete?: () => void;
  onBlur?: () => void;
}
export const numberKeyboardProps = {
  value: String, defaultValue: {type: String, default: ""}, open: popupProps.open,
  defaultOpen: Boolean, title: String, theme: {type: String, default: "default"},
  maxLength: {type: [Number, String], default: Infinity}, extraKey: {type: [String, Array], default: ""},
  closeButtonText: String, deleteButtonText: String, showDeleteKey: {type: Boolean, default: true},
  randomKeyOrder: Boolean, hideOnClickOutside: {type: Boolean, default: true},
  overlay: popupProps.overlay, overlayClass: String, overlayStyle: Object, lockScroll: popupProps.lockScroll,
  overlayClosable: popupProps.overlayClosable, escToClose: popupProps.escToClose, popupContainer: popupProps.popupContainer,
  safeArea: {type: Boolean, default: true},
} as const;

const prefix = "mp-number-keyboard";
const digits = Array.from("123456789");
type KeyType = "number" | "extra" | "delete" | "blank" | "close";
function Key({kind, text, wider, label, onPress}: {
  kind: KeyType; text?: string; wider?: boolean; label?: string; onPress?: () => void;
}) {
  const blank = kind === "blank";
  const ref = useRippleRef<HTMLButtonElement>({disabled: blank});
  return <button ref={ref} type="button" disabled={blank} aria-hidden={blank || undefined} aria-label={label}
    className={prefix+"__key "+prefix+"__key--"+kind+(wider ? " "+prefix+"__key--wider" : "")} onClick={onPress}>
    {kind === "delete" ? (text ? <span>{text}</span> : (
      <Icon className={prefix+"__key-icon"}>
        <IconChevronLeft aria-hidden="true" />
      </Icon>
    )) : text}
  </button>;
}
function useSyncedDefault<T,>(prop: T | undefined, initial: T) {
  const [previous, setPrevious] = useState(prop);
  const [current, setCurrent] = useState(prop ?? initial);
  if (previous !== prop) {
    setPrevious(prop);
    setCurrent(prop ?? initial);
  }
  return [current, setCurrent] as const;
}
const Keyboard = forwardRef<NumberKeyboardInstance, NumberKeyboardProps>(function Keyboard({
  value, defaultValue = "", open, defaultOpen = false, theme = "default", title, maxLength = Infinity,
  extraKey = "", deleteButtonText, closeButtonText, showDeleteKey = true, randomKeyOrder = false,
  hideOnClickOutside = true, safeArea = true, overlay, overlayClass, overlayStyle, overlayClosable = true,
  lockScroll, popupContainer, escToClose, onOpenChange, onOpen, onOpened, onClose, onClosed, onKeyEscape,
  onValueChange, onChange, onInput, onDelete, onBlur, className, "aria-label": label, "aria-labelledby": labelledBy, ...attrs
}, ref) {
  const editing = useRef({value, text: value ?? defaultValue});
  useLayoutEffect(() => {
    if (editing.current.value !== value) editing.current = {value, text: value ?? defaultValue};
  }, [value, defaultValue]);
  const [visible, setVisible] = useSyncedDefault(open, defaultOpen);
  const acceptingKeys = useRef(false);
  useLayoutEffect(() => {
    acceptingKeys.current = visible;
    return () => { acceptingKeys.current = false; };
  }, [visible]);
  const titleId = useId();
  const field = useContext(FormFieldContext);
  const {t} = useI18n();
  const [order, setOrder] = useState(digits);
  useLayoutEffect(() => {
    const next = [...digits];
    if (randomKeyOrder) for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j]!, next[i]!];
    }
    // Shuffle only after hydration so the first client render matches server markup.
    // oxlint-disable-next-line react/set-state-in-effect
    setOrder(randomKeyOrder ? next : digits);
  }, [randomKeyOrder]);
  const custom = theme === "custom";
  const extras = typeof extraKey === "string" ? (extraKey ? [extraKey] : []) : extraKey;
  function input(key: string) {
    if (!acceptingKeys.current) return;
    const parsed = toNumber(maxLength);
    const unlimited = maxLength === Infinity || maxLength === "Infinity";
    const limit = unlimited ? Infinity : Number.isFinite(parsed) ? Math.max(0, Math.floor(parsed)) : 0;
    const next = editing.current.text + key;
    if (next.length > limit) return;
    editing.current.text = next;
    onChange?.(next);
    onInput?.(key);
    onValueChange?.(next);
  }
  function remove() {
    if (!acceptingKeys.current || !editing.current.text) return;
    const next = editing.current.text.slice(0, -1);
    editing.current.text = next;
    onChange?.(next);
    onDelete?.();
    onValueChange?.(next);
  }
  function changeOpen(next: boolean) {
    if (acceptingKeys.current === next) return;
    acceptingKeys.current = next;
    setVisible(next);
    onOpenChange?.(next);
  }
  const deletion = <Key kind="delete" text={deleteButtonText} label={deleteButtonText ? undefined : t("numberKeyboard.delete")} onPress={remove}/>;
  const done = closeButtonText ?? t("cascaderPickerDoneButtonText");
  return <Popup open={visible} onOpenChange={changeOpen} placement="bottom" className={prefix+"__popup-radius"}
    overlay={overlay} overlayClass={overlayClass} overlayStyle={overlayStyle} lockScroll={lockScroll} popupContainer={popupContainer}
    escToClose={escToClose} overlayClosable={hideOnClickOutside && overlayClosable}
    safeAreaInsetBottom={safeArea} safeAreaInsetLeft={safeArea} safeAreaInsetRight={safeArea}
    onKeyEscape={onKeyEscape} onOpen={onOpen} onOpened={onOpened} onClose={()=>{onClose?.(); onBlur?.();}} onClosed={onClosed}
    aria-label={label ?? (!labelledBy && !title ? t("numberKeyboard.label") : undefined)}
    aria-labelledby={labelledBy ?? (!label && title ? titleId : undefined)}
    aria-describedby={mergeDescription(attrs["aria-describedby"], field.descriptionId)}>
    <div {...attrs} {...(!visible ? inertAttribute : {})} ref={ref}
      className={[prefix, prefix+"--"+theme, "mp--box", className].filter(Boolean).join(" ")}>
      {title && <div id={titleId} className={prefix+"__header"}>{title}</div>}
      <div className={prefix+"__body"}>
        <div className={prefix+"__keys"} dir="ltr">
          {[0,3,6].map(start=><div key={start} className={prefix+"__row"}>{order.slice(start,start+3).map(digit=>
            <Key key={digit} kind="number" text={digit} onPress={()=>input(digit)}/>)}</div>)}
          <div className={prefix+"__row"}>
            {custom && !extras.length && <Key kind="blank"/>}
            {extras.map((key,i)=><Key key={i} kind="extra" text={key} wider={custom && extras.length === 1} onPress={()=>input(key)}/>)}
            <Key kind="number" text="0" onPress={()=>input("0")}/>
            {custom && extras.length <= 1 && <Key kind="blank"/>}
            {!custom && showDeleteKey && deletion}
          </div>
        </div>
        {custom && <div className={prefix+"__sidebar"}>
          {showDeleteKey && deletion}
          <Key kind="close" text={done} label={done || t("numberKeyboard.done")} onPress={()=>changeOpen(false)}/>
        </div>}
      </div>
    </div>
  </Popup>;
});
export const NumberKeyboard = withPropsDefaults<NumberKeyboardProps, NumberKeyboardInstance>(Keyboard, numberKeyboardProps);
