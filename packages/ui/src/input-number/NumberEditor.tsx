"use client";
import { captureTextSelection, type NativeDataAttributes } from "../utils/text-input-value";
import { useTextEditorEvents } from "../_components/text-editor-events";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useRef, useState, type InputHTMLAttributes, type RefObject, type Ref, type KeyboardEvent } from "react";
import { invokeBeforeHook, type BeforeHookDone, type BeforeHookResult } from "../utils/before-hook";
import { clampNumber, formatNumberValue, getNumberPrecision, parseNumberInput, resolveNumberBounds } from "./number-value";
import { roundNumber, stepNumber, type StepMethod } from "./number-arithmetic";

export type NumberModel = number | null | undefined;
export interface NumberDraftHandle {
  candidate(): NumberModel;
  discard(): void;
}
export interface NumberEditorProps extends Omit<InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "onInput" | "min" | "max" | "step" | "type" | "size">, NativeDataAttributes {
  ref?: Ref<HTMLInputElement>;
  sessionPending?: boolean;
  draftRef?: RefObject<NumberDraftHandle | null>;
  confirmDraft?: (event: KeyboardEvent<HTMLInputElement>) => void;
  value?: NumberModel;
  readValue?: () => NumberModel;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  parser?: (text: string) => string;
  formatter?: (text: string) => string;
  disableInput?: boolean;
  disableIncrement?: boolean;
  disableDecrement?: boolean;
  incrementButton?: boolean;
  decrementButton?: boolean;
  modelEvent?: "change" | "input";
  emptyValues?: readonly unknown[];
  clearable?: boolean;
  emptyValue?: NumberModel | (() => NumberModel);
  onClear?: (event: Event) => void;
  beforeCommit?: (payload: {value: NumberModel; previousValue: NumberModel}, done: BeforeHookDone,
    context: {signal: AbortSignal}) => BeforeHookResult;
  onChange?: (value: NumberModel, event: Event) => void;
  onCommit?: (value: NumberModel, event: Event) => void;
  onInput?: (value: NumberModel, text: string, event: Event) => void;
  onStep?: (value: number, direction: StepMethod, event: Event) => void;
  onCommitError?: (error: unknown) => void;
}
const defaultEmpty = [undefined, null];
const finite = (n: NumberModel) => n === null ? null : clampNumber(n, -Infinity, Infinity);
type NumberDraft = { raw: string; display: string; number: number | undefined };

export function useNumberEditor({ ref, draftRef, sessionPending = false, confirmDraft, value, readValue, defaultValue, min, max, precision, step = 1, formatter, parser,
  modelEvent = "change", clearable, emptyValue, onClear, emptyValues = defaultEmpty, disabled, readOnly, disableInput,
  disableIncrement, disableDecrement, incrementButton = true, decrementButton = true, beforeCommit,
  onChange, onInput, onCommit, onCommitError, onStep, onKeyDown, onBlur, onCompositionStart, onCompositionEnd, ...attrs }: NumberEditorProps & {
    ref: RefObject<HTMLInputElement | null>;
  }, stopRepeat: () => void, editorRef: Ref<HTMLInputElement>) {
  const [local, setLocal] = useState(() => finite(defaultValue));
  const model = value === undefined ? local : finite(value);
  const readModel = () => readValue ? finite(readValue()) : model;
  const bounds = resolveNumberBounds(min, max);
  const digits = getNumberPrecision(step, precision);
  const format = (n: NumberModel) => {
    const text = formatNumberValue(emptyValues.includes(n) ? undefined : n, digits);
    return text ? formatter?.(text) ?? text : "";
  };
  const [draft, setDraft] = useState<NumberDraft>();
  const latestDraft = useRef(draft);
  const writeDraft = useCallback((next: NumberDraft | undefined) => {
    latestDraft.current = next;
    setDraft(next);
  }, [setDraft]);
  const [compositionText, setCompositionText] = useState<string>();
  const composing = useRef(false);
  const interruptedComposition = useRef(false);
  const duplicate = useRef<string | undefined>(undefined);
  const baseline = useRef(model);
  const recentStep = useRef<{ value: number } | undefined>(undefined);
  const [previous, setPrevious] = useState(value);
  const [echo, setEcho] = useState<{ value: NumberModel } | null>(null);
  const guard = useRef<AbortController | null>(null);
  const [guardPending, setPending] = useState(false);
  const pending = guardPending || sessionPending;
  const queued = useRef<Event | null>(null);
  const blocked = disabled || readOnly;
  const current = draft ? draft.number : model;
  const legal = (n: number | undefined) => {
    const clamped = clampNumber(n, bounds.min, bounds.max);
    return clamped === undefined ? undefined : clampNumber(roundNumber(clamped, digits), bounds.min, bounds.max);
  };
  const display = compositionText ?? draft?.display ?? format(model);
  const { canEdit, acceptEditorEvent, editorEvents } = useTextEditorEvents(editorRef, () => display, attrs);
  useLayoutEffect(() => {
    if (!draftRef) return;
    draftRef.current = {
      candidate() {
        const draft = latestDraft.current;
        if (!draft) return readModel();
        if (draft.raw === "") return undefined;
        const n = Number(draft.raw);
        return Number.isFinite(n) && draft.raw.trim() ? legal(n) : readModel();
      },
      discard() {
        recentStep.current = undefined;
        interruptedComposition.current ||= composing.current;
        composing.current = false;
        duplicate.current = undefined;
        setCompositionText(undefined);
        writeDraft(undefined);
        setLocal(undefined);
      },
    };
    return () => { draftRef.current = null; };
  });
  const config = [blocked, disableInput, min, max, step, precision, formatter, parser, beforeCommit,
    modelEvent, emptyValue, disableIncrement, disableDecrement, incrementButton, decrementButton, ...emptyValues];
  const [previousConfig, setPreviousConfig] = useState(config);
  const [revision, setRevision] = useState(0);
  const editorSession = useRef<{ clearable: boolean } | null>(null);
  const committedDisplay = useRef(display);
  useLayoutEffect(() => {
    editorSession.current = { clearable: Boolean(clearable) };
    return () => { editorSession.current = null; };
  }, [revision, clearable, sessionPending]);
  useLayoutEffect(() => { committedDisplay.current = display; }, [display]);
  useLayoutEffect(() => { latestDraft.current = draft; }, [draft, revision]);
  const ownerChanged = !Object.is(previous, value);
  const configChanged = config.length !== previousConfig.length || config.some((setting, index) => !Object.is(setting, previousConfig[index]));
  if (ownerChanged || configChanged) {
    const external = ownerChanged && !(echo && Object.is(value, echo.value));
    if (ownerChanged) {
      setPrevious(value);
      setEcho(null);
      if (value === undefined) setLocal(undefined);
    }
    if (configChanged) setPreviousConfig(config);
    if (external || configChanged) {
      setRevision(revision + 1);
      if (blocked || disableInput) setCompositionText(undefined);
      setPending(false);
      if (external || pending || blocked) setDraft(undefined);
    }
  }
  useLayoutEffect(() => {
    if (blocked || disableInput) {
      interruptedComposition.current ||= composing.current;
      composing.current = false;
    }
    if (!interruptedComposition.current) duplicate.current = undefined;
  }, [previousConfig, blocked, disableInput]);
  useLayoutEffect(() => () => {
    recentStep.current = undefined;
    const controller = guard.current;
    guard.current = null;
    queued.current = null;
    if (!controller) return;
    controller.abort();
    setPending(false);
    writeDraft(undefined);
  }, [revision, writeDraft]);
  function publish(n: NumberModel, event: Event) {
    setEcho({value:n});
    if (value === undefined) setLocal(n);
    onChange?.(n, event);
  }
  function request(n: NumberModel, event: Event, apply: () => void, previousValue = readModel()) {
    if (canEdit?.() === false || blocked || guard.current) return;
    if (!beforeCommit || Object.is(previousValue,n)) { apply(); return; }
    const controller = new AbortController();
    guard.current = controller;
    setPending(true);
    const release = () => { guard.current = null; setPending(false); };
    void invokeBeforeHook(done => beforeCommit({value:n, previousValue}, done, {signal:controller.signal}), {signal:controller.signal, event})
      .then(allowed => {
        if (controller.signal.aborted) return;
        release();
        if (allowed) apply();
        else { queued.current = null; writeDraft(undefined); }
      }, reason => {
        if (controller.signal.aborted) return;
        release(); queued.current = null; writeDraft(undefined); onCommitError?.(reason);
      });
  }
  function submit(n: NumberModel, event: Event, original: NumberModel) {
    writeDraft(undefined);
    if (!Object.is(n,original)) publish(n,event);
    if (Object.is(n,baseline.current)) return false;
    baseline.current = n;
    onCommit?.(n,event);
    return true;
  }
  function edit(input: HTMLInputElement, event: Event) {
    const session = editorSession.current;
    if (!session || ref.current !== input || canEdit?.() === false ||
      sessionPending || blocked || disableInput || guard.current) return;
    const draft = latestDraft.current;
    function continueEdit() {
      const sameDraft = latestDraft.current === draft;
      if (editorSession.current === session && ref.current === input && sameDraft &&
        !input.matches(":disabled") && !guard.current && canEdit?.() !== false) return true;
      if (ref.current === input && sameDraft) input.value = committedDisplay.current;
      return false;
    }
    const text = input.value;
    const parsed = parseNumberInput(text,parser);
    if (!continueEdit()) return;
    const accepted = parsed.intermediate || parsed.number !== undefined;
    const formatted = accepted
      ? (parsed.text ? formatter?.(parsed.text) ?? parsed.text : "")
      : draft?.display ?? format(readModel());
    if (!continueEdit()) return;
    if (text !== formatted) {
      const restore = captureTextSelection(input);
      input.value = formatted;
      restore?.(formatted);
    }
    if (!accepted) return;
    recentStep.current = undefined;
    if (!draft) baseline.current = readModel();
    writeDraft({raw: parsed.text, display: formatted, number:parsed.number});
    onInput?.(parsed.number,formatted,event);
    if (modelEvent === "input" && (!parsed.intermediate || !parsed.text)) {
      request(parsed.number,event,() => {
        publish(parsed.number,event);
        const deferred = queued.current;
        queued.current = null;
        if (deferred) {
          const next = legal(parsed.number);
          request(next,deferred,() => submit(next,deferred,parsed.number),parsed.number);
        }
      });
    }
  }
  function commit(event: Event) {
    if (canEdit?.() === false || sessionPending) return;
    if (guard.current) { queued.current = event; return; }
    const draft = latestDraft.current;
    if (blocked || !draft) return;
    const n = draft.raw === "" ? undefined : Number(draft.raw);
    if (n !== undefined && (!Number.isFinite(n) || !draft.raw.trim())) { writeDraft(undefined); return; }
    const next = legal(n);
    const previousValue = readModel();
    request(next,event,() => { queued.current = null; submit(next,event,previousValue); },previousValue);
  }
  function advance(direction: StepMethod, event: Event) {
    if (canEdit?.() === false || composing.current || blocked || pending || !(step > 0 && Number.isFinite(step))) return false;
    const draft = latestDraft.current;
    const previousValue = !readValue && value === undefined
      ? recentStep.current?.value ?? model
      : readModel();
    const candidate = recentStep.current?.value ?? (draft ? draft.number : previousValue);
    const plus = direction === "plus";
    if (plus ? disableIncrement || !incrementButton || (candidate != null && candidate >= bounds.max)
             : disableDecrement || !decrementButton || (candidate != null && candidate <= bounds.min)) return false;
    const start = emptyValues.includes(candidate) ? undefined : candidate;
    if (!draft) baseline.current = candidate;
    const n = legal(start == null ? (Number.isFinite(bounds.min) ? bounds.min : 0) : stepNumber(start,step,direction));
    if (n === undefined) return false;
    let changed = false;
    request(n,event,() => {
      queued.current = null;
      const result = { value: n };
      recentStep.current = result;
      queueMicrotask(() => {
        if (recentStep.current === result) recentStep.current = undefined;
      });
      changed = submit(n,event,previousValue);
      if (changed) onStep?.(n,direction,event);
    }, previousValue);
    return changed;
  }
  const canClear = Boolean(clearable && display && !blocked && !disableInput && !pending && compositionText === undefined);
  function clear(event: Event) {
    const owner = editorSession.current, control = ref.current;
    if (!owner?.clearable || !control || control.matches(":disabled") ||
      canEdit?.() === false || !canClear || composing.current || guard.current) return;
    const previousValue = readModel();
    const draft = latestDraft.current;
    const next = typeof emptyValue === "function" ? emptyValue() : emptyValue;
    if (editorSession.current !== owner || ref.current !== control || control.matches(":disabled") || canEdit?.() === false ||
      composing.current || guard.current || latestDraft.current !== draft || !Object.is(previousValue, readModel())) return;
    request(next, event, () => {
      recentStep.current = undefined;
      queued.current = null;
      writeDraft(undefined);
      onClear?.(event);
      onInput?.(next, format(next), event);
      publish(next, event);
      if (!Object.is(previousValue, next)) onCommit?.(next, event);
      baseline.current = next;
    }, previousValue);
  }
  function restoreEditText(input: HTMLInputElement) {
    input.value = latestDraft.current?.display ?? format(readModel());
  }
  function interruptComposition(input: HTMLInputElement) {
    interruptedComposition.current = true;
    composing.current = false;
    duplicate.current = input.value;
    setCompositionText(undefined);
    restoreEditText(input);
  }
  const input = <input {...attrs} {...editorEvents} ref={ref} type="text" autoComplete="off" role="spinbutton" inputMode={attrs.inputMode ?? "decimal"}
    disabled={disabled} readOnly={readOnly || disableInput || pending} aria-busy={pending || attrs["aria-busy"]}
    aria-valuemin={Number.isFinite(bounds.min) ? bounds.min : undefined}
    aria-valuemax={Number.isFinite(bounds.max) ? bounds.max : undefined} aria-valuenow={current ?? undefined}
    aria-valuetext={display || undefined} value={display}
    onCompositionStart={event => {
      if (!acceptEditorEvent(event)) return;
      if (!blocked && !disableInput && !guard.current && !event.currentTarget.matches(":disabled")) {
        composing.current = true;
        interruptedComposition.current = false;
        duplicate.current = undefined;
        setCompositionText(event.currentTarget.value);
      }
      onCompositionStart?.(event);
    }}
    onCompositionEnd={event => {
      if (!acceptEditorEvent(event)) return;
      if (interruptedComposition.current || blocked || disableInput || event.currentTarget.matches(":disabled")) {
        interruptComposition(event.currentTarget);
      } else if (composing.current) {
        composing.current = false;
        setCompositionText(undefined);
        duplicate.current = event.currentTarget.value;
        edit(event.currentTarget,event.nativeEvent);
      }
      if (acceptEditorEvent(event)) onCompositionEnd?.(event);
    }}
    onChange={event => {
      if (!acceptEditorEvent(event)) return;
      const input = event.currentTarget;
      const text = input.value;
      const native = event.nativeEvent as InputEvent;
      const compositionInput = native.isComposing || native.inputType === "insertCompositionText" || native.inputType === "insertFromComposition";
      if (blocked || disableInput || input.matches(":disabled")) {
        if (composing.current || compositionInput) interruptComposition(input);
        else restoreEditText(input);
        return;
      }
      if (interruptedComposition.current) {
        if (compositionInput || (!native.inputType && duplicate.current === text)) {
          restoreEditText(input);
          return;
        }
        interruptedComposition.current = false;
        duplicate.current = undefined;
      }
      if (composing.current) { setCompositionText(text); return; }
      if (native.isComposing) return;
      if (duplicate.current === text && (compositionInput || !native.inputType)) return;
      duplicate.current = undefined;
      edit(input,event.nativeEvent);
    }}
    onBlur={e => { if (!composing.current && !e.currentTarget.matches(":disabled")) commit(e.nativeEvent); onBlur?.(e); }}
    onKeyDown={e => {
      if (!acceptEditorEvent(e)) return;
      onKeyDown?.(e);
      if (!acceptEditorEvent(e) || e.defaultPrevented || composing.current || e.nativeEvent.isComposing ||
        e.keyCode === 229 || blocked || e.currentTarget.matches(":disabled")) return;
      if (e.key === "Enter") {
        if (confirmDraft) {
          if (sessionPending) return;
          e.preventDefault();
          confirmDraft(e);
        } else {
          commit(e.nativeEvent);
        }
      }
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        stopRepeat();
        e.preventDefault(); advance(e.key === "ArrowUp" ? "plus" : "minus",e.nativeEvent);
      }
    }}/>;
  return { input, display, advance, clear, canClear, canEdit, pending, composing: compositionText !== undefined, atMin: current != null && current <= bounds.min, atMax: current != null && current >= bounds.max };
}
