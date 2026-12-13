"use client";
import { usePortalDirection } from "../locale-provider/direction";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { forwardRef,
  useId, useImperativeHandle, useRef, useState,
  type CSSProperties, type HTMLAttributes, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode, type Ref,
} from "react";
import { TextEditorContext } from "../_components/text-editor-events";
import { NumberField } from "../input-number/NumberField";
import { useFormErrorDescription } from "../form/context";
import type { SemanticStatus } from "../utils/constants";
import { sliderBounds, sliderFraction, sliderTicks, sliderValueAt, sliderValues, snap, stepValue, type SliderValue } from "./model";

export interface SliderInstance { focus(index?: number): void; blur(): void }
export interface SliderTrackProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "onStart" | "onEnd"> {
  ref?: Ref<SliderInstance>;
  value?: SliderValue | null;
  defaultValue?: SliderValue;
  min?: number | string;
  max?: number | string;
  step?: number | string;
  range?: boolean;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  status?: SemanticStatus;
  showTicks?: boolean;
  showInput?: boolean;
  marks?: Record<number, string>;
  showTooltip?: boolean | "always";
  formatTooltip?: (value: number) => string | number;
  ariaLabel?: string | [string, string];
  renderButton?: (scope: { currentValue: number; index: number }) => ReactNode;
  onChange?: (value: SliderValue) => void;
  onStart?: () => void;
  onEnd?: (value: SliderValue) => void;
}

type Thumb = 0 | 1;
type Gesture = { proposed: SliderValue; finish(): void };
const prefix = "mp-slider";
const equal = (a: SliderValue, b: SliderValue) => Array.isArray(a) && Array.isArray(b)
  ? a[0] === b[0] && a[1] === b[1] : a === b;

export const SliderTrack = forwardRef<SliderInstance, SliderTrackProps & {
  singleLabel?: string;
  readValue?: () => SliderValue | null;
  canInteract?: (allowComposition?: boolean) => boolean;
}>(function SliderTrack({ value, readValue, canInteract, defaultValue = 0, min, max, step, range = false,
  orientation = "horizontal", disabled, readOnly, error, status, showTicks, showInput, marks, showTooltip = true,
  ariaLabel, singleLabel, formatTooltip, renderButton, onChange, onStart, onEnd, className, ...attrs }, ref) {
  const bounds = sliderBounds(min, max, step);
  const [local, setLocal] = useState(defaultValue);
  const localValue = useRef(local);
  const pair = sliderValues(value === undefined ? local : value, range, bounds);
  const current = range ? pair : pair[1];
  const [track, setTrack] = useState<HTMLDivElement | null>(null);
  const disabledByFieldset = useFieldsetDisabled(track);
  const inactive = disabled || bounds.min === bounds.max || disabledByFieldset;
  const blocked = inactive || readOnly;
  const vertical = orientation === "vertical";
  const rootRef = useRef<HTMLDivElement>(null);
  const lowInput = useRef<HTMLInputElement>(null);
  const highInput = useRef<HTMLInputElement>(null);
  const rtl = usePortalDirection(track, attrs.dir === "ltr" || attrs.dir === "rtl" ? attrs.dir : undefined) === "rtl";
  const gesture = useRef<Gesture | null>(null);
  const revision = useRef(0);
  const [dragging, setDragging] = useState<Thumb>();
  const [hover, setHover] = useState<Thumb>();
  const [focused, setFocused] = useState<Thumb>();
  const tip = useId();
  const indices: Thumb[] = range ? [0, 1] : [1];
  function focus(index = 0) {
    const root = rootRef.current;
    if (inactive || fieldsetDisablesControl(root)) return;
    root?.querySelectorAll<HTMLElement>(`:scope > .${prefix}__track > .${prefix}__thumb`)[index]?.focus();
  }
  useImperativeHandle(ref, () => ({ focus, blur() {
    const root = rootRef.current;
    const active = (root?.getRootNode() as Document | ShadowRoot | undefined)?.activeElement as HTMLElement | null;
    if (active && root?.contains(active)) active.blur();
  }}));
  const live = useRef({ pair, blocked, canInteract, onChange, onEnd, value, readValue, rtl });
  useLayoutEffect(() => { live.current = { pair, blocked, canInteract, onChange, onEnd, value, readValue, rtl }; });
  useLayoutEffect(() => () => {
    revision.current++;
    gesture.current?.finish();
  }, [blocked, min, max, step, range, orientation]);
  useLayoutEffect(() => () => {
    setHover(undefined);
    setFocused(undefined);
  }, []);
  function interactionBlocked() {
    const state = live.current;
    return state.blocked || state.canInteract?.() === false || fieldsetDisablesControl(track);
  }
  function readPair() {
    const state = live.current;
    if (state.readValue) return sliderValues(state.readValue(), range, bounds);
    return state.value === undefined ? sliderValues(localValue.current, range, bounds) : state.pair;
  }
  function propose(index: Thumb, number: number) {
    const state = live.current;
    const pair = readPair();
    const [low, high] = pair;
    if (interactionBlocked()) return range ? pair : high;
    const snapped = snap(number, bounds);
    const next: SliderValue = !range ? snapped : index === 0 ? [Math.min(snapped, high), high] : [low, Math.max(snapped, low)];
    const previous = gesture.current?.proposed;
    if (gesture.current) gesture.current.proposed = next;
    if (!equal(range ? pair : high, next) && (previous === undefined || !equal(previous, next))) {
      if (state.value === undefined) {
        localValue.current = next;
        setLocal(next);
      }
      state.onChange?.(next);
    }
    return next;
  }
  function key(event: KeyboardEvent, index: Thumb) {
    if (interactionBlocked() || event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
    const direction = !vertical && rtl ? -1 : 1;
    const steps: Record<string, number> = { ArrowLeft: -direction, ArrowRight: direction, ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 };
    const next = event.key === "Home" ? bounds.min : event.key === "End" ? bounds.max :
      Object.hasOwn(steps, event.key) ? stepValue(readPair()[index], steps[event.key]!, bounds) : undefined;
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    commitStep(index, next);
  }
  function onEndValue(next: SliderValue) { live.current.onEnd?.(next); }
  function commitStep(index: Thumb, next: number) {
    if (interactionBlocked()) return;
    const startedRevision = revision.current;
    const pair = readPair();
    const initial = range ? pair : pair[1];
    onStart?.();
    onEndValue(revision.current === startedRevision ? propose(index, next) : initial);
  }
  function numberAt(rect: DOMRect, point: { clientX: number; clientY: number }) {
    const length = vertical ? rect.height : rect.width;
    if (!length) return;
    const offset = vertical ? rect.bottom - point.clientY : live.current.rtl ? rect.right - point.clientX : point.clientX - rect.left;
    return sliderValueAt(Math.min(1, Math.max(0, offset / length)), bounds);
  }
  function nearest(number: number): Thumb {
    if (!range) return 1;
    if (number < pair[0]) return 0;
    if (number >= pair[1]) return 1;
    return Math.abs(number - pair[0]) < Math.abs(number - pair[1]) ? 0 : 1;
  }
  function start(event: ReactPointerEvent<HTMLElement>, thumb?: Thumb) {
    if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
    if (thumb !== undefined) event.stopPropagation();
    if (!track || interactionBlocked() || gesture.current || event.button > 0 || event.isPrimary === false) return;
    const rect = track.getBoundingClientRect();
    const initial = numberAt(rect, event);
    if (initial === undefined) return;
    event.preventDefault();
    const index = thumb ?? nearest(initial);
    const capture = event.currentTarget, id = event.pointerId, doc = capture.ownerDocument;
    let started = false;
    function move(e: PointerEvent) {
      if (e.pointerId !== id) return;
      if (interactionBlocked()) {
        finish();
        return;
      }
      e.preventDefault();
      const next = numberAt(rect, e);
      if (next !== undefined) propose(index, next);
    }
    function end(e: PointerEvent) {
      if (e.pointerId !== id) return;
      if (e.type === "pointerup") move(e);
      finish();
    }
    function finish() {
      if (gesture.current !== session) return;
      gesture.current = null;
      doc.removeEventListener("pointermove", move);
      doc.removeEventListener("pointerup", end);
      doc.removeEventListener("pointercancel", end);
      doc.defaultView?.removeEventListener("blur", finish);
      capture.removeEventListener("lostpointercapture", end);
      try {
        if (capture.hasPointerCapture?.(id)) capture.releasePointerCapture(id);
      } catch {
        // The browser can release capture before cancellation cleanup finishes.
      }
      setDragging(undefined);
      if (started) onEndValue(session.proposed);
    }
    const session = { proposed: current, finish };
    gesture.current = session;
    try { capture.setPointerCapture?.(id); } catch { /* Document listeners handle unavailable capture. */ }
    doc.addEventListener("pointermove", move, { passive: false });
    doc.addEventListener("pointerup", end);
    doc.addEventListener("pointercancel", end);
    doc.defaultView?.addEventListener("blur", finish);
    capture.addEventListener("lostpointercapture", end);
    focus(range ? index : 0);
    if (gesture.current !== session) return;
    if (interactionBlocked()) {
      finish();
      return;
    }
    setDragging(index);
    started = true;
    onStart?.();
    if (gesture.current === session && thumb === undefined) propose(index, initial);
  }
  const percent = (n: number) => sliderFraction(n, bounds) * 100;
  const position = (n: number): CSSProperties => vertical ? { bottom: percent(n) + "%" } : { left: (rtl ? 100 - percent(n) : percent(n)) + "%" };
  const extent = (percent(pair[1]) - percent(pair[0])) + "%";
  const ticks = showTicks ? sliderTicks(bounds) : [];
  const description = useFormErrorDescription().describe(attrs["aria-describedby"]);
  return <div {...attrs} ref={rootRef} className={[prefix, prefix+"--"+orientation, status && prefix+"--status-"+status, inactive && prefix+"--disabled", readOnly && prefix+"--readonly", error && prefix+"--error", marks && prefix+"--marks", className].filter(Boolean).join(" ")}
    role={attrs.role ?? (range && attrs["aria-labelledby"]?.trim() ? "group" : undefined)}>
    <div className={prefix+"__track"} ref={setTrack} onPointerDown={event => start(event)}
      onClick={event => {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        if (event.detail || blocked || (event.target as Element).closest('[role="slider"]')) return;
        const n = numberAt(event.currentTarget.getBoundingClientRect(), event);
        if (n !== undefined) commitStep(nearest(n), n);
      }}>
      <div className={prefix+"__rail"}/>
      <div className={prefix+"__fill"} style={{...position(!vertical && rtl ? pair[1] : pair[0]), [vertical ? "height" : "width"]: extent}}/>
      {ticks.map((n, i) => (
        <span key={i} aria-hidden="true" className={prefix+"__tick"+(n >= pair[0] && n <= pair[1] ? " "+prefix+"__tick--active" : "")} style={position(n)}/>
      ))}
      {Object.entries(marks ?? {}).filter(([n]) => Number(n) >= bounds.min && Number(n) <= bounds.max).map(([n,label]) =>
        <span key={n} aria-hidden="true" className={prefix+"__mark"} style={position(Number(n))}>{label}</span>)}
      {indices.map(index => {
        const n = pair[index], text = formatTooltip?.(n) ?? n;
        const visible = !inactive && showTooltip && (showTooltip === "always" || [hover, focused, dragging].includes(index));
        return <div key={index} role="slider" tabIndex={inactive ? undefined : 0}
          className={prefix+"__thumb"+(dragging === index ? " "+prefix+"__thumb--dragging" : "")} style={position(n)}
          aria-label={Array.isArray(ariaLabel) ? ariaLabel[index] : ariaLabel ?? attrs["aria-label"]}
          aria-labelledby={range ? undefined : attrs["aria-labelledby"] ?? singleLabel} aria-description={attrs["aria-description"]}
          aria-describedby={[description, visible && tip+index].filter(Boolean).join(" ") || undefined}
          aria-valuemin={range && index === 1 ? pair[0] : bounds.min} aria-valuemax={index === 0 ? pair[1] : bounds.max}
          aria-valuenow={n} aria-valuetext={String(text)} aria-orientation={orientation}
          aria-invalid={error || attrs["aria-invalid"]} aria-disabled={inactive || undefined} aria-readonly={readOnly || undefined}
          onKeyDown={event => key(event, index)} onPointerDown={event => start(event, index)}
          onFocus={event => { if (event.target === event.currentTarget) setFocused(index); }}
          onBlur={event => { if (event.target === event.currentTarget) setFocused(undefined); }}
          onMouseEnter={event => { if (event.currentTarget.contains(event.target as Node)) setHover(index); }}
          onMouseLeave={event => { if (event.currentTarget.contains(event.target as Node)) setHover(undefined); }}>
          {renderButton ? renderButton({currentValue:n, index}) : <span className={prefix+"__handle"}/>}
          {visible && <span role="tooltip" id={tip+index} className={prefix+"__tooltip"}>{text}</span>}
        </div>;
      })}
    </div>
    {showInput && <div className={prefix+"__inputs"}>{indices.map(index => {
      const input = index === 0 ? lowInput : highInput;
      return <TextEditorContext.Provider key={index} value={canInteract ? { input, canEdit: () => canInteract(true) } : undefined}>
        <NumberField mode="input" ref={input} value={pair[index]} step={bounds.step}
          min={range && index === 1 ? pair[0] : bounds.min} max={index === 0 ? pair[1] : bounds.max}
          disabled={inactive} readOnly={readOnly} error={error} status={status} aria-invalid={error || attrs["aria-invalid"]}
          aria-label={Array.isArray(ariaLabel) ? ariaLabel[index] : ariaLabel ?? attrs["aria-label"]}
          aria-labelledby={range ? undefined : attrs["aria-labelledby"] ?? singleLabel} aria-description={attrs["aria-description"]}
          aria-describedby={description} onCommit={next => commitStep(index, next ?? bounds.min)}/>
      </TextEditorContext.Provider>;
    })}</div>}
  </div>;
});
