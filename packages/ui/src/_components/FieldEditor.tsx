"use client";
import { componentSizes, type ComponentSize } from "../utils/constants";
import { IconTrashCan } from "@maple-design/icons-react/icon-trash-can";
import { IconRight } from "@maple-design/icons-react/icon-right";
import { fieldDefaults } from "../locale/defaults/field";
import { useI18n } from "../locale/runtime";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  useCallback, useContext, useId, useImperativeHandle, useRef, useState,
  type ReactNode, type Ref, type SyntheticEvent,
} from "react";
import { canRestoreFocus, isTabStop } from "../utils/focusable";
import { Button } from "../button/Button";
import { inertAttribute } from "../_utils/inert";
import { invokeBeforeHook } from "../utils/before-hook";
import { EditorDescriptionContext, FormFieldContext, replaceFormDescription } from "../form/context";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { createPortal } from "react-dom";
import { FieldEditorOutlets } from "./field-editor-outlets";
import { sameEditorValue } from "./clone-editor-value";
import { hasNestedEscapeLayer } from "../trigger/popup-scope";
function belongsToPanel(event: SyntheticEvent<HTMLDivElement>) {
  return (event.target as Element).closest?.('[role="dialog"], [role="alertdialog"], dialog') === event.currentTarget;
}

export type EditorEvent = SyntheticEvent<HTMLInputElement> | SyntheticEvent<HTMLButtonElement>;
export type CommitGuard<V> = (payload: { value: V; previousValue: V }, done: (allowed?: boolean) => void,
  context: { signal: AbortSignal; event?: Event }) => void | boolean | Promise<void | boolean>;
export interface EditorOptions<V> {
  editMode?: "direct" | "popup";
  openTriggerTarget?: "field" | "icon";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  popupContainer?: string | HTMLElement | false;
  beforeCommit?: CommitGuard<V>;
  placeholder?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}
export interface FieldEditorHandle {
  requestOpen(): boolean;
  focusReference?(): void;
  focus(reference?: HTMLElement): void;
  blur(): void;
}
interface FieldEditorProps<V> {
  intent?: "input" | "select";
  panelTitle?: string;
  referenceRef?: (element: HTMLElement | null) => void;
  renderReference?: (state: {
    open: boolean;
    pending: boolean;
    disabledByFieldset: boolean;
    panelId: string;
    mountRef: (node: HTMLElement | null) => void;
    activate: (opener: HTMLElement) => void;
    clearReference?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  }) => ReactNode;
  referenceEvents?: Pick<React.DOMAttributes<HTMLElement>, "onFocus" | "onBlur" | "onKeyDown" | "onClick" | "onClickCapture">;
  editorRef?: Ref<FieldEditorHandle>;
  focusTarget?: (panel: HTMLDivElement) => HTMLElement | undefined;
  onClosed?: () => void;
  options: EditorOptions<V> & { size?: ComponentSize };
  value: V;
  text: ReactNode;
  id: string;
  blocked: boolean;
  locked?: boolean;
  equal?: (left: V, right: V) => boolean;
  valid?: (draft: V) => boolean;
  copyValue?: (value: V) => V;
  normalize?: (draft: V) => V;
  initializeDraft?: (value: V) => V;
  clearDisabled?: boolean;
  allowInvalidImmediateClear?: boolean;
  focusFieldAfterClear?: boolean;
  showReferenceClear?: boolean;
  referenceFeedback?: ReactNode;
  referenceLoading?: boolean;
  clear?: (draft: V, event: React.MouseEvent<HTMLButtonElement>) => V;
  onStageClear?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  publish: (value: V, event: EditorEvent) => void;
  publishSelection?: (value: V, event?: Event) => void;
  confirmOnlyWhenChanged?: boolean;
  confirmOncePerSelection?: boolean;
  publishCandidate?: (value:V,event:Event) => void;
  publishShortcut?: (value: V, event: KeyboardEvent) => void;
  showAuxiliaryActions?: boolean;
  showAuxiliaryFeedback?: boolean;
  resetControlOnClose?: boolean;
  guardControlEvents?: boolean;
  renderField: (draft: V, update: (value: V, event?: Event) => void, pending: boolean, confirm: (event: EditorEvent) => void, error:string, select:(value:V,event:Event)=>void, auxiliaryActions:HTMLDivElement | null, readDraft: () => V, canInteract: (allowComposition?: boolean) => boolean) => ReactNode;
}

function EditorControl<V>({ renderField, draft, update, pending, confirm, error, select, auxiliaryActions, readDraft, canInteract }: {
  renderField: FieldEditorProps<V>["renderField"];
  draft: V;
  update: (next: V, event?: Event) => void;
  pending: boolean;
  confirm: (event: EditorEvent) => void;
  error:string;
  select: (value:V,event:Event)=>void;
  auxiliaryActions: HTMLDivElement | null;
  readDraft: () => V;
  canInteract: (allowComposition?: boolean) => boolean;
}) {
  const parent = useContext(FormFieldContext);
  return (
    <FormFieldContext.Provider
      value={{
        ...parent,
        register: undefined,
        registerEmptyValues: undefined,
        notify: undefined,
        status: undefined,
        feedbackStatus: undefined,
      }}
    >
      {renderField(draft, update, pending, confirm, error, select, auxiliaryActions, readDraft, canInteract)}
    </FormFieldContext.Provider>
  );
}

type EditorValue = string | number | boolean | null | undefined | object;
export function FieldEditor<V extends EditorValue>({ intent = "select", panelTitle, renderReference, referenceRef, referenceEvents, editorRef, focusTarget, onClosed, options, value: suppliedValue, text, blocked: blockedByProps, locked = false,
  id, publish, publishSelection, publishCandidate, confirmOnlyWhenChanged, confirmOncePerSelection, publishShortcut, renderField, normalize, initializeDraft, copyValue, clear, onStageClear, clearDisabled, allowInvalidImmediateClear, focusFieldAfterClear, showReferenceClear, referenceFeedback, referenceLoading, equal = sameEditorValue, valid, showAuxiliaryActions, showAuxiliaryFeedback, resetControlOnClose, guardControlEvents }: FieldEditorProps<V>) {
  const [value,setValue] = useState(suppliedValue);
  if (!equal(value,suppliedValue)) setValue(suppliedValue);
  const { t } = useI18n(fieldDefaults);
  const [localOpen, setLocalOpen] = useState(options.defaultOpen ?? false);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const bindTrigger = useCallback((element: HTMLElement | null) => {
    setTrigger(element);
    referenceRef?.(element);
  }, [referenceRef]);
  const disabledByFieldset = useFieldsetDisabled(trigger);
  const blocked = blockedByProps || disabledByFieldset;
  const open = !blocked && (options.open ?? localOpen);
  const [opener, setOpener] = useState<HTMLElement>();
  const [headerOutlet, setHeaderOutlet] = useState<HTMLDivElement | null>(null);
  const [auxiliaryActions, setAuxiliaryActions] = useState<HTMLDivElement | null>(null);
  const [auxiliaryFeedback, setAuxiliaryFeedback] = useState<HTMLDivElement | null>(null);
  const themeScope = useThemeScope();
  const panel = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const { field, size: formSize, registerOpenEditor, validateDraft, clearDraftError, validationMessage, descriptionId, descriptionText } = useContext(FormFieldContext);
  const panelId = useId();
  const [draft, setDraft] = useState(() => open && initializeDraft ? initializeDraft(value) : value);
  const latestDraft = useRef(draft);
  const readDraft = useCallback(() => latestDraft.current, []);
  const writeDraft = useCallback((next: V) => {
    latestDraft.current = next;
    setDraft(next);
  }, []);
  const [openingClear,setOpeningClear] = useState<{previous:V; next:V} | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const active = useRef<AbortController | null>(null);
  const latestValid = useRef(valid);
  useLayoutEffect(() => { latestValid.current = valid; }, [valid]);
  const settled = useRef(false);
  const published = useRef<{ value: V } | undefined>(undefined);
  const selectionConfirmed = useRef(false);
  const previousValue = useRef(value);
  const previousField = useRef(field);
  const wasOpen = useRef(false);
  const onOpenChange = useRef(options.onOpenChange);
  const preferredFocus = useRef(focusTarget);
  useLayoutEffect(() => { preferredFocus.current = focusTarget; }, [focusTarget]);
  useLayoutEffect(() => { onOpenChange.current = options.onOpenChange; }, [options.onOpenChange]);
  const composed = useRef(false);
  const [fieldRevision, setFieldRevision] = useState(0);
  const restoreControlIndex = useRef(-1);
  const restorableSelector = resetControlOnClose
    ? 'input, textarea, [contenteditable=true], [role="listbox"], [role="slider"], [role="switch"]'
    : "input, textarea, [contenteditable=true]";

  const resetControl = useCallback(() => {
    const element = panel.current;
    if (element) {
      const controls = Array.from(element.querySelectorAll<HTMLElement>(restorableSelector));
      const root = element.getRootNode() as Document | ShadowRoot;
      restoreControlIndex.current = controls.findIndex(control => control === root.activeElement);
    }
    setFieldRevision(revision => revision + 1);
  }, [restorableSelector]);
  useLayoutEffect(() => {
    const index = restoreControlIndex.current;
    restoreControlIndex.current = -1;
    if (index >= 0) panel.current?.querySelectorAll<HTMLElement>(restorableSelector)[index]?.focus();
  }, [fieldRevision, restorableSelector]);
  const doc = trigger?.ownerDocument;
  const target = options.popupContainer;
  let container = doc?.body;
  if (target && typeof target !== "string") container = target;
  else if (doc && typeof target === "string") {
    try { container = doc.querySelector<HTMLElement>(target) ?? doc.body; }
    catch { container = doc.body; }
  }
  const mounted = trigger !== null;
  const [session, setSession] = useState({ open, value, blocked, field });
  const clearOwner = useRef<object | null>(null);
  const clearEnabled = Boolean(clear) && !clearDisabled;
  useLayoutEffect(() => {
    clearOwner.current = trigger && !blocked && !locked && clearEnabled ? {} : null;
    return () => { clearOwner.current = null; };
  }, [session, trigger, blocked, locked, clearEnabled]);
  useLayoutEffect(() => { latestDraft.current = draft; }, [draft, session]);
  if (session.open !== open || session.value !== value || session.blocked !== blocked || session.field !== field) {
    setSession({ open, value, blocked, field });
    const initial = open && openingClear && equal(openingClear.previous,value)
      ? openingClear.next : open && initializeDraft ? initializeDraft(value) : value;
    setDraft(initial);
    setError("");
    setPending(false);
  }
  if (openingClear) setOpeningClear(null);
  const request = useCallback((next: boolean, reference?: HTMLElement) => {
    if (next && fieldsetDisablesControl(trigger)) return;
    if (next) setOpener(reference);
    else if (resetControlOnClose) resetControl();
    setLocalOpen(next);
    onOpenChange.current?.(next);
    if (!next) queueMicrotask(() => { settled.current = false; });
  }, [resetControl, resetControlOnClose, trigger]);
  function focusPanel() {
    const root = panel.current;
    if (!root) return;
    const content = body.current ?? root;
    const inputSelector = 'input, textarea, [role="switch"], [role="slider"][tabindex="0"]';
    const controlSelector = 'button, select, a[href], [tabindex], [contenteditable]';
    const control =
      preferredFocus.current?.(root) ??
      Array.from(content.querySelectorAll<HTMLElement>(inputSelector)).find(isTabStop) ??
      Array.from(content.querySelectorAll<HTMLElement>(controlSelector)).find(isTabStop) ??
      Array.from(root.querySelectorAll<HTMLElement>(inputSelector)).find(isTabStop) ??
      Array.from(root.querySelectorAll<HTMLElement>(controlSelector)).find(isTabStop);
    (control ?? root).focus({ preventScroll: true });
  }
  const [focusRequest, setFocusRequest] = useState(0);
  const handledFocus = useRef(0);
  useLayoutEffect(() => {
    if (focusRequest === handledFocus.current || !mounted) return;
    handledFocus.current = focusRequest;
    if (open && !locked && !pending) focusPanel();
  }, [open, mounted, locked, pending, focusRequest]);
  useImperativeHandle(editorRef, () => ({
    focusReference() {
      trigger?.focus({ preventScroll: true });
    },
    focus(reference) {
      if (blocked || locked || pending || fieldsetDisablesControl(trigger)) return;
      if (open && !focusTarget) focusPanel();
      else {
        setFocusRequest(previous => previous + 1);
        if (!open) request(true, reference);
      }
    },
    blur() {
      const root = (panel.current ?? trigger)?.getRootNode() as Document | ShadowRoot | undefined;
      const active = root?.activeElement;
      if (active && (active === trigger || panel.current?.contains(active))) (active as HTMLElement).blur();
    },
    requestOpen() {
      if (blocked || locked || pending || fieldsetDisablesControl(trigger)) return false;
      if (!open) request(true);
      return true;
    },
  }));
  useLayoutEffect(() => {
    if (!open || !registerOpenEditor) return;
    return registerOpenEditor({
      field,
      focus: focusPanel,
      reset() {
        active.current?.abort();
        active.current = null;
        settled.current = false;
        selectionConfirmed.current = false;
        composed.current = false;
        writeDraft(value);
        setPending(false);
        setError("");
        request(false);
      },
    });
  }, [field, open, registerOpenEditor, request, value, writeDraft]);
  useLayoutEffect(() => {
    settled.current = false;
    const valueChanged = confirmOncePerSelection
      ? !equal(previousValue.current, value)
      : previousValue.current !== value;
    const fieldChanged = previousField.current !== field;
    const replaced = open && (fieldChanged || (valueChanged && (published.current === undefined || !equal(published.current.value, value))));
    if (!open || replaced || blocked) selectionConfirmed.current = false;
    if (replaced && composed.current && panel.current && !resetControlOnClose) {
      // If the owner keeps the dialog open, late native IME events belong to its old field.
      resetControl();
    }
    composed.current = false;
    if (wasOpen.current && (blocked || replaced)) request(false);
    published.current = undefined;
    const closed = wasOpen.current && !open;
    if (closed && !blocked) {
      (opener && canRestoreFocus(opener) ? opener : trigger)?.focus({ preventScroll: true });
    }
    if ((closed || blocked) && opener) setOpener(undefined);
    if (closed) onClosed?.();
    wasOpen.current = open;
    previousValue.current = value;
    previousField.current = field;
    return () => {
      active.current?.abort();
      active.current = null;
    };
  }, [open, value, blocked, trigger, field, equal, confirmOncePerSelection, opener, onClosed, request, resetControl, resetControlOnClose]);
  useLayoutEffect(() => {
    if (open && mounted) focusPanel();
  }, [open, mounted, container]);
  function canInteract(allowComposition = false) {
    return open && !locked && !fieldsetDisablesControl(trigger) && !active.current && !settled.current && (allowComposition || !composed.current);
  }
  function resolveClear(resolve: NonNullable<FieldEditorProps<V>["clear"]>, current: V, event: React.MouseEvent<HTMLButtonElement>) {
    const owner = clearOwner.current;
    if (!owner || active.current || settled.current || fieldsetDisablesControl(trigger)) return;
    const previousDraft = latestDraft.current;
    const next = resolve(current, event);
    // The callback may synchronously replace the field, lock it, or write a new draft.
    const stillOwnsClear = () => clearOwner.current === owner && !active.current && !settled.current &&
      !fieldsetDisablesControl(trigger) && Object.is(latestDraft.current, previousDraft);
    if (!stillOwnsClear()) return;
    onStageClear?.(event);
    if (!stillOwnsClear()) return;
    return { next };
  }
  function confirm(event: EditorEvent) {
    return commit(next => publish(next, event), latestDraft.current, event.nativeEvent);
  }
  async function commit(notify: (next: V, event?: Event) => void, candidate: V, event?: Event, allowInvalid?: boolean) {
    if (!canInteract() ||
      (confirmOncePerSelection && selectionConfirmed.current)) return;
    const normalized = normalize ? normalize(candidate) : candidate;
    if (valid && !valid(normalized)) return;
    const changed = !equal(normalized,value);
    const next = copyValue ? copyValue(normalized) : normalized;
    let validatedWith = valid;
    function stillValid() {
      if (fieldsetDisablesControl(trigger)) {
        controller.abort();
        return false;
      }
      const current = latestValid.current;
      if (current === validatedWith) return true;
      validatedWith = current;
      return current?.(next) !== false;
    }
    const controller = new AbortController();
    active.current = controller;
    setError("");
    try {
      const guard = options.beforeCommit;
      if (validateDraft) {
        setPending(true);
        const valid = await validateDraft(next, controller.signal, allowInvalid);
        if (!valid || controller.signal.aborted || !stillValid()) return;
      }
      if (guard && changed) {
        setPending(true);
        const context = { signal: controller.signal, event };
        const allowed = await invokeBeforeHook(done => guard({ value: next, previousValue: copyValue ? copyValue(value) : value }, done, context), context);
        if (!allowed || controller.signal.aborted) return;
      }
      if (!stillValid()) return;
      settled.current = true;
      selectionConfirmed.current = true;
      if (changed) {
        published.current = {value:next};
        notify(next, event);
      }
      request(false);
    } catch (reason) {
      if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      if (!controller.signal.aborted) {
        active.current = null;
        setPending(false);
      }
    }
  }
  function cancel() {
    if (!locked && !active.current && !settled.current) {
      settled.current = true;
      if (composed.current && !resetControlOnClose) resetControl();
      composed.current = false;
      clearDraftError?.();
      request(false);
    }
  }
  const label = options["aria-label"] ?? options.placeholder;
  const labelledBy = options["aria-labelledby"];
  const description = options["aria-describedby"];
  const localDescription = descriptionId && descriptionText && target !== false && trigger && container &&
    trigger.getRootNode() !== container.getRootNode()
    ? { sourceId: descriptionId, localId: panelId + "-form-description" }
    : undefined;
  const panelDescription = localDescription ? replaceFormDescription(description, localDescription) : description;
  const editorError = error || validationMessage;
  const resolvedTitle = panelTitle ?? t(intent === "input" ? "fieldPresentation.input" : "pickerTitle");
  const showConfirm = !publishSelection && (!confirmOnlyWhenChanged || !equal(draft,value));
  const hasFooter = Boolean(clear) || Boolean(showAuxiliaryActions) || showConfirm;
  const actions = <>
    {clear && <Button component="button" htmlType="button" variant="text" className="mp-field-presentation__clear"
      aria-label={t("common.clear")} title={t("common.clear")}
      icon={<IconTrashCan aria-hidden="true" />}
      disabled={locked || pending || clearDisabled} onClick={event => {
      if (!canInteract()) return;
      const cleared = resolveClear(clear, latestDraft.current, event);
      if (!cleared) return;
      const { next } = cleared;
      selectionConfirmed.current = false;
      writeDraft(next);
      setError("");
      if (publishSelection) void commit(publishSelection, next, event.nativeEvent, allowInvalidImmediateClear);
      else if (focusFieldAfterClear) focusPanel();
    }} />}
    {showAuxiliaryActions && <div className="mp-field-presentation__auxiliary" ref={setAuxiliaryActions} {...(pending ? inertAttribute : {})}/>}
    {showConfirm && (
      <Button component="button" htmlType="button" status="primary" variant="default" loading={pending}
        disabled={locked || (valid && !valid(draft))} onMouseDown={event => event.preventDefault()} onClick={confirm}>
        {t("pickerConfirmButtonText")}
      </Button>
    )}
  </>;
  function guardEditorControlEvent(event: React.SyntheticEvent) {
    if (canInteract(true) || ("key" in event && event.key === "Tab")) return;
    event.preventDefault();
    event.stopPropagation();
  }
  const controlEvents = guardControlEvents ? {
    onClickCapture: guardEditorControlEvent,
    onPointerDownCapture: guardEditorControlEvent,
    onKeyDownCapture: guardEditorControlEvent,
    onKeyUpCapture: guardEditorControlEvent,
    onMouseMoveCapture: guardEditorControlEvent,
  } : undefined;
  const editor = open && mounted ? (
    <div {...themeScope} className="mp-popup mp--box" style={{ zIndex: 1000 }}>
      <div className="mp-popup__overlay" onMouseDown={event => {
        if (event.target === event.currentTarget) cancel();
      }} />
      <div className="mp-popup__content mp-popup--bottom" onMouseDown={event => {
        if (event.target === event.currentTarget) cancel();
      }}>
        <div ref={panel} id={panelId} role="dialog" tabIndex={-1} aria-modal="true" aria-label={label || t("fieldPresentation.edit")}
          aria-labelledby={labelledBy} aria-describedby={panelDescription} aria-busy={locked || pending || undefined}
          className="mp-field-presentation__panel"
        onKeyDownCapture={event => {
          if (!belongsToPanel(event)) return;
          if (publishShortcut && !event.defaultPrevented && event.key === "Enter" && (event.ctrlKey || event.metaKey) && event.keyCode !== 229 && !event.nativeEvent.isComposing && !composed.current) {
            event.preventDefault();
            void commit(next => publishShortcut(next, event.nativeEvent), latestDraft.current, event.nativeEvent);
          }
        }}
        onCompositionStartCapture={event => { if (belongsToPanel(event) && canInteract(true)) composed.current = true; }}
        onCompositionEndCapture={event => { if (belongsToPanel(event)) composed.current = false; }}
        onKeyDown={event => {
          if (!belongsToPanel(event)) return;
          if (!event.defaultPrevented && event.key === "Tab") {
            const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
              'button, input, textarea, select, a[href], [tabindex], [contenteditable]',
            )).filter(isTabStop);
            const first = controls[0], last = controls[controls.length - 1];
            const root = event.currentTarget.getRootNode() as Document | ShadowRoot;
            const focused = root.activeElement;
            if (event.shiftKey && focused === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && focused === last) {
              event.preventDefault();
              first?.focus();
            }
          }
          if (event.key === "Escape") {
            if (hasNestedEscapeLayer(event.currentTarget, event.nativeEvent)) return;
            event.stopPropagation();
            if (event.defaultPrevented || event.keyCode === 229 || event.nativeEvent.isComposing || composed.current || pending) return;
            event.preventDefault();
            cancel();
          }
        }}>
        <header className="mp-field-presentation__toolbar">
          <span role="heading" aria-level={2}>{resolvedTitle}</span>
          {showAuxiliaryFeedback && <div className="mp-field-presentation__toolbar-center" ref={setHeaderOutlet} {...(pending ? inertAttribute : {})} />}
          <button type="button" className="mp-field-presentation__close" aria-label={t("fieldPresentation.close")}
            disabled={locked || pending} onClick={cancel}>×</button>
        </header>
        {localDescription && <span id={localDescription.localId} hidden>{descriptionText}</span>}
        <FieldEditorOutlets.Provider value={showAuxiliaryFeedback ? {header: headerOutlet, actions:auxiliaryActions, feedback:editorError ? null : auxiliaryFeedback} : undefined}>
        <EditorDescriptionContext.Provider value={localDescription}>
          <div ref={body} className="mp-field-presentation__body" {...(pending ? inertAttribute : {})} {...controlEvents}>
            <EditorControl key={fieldRevision} renderField={renderField} draft={draft} readDraft={readDraft} canInteract={canInteract} pending={pending} confirm={confirm} error={editorError ?? ""} auxiliaryActions={auxiliaryActions} select={(candidate,event)=>{
              if (publishCandidate) void commit(next => publishCandidate(next, event), candidate, event);
            }} update={(next, event) => {
              if (!active.current && !settled.current && !fieldsetDisablesControl(trigger)) {
                selectionConfirmed.current = false;
                writeDraft(next); setError("");
                if (publishSelection) void commit(publishSelection, next, event);
              }
            }}/>
          </div>
        </EditorDescriptionContext.Provider>
        </FieldEditorOutlets.Provider>
        {editorError && <div role="alert" className="mp-field-presentation__error">{editorError}</div>}
        {showAuxiliaryFeedback && <div className="mp-field-presentation__error" ref={setAuxiliaryFeedback}/>}
        {hasFooter && <footer className="mp-field-presentation__footer">
          {actions}
        </footer>}
        </div>
      </div>
    </div>
  ) : null;
  const iconOnly = options.openTriggerTarget === "icon";
  const referenceBusy = referenceFeedback != null && (referenceLoading || pending) || undefined;
  const feedback = referenceBusy ? referenceFeedback : null;
  const referenceSize = componentSizes.find(size => size === options.size) ?? formSize ?? "md";
  const clearReference = showReferenceClear && clear && !open && !blocked && !locked && !pending && !clearDisabled
    ? (event: React.MouseEvent<HTMLButtonElement>) => {
        const cleared = resolveClear(clear, value, event);
        if (!cleared) return;
        setOpeningClear({ previous: value, next: cleared.next });
        request(true);
      }
    : undefined;
  const referenceDisabled = blocked || pending;
  const referenceClass = "mp-field-presentation__reference mp-field-presentation__reference--size-" + referenceSize;
  const iconButton = <button type="button" ref={bindTrigger} id={open ? undefined : id} disabled={referenceDisabled}
      className="mp-field-presentation__open-trigger" aria-label={label || t("pickerTitle")}
      aria-labelledby={labelledBy} aria-describedby={description} aria-haspopup="dialog"
      aria-expanded={open} aria-controls={open ? panelId : undefined}
      onFocus={referenceEvents?.onFocus} onBlur={referenceEvents?.onBlur}
      onClickCapture={referenceEvents?.onClickCapture}
      onClick={event => { referenceEvents?.onClick?.(event); if (!referenceDisabled && !open) request(true); }}
      onKeyDown={event => {
        referenceEvents?.onKeyDown?.(event);
        if (!referenceDisabled && !event.defaultPrevented && (event.key === "Enter" || event.key === "F2")) {
          event.preventDefault();
          if (!open) request(true);
        }
      }}><IconRight /></button>;
  const reference = <div ref={bindTrigger} id={open ? undefined : id} role="button"
      tabIndex={referenceDisabled ? undefined : 0} aria-disabled={referenceDisabled ? true : undefined}
      data-field-reference="popup" className={referenceClass} aria-label={label}
      aria-labelledby={labelledBy} aria-describedby={description} aria-haspopup="dialog"
      aria-busy={referenceBusy} aria-expanded={open} aria-controls={open ? panelId : undefined}
      onFocus={referenceEvents?.onFocus} onBlur={referenceEvents?.onBlur}
      onClickCapture={referenceEvents?.onClickCapture}
      onClick={event => { referenceEvents?.onClick?.(event); if (!referenceDisabled && !open) request(true); }}
      onKeyDown={event => {
        referenceEvents?.onKeyDown?.(event);
        if (!referenceDisabled && !event.defaultPrevented && (event.key === "Enter" || event.key === " " || event.key === "F2")) {
          event.preventDefault();
          if (!open) request(true);
        }
      }}>{feedback}<span className={!text ? "mp-field-presentation__reference-placeholder" : undefined}>{text || options.placeholder || "—"}</span><IconRight /></div>;
  return <>
    {renderReference ? renderReference({open, pending, disabledByFieldset, panelId, mountRef: bindTrigger, clearReference, activate(node) {
      if (open || blocked || locked || pending || fieldsetDisablesControl(trigger)) return;
      setOpener(node);
      setLocalOpen(true);
      options.onOpenChange?.(true);
    }}) : iconOnly ? <div className={referenceClass + " mp-field-presentation__reference--icon"} aria-busy={referenceBusy}>{feedback}<span className={!text ? "mp-field-presentation__reference-placeholder" : undefined}>{text || options.placeholder || "—"}</span>{iconButton}</div> : reference}
    
    {!renderReference && clearReference && <button
      type="button" className="mp-field-presentation__edit" aria-label={t("common.clear")} onClick={clearReference}>{t("common.clear")}</button>}
    {editor && (target === false || !container ? editor : createPortal(editor, container))}
  </>;
}
