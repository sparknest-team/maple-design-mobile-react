import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState } from "react";
import { cloneEditorValue } from "../_components/clone-editor-value";
import {
  isDateDisabled,
  isDateSelectionValid,
  type DateRules,
} from "./date-rules";
import { sameDateSelection, type DateValue } from "./date-value";

export type DateSelection =
  DateValue | null | undefined | (DateValue | null | undefined)[];
export function preservesLockedDateEndpoints(
  next: DateSelection,
  previous: DateSelection,
  locks: readonly boolean[] | undefined,
  rules: DateRules,
) {
  return !locks?.some((locked, index) => locked &&
    (!Array.isArray(next) || !Array.isArray(previous) ||
      !sameDateSelection(next[index], previous[index], rules)));
}
export type DateEmptyValue = DateSelection | (() => DateSelection);
export function resolveDateEmptyValue(configured: DateEmptyValue, list: boolean): DateSelection {
  const value = typeof configured === "function" ? configured() : configured === undefined && list ? [] : configured;
  return Array.isArray(value) ? value.slice() : value;
}

interface SelectionOptions {
  value: DateSelection;
  rules: DateRules;
  range?: boolean;
  multiple?: boolean;
  blocked?: boolean;
  canInteract?: () => boolean;
  disabledParts?: readonly boolean[];
  allowReversedDraft?: boolean;
  canCommitImmediately: () => boolean;
  emptyValue?: () => DateSelection;
  validate?: (value: DateSelection) => boolean;
  onSelect: (value: DateSelection) => void;
  onCommit: (value: DateSelection) => void;
  onConfirm?: (value: DateSelection) => void;
  onReset?: () => void;
}
export function sameDateInput(a: DateSelection, b: DateSelection): boolean {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return false;
    for (let index = 0; index < a.length; index++) {
      if (!sameDateInput(a[index], b[index])) return false;
    }
    return true;
  }
  if (a instanceof Date)
    return b instanceof Date && Object.is(a.getTime(), b.getTime());
  return Object.is(a, b);
}
// A draft can be edited several times before the parent accepts or replaces the model.
export function useDateSelection(options: SelectionOptions) {
  const [draft, setDraft] = useState(() => cloneEditorValue(options.value));
  const pending = useRef(draft),
    settled = useRef(false),
    previous = useRef(cloneEditorValue(options.value));
  const latest = useRef(options);
  const draftRevision = useRef(0);
  const active = useRef<object | null>(null);
  useLayoutEffect(() => {
    active.current = {};
    return () => { active.current = null; };
  }, []);
  useLayoutEffect(() => {
    latest.current = options;
    if (sameDateInput(previous.current, options.value)) return;
    previous.current = cloneEditorValue(options.value);
    if (
      !settled.current ||
      !sameDateSelection(options.value, pending.current, options.rules)
    )
      reset();
  });
  function stage(value: DateSelection, done: boolean) {
    const next = cloneEditorValue(value);
    ++draftRevision.current;
    pending.current = next;
    settled.current = done;
    setDraft(next);
  }
  function reset() {
    stage(latest.current.value, false);
    latest.current.onReset?.();
  }
  function unlocked(value: DateSelection, o: SelectionOptions) {
    return !o.range || preservesLockedDateEndpoints(value, o.value, o.disabledParts, o.rules);
  }
  function valid(value: DateSelection, o: SelectionOptions) {
    return (
      unlocked(value, o) &&
      (o.validate
        ? o.validate(value)
        : isDateSelectionValid(value, o.rules, o.range, o.multiple))
    );
  }
  function editable(value: DateSelection, o: SelectionOptions) {
    if (valid(value, o)) return true;
    if (
      !o.range ||
      !Array.isArray(value) ||
      !value.length ||
      value.length > 2 ||
      !unlocked(value, o)
    )
      return false;
    const present = value.filter((part) => part != null && part !== "");
    return (
      present.length > 0 &&
      (present.length === 2
        ? !!o.allowReversedDraft
        : !o.disabledParts?.some(Boolean)) &&
      value.every(
        (part, i) =>
          part == null ||
          part === "" ||
          !isDateDisabled(part, o.rules, i === 0 ? "start" : "end"),
      )
    );
  }
  function commit(value = pending.current) {
    const session = active.current;
    const o = latest.current;
    if (!session || settled.current || o.blocked || !valid(value, o) || active.current !== session) return false;
    stage(value, true);
    if (!sameDateSelection(value, o.value, o.rules))
      o.onCommit(cloneEditorValue(value));
    o.onConfirm?.(cloneEditorValue(value));
    return true;
  }
  function initialize(value: DateSelection) {
    const session = active.current;
    const o = latest.current;
    if (!session || o.blocked || !editable(value, o) || active.current !== session) return false;
    stage(value, false);
    return true;
  }
  function select(value: DateSelection, allowImmediate = false) {
    if (latest.current.canInteract?.() === false) return false;
    if (!initialize(value)) return false;
    const session = active.current;
    const revision = draftRevision.current;
    const immediate = allowImmediate && latest.current.canCommitImmediately();
    latest.current.onSelect(cloneEditorValue(value));
    if (active.current !== session || latest.current.canInteract?.() === false) return false;
    if (revision !== draftRevision.current || !immediate || !latest.current.canCommitImmediately()) return true;
    return !valid(value, latest.current) || commit(value);
  }
  function clear() {
    const session = active.current;
    const o = latest.current;
    if (!session || o.blocked || o.disabledParts?.some(Boolean)) return false;
    const value = o.emptyValue
      ? o.emptyValue()
      : o.range || o.multiple
        ? []
        : undefined;
    if (active.current !== session) return false;
    stage(value, true);
    if (!sameDateSelection(value, o.value, o.rules))
      o.onCommit(cloneEditorValue(value));
    o.onConfirm?.(cloneEditorValue(value));
    return true;
  }
  return {
    draft,
    currentDraft: () => cloneEditorValue(pending.current),
    valid: (value: DateSelection) => valid(value, options),
    editable: (value: DateSelection) => editable(value, options),
    canConfirm: !options.blocked && valid(draft, options),
    initialize,
    select,
    commit,
    clear,
    reset,
  };
}
