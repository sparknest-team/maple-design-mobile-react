"use client";
import { IconChevronUp } from "@maple-design/icons-react/icon-chevron-up";
import { IconChevronDown } from "@maple-design/icons-react/icon-chevron-down";
import { IconMinus } from "@maple-design/icons-react/icon-minus";
import { IconPlus } from "@maple-design/icons-react/icon-plus";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode, type RefObject } from "react";
import type { StepMethod } from "./number-arithmetic";

export interface StepRepeat { method: StepMethod; pointerId: number | undefined; stop(): void }

interface StepButtonProps {
  repeatRef: RefObject<StepRepeat | null>;
  method: StepMethod;
  label: string;
  disabled: boolean;
  press: boolean;
  compact: boolean;
  advance: (direction: StepMethod, event: Event) => boolean;
  children?: ReactNode;
}

export function StepButton({ repeatRef, method, label, disabled, press, compact, advance, children }: StepButtonProps) {
  const Icon = method === "plus" ? (compact ? IconChevronUp : IconPlus) : (compact ? IconChevronDown : IconMinus);
  const latest = useRef(advance);
  useLayoutEffect(() => { latest.current = advance; });
  function stopOwnRepeat(event: ReactPointerEvent<HTMLButtonElement>) {
    const repeat = repeatRef.current;
    if (repeat?.method === method && (repeat.pointerId === undefined || repeat.pointerId === event.pointerId)) repeat.stop();
  }
  useLayoutEffect(() => () => {
    if (repeatRef.current?.method === method) repeatRef.current.stop();
  }, [disabled, method, repeatRef]);
  return <button type="button" tabIndex={-1} aria-label={label} disabled={disabled}
    className="mp-input-number__step-button"
    onClick={event => {
      if (event.currentTarget.matches(":disabled") || event.detail !== 0) return;
      repeatRef.current?.stop();
      advance(method, event.nativeEvent);
    }}
    onPointerDown={event => {
      const button = event.currentTarget;
      if (button.matches(":disabled") || event.button !== 0 || event.isPrimary === false) return;
      event.preventDefault();
      repeatRef.current?.stop();
      const view = button.ownerDocument.defaultView;
      const original = event.nativeEvent;
      if (!view || !press) { advance(method, original); return; }
      let timer: number | undefined;
      let focused: Element | null = null;
      let fieldsetObserver: MutationObserver | undefined;
      const pointerId = original.pointerId;
      function stopPointer(event: PointerEvent) {
        if (pointerId === undefined || event.pointerId === pointerId) stop();
      }
      function stop() {
        if (repeatRef.current?.stop !== stop) return;
        repeatRef.current = null;
        view!.clearTimeout(timer);
        fieldsetObserver?.disconnect();
        focused?.removeEventListener("blur", stop);
        view!.removeEventListener("pointerup", stopPointer, true);
        view!.removeEventListener("pointercancel", stopPointer, true);
        view!.removeEventListener("mouseup", stop);
        view!.removeEventListener("blur", stop);
      }
      function tick() {
        if (repeatRef.current?.stop !== stop) return;
        if (button.matches(":disabled")) { stop(); return; }
        const changed = latest.current(method, original);
        if (!changed) stop();
        else if (repeatRef.current?.stop === stop) timer = view!.setTimeout(tick, 150);
      }
      repeatRef.current = { method, pointerId, stop };
      view.addEventListener("pointerup", stopPointer, true);
      view.addEventListener("pointercancel", stopPointer, true);
      if (pointerId === undefined) view.addEventListener("mouseup", stop);
      view.addEventListener("blur", stop);
      const fieldset = button.closest("fieldset");
      if (fieldset && view.MutationObserver) {
        fieldsetObserver = new view.MutationObserver(() => { if (button.matches(":disabled")) stop(); });
        for (let ancestor: HTMLFieldSetElement | null = fieldset; ancestor; ancestor = ancestor.parentElement?.closest("fieldset") ?? null) {
          fieldsetObserver.observe(ancestor, { attributes: true, attributeFilter: ["disabled"] });
        }
      }
      const changed = advance(method, original);
      if (!changed || button.matches(":disabled")) stop();
      else if (repeatRef.current?.stop === stop) {
        focused = view.document.activeElement;
        focused?.addEventListener("blur", stop);
        timer = view.setTimeout(tick, 800);
      }
    }}
    onPointerLeave={stopOwnRepeat} onPointerUp={stopOwnRepeat} onPointerCancel={stopOwnRepeat}>
    {children ?? <Icon aria-hidden="true" focusable="false" />}
  </button>;
}
