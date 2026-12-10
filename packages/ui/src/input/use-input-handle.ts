"use client";
import { useCallback, useImperativeHandle, useRef, type Ref } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import type { FieldEditorHandle } from "../_components/FieldEditor";

interface TextFieldActions {
  focus(options?: FocusOptions): void;
  blur(): void;
  select(): void;
}

export interface InputHandle extends TextFieldActions {
  readonly inputRef: HTMLInputElement | null;
}

export interface TextareaHandle extends TextFieldActions {
  readonly textareaRef: HTMLTextAreaElement | null;
}

type TextControl = HTMLInputElement | HTMLTextAreaElement;

function assignInputRef<T extends TextControl>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") return ref(node);
  if (ref) ref.current = node;
}

function useFieldHandle<T extends TextControl, H extends TextFieldActions>(
  ref: Ref<T> | undefined, instanceRef: Ref<H> | undefined, mode: string, enabled: boolean,
  createHandle: (node: () => T | null, actions: TextFieldActions) => H,
) {
  const input = useRef<T | null>(null);
  const editor = useRef<FieldEditorHandle>(null);
  const deferred = useRef<((node: T) => void) | null>(null);
  const attach = useCallback((node: T | null) => {
    input.current = node;
    if (node && deferred.current) {
      const invoke = deferred.current;
      deferred.current = null;
      invoke(node);
    }
    const detach = assignInputRef(ref, node);
    if (typeof detach === "function") return () => {
      input.current = null;
      detach();
    };
  }, [ref]);
  const active = useRef(false);
  useLayoutEffect(() => {
    active.current = enabled;
    return () => { active.current = false; deferred.current = null; };
  }, [enabled, mode]);
  useImperativeHandle(instanceRef, () => {
    function whenReady(action: (node: T) => void) {
      if (!active.current) return;
      if (input.current) { action(input.current); return; }
      deferred.current = action;
      if (!editor.current?.requestOpen()) deferred.current = null;
    }
    return createHandle(() => input.current, {
      focus(options) { whenReady(node => node.focus(options)); },
      select() { whenReady(node => node.select()); },
      blur() { deferred.current = null; input.current?.blur(); },
    });
  }, [createHandle]);
  return { input, attach, editor };
}

function inputHandle(node: () => HTMLInputElement | null, actions: TextFieldActions): InputHandle {
  return { ...actions, get inputRef() { return node(); } };
}

function textareaHandle(node: () => HTMLTextAreaElement | null, actions: TextFieldActions): TextareaHandle {
  return { ...actions, get textareaRef() { return node(); } };
}

export function useInputHandle(ref: Ref<HTMLInputElement> | undefined, instanceRef: Ref<InputHandle> | undefined,
  mode: string, enabled: boolean) {
  return useFieldHandle(ref, instanceRef, mode, enabled, inputHandle);
}

export function useTextareaHandle(ref: Ref<HTMLTextAreaElement> | undefined, instanceRef: Ref<TextareaHandle> | undefined,
  mode: string, enabled: boolean) {
  return useFieldHandle(ref, instanceRef, mode, enabled, textareaHandle);
}
