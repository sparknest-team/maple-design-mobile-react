"use client";

import { createContext, useContext, type DOMAttributes, type Ref, type SyntheticEvent } from "react";

type TextControl = HTMLInputElement | HTMLTextAreaElement;

export const TextEditorContext = createContext<{
  input: Ref<TextControl>;
  canEdit: () => boolean;
} | undefined>(undefined);

export function useTextEditorEvents<T extends TextControl>(
  input: Ref<T>,
  readText: () => string,
  native: DOMAttributes<T>,
) {
  const scope = useContext(TextEditorContext);
  const canEdit = scope?.input === input ? scope?.canEdit : undefined;
  function acceptEditorEvent(event: SyntheticEvent<T>) {
    if (canEdit?.() !== false) return true;
    if (event.type === "input" || event.type === "change") {
      event.currentTarget.value = readText();
    }
    event.preventDefault();
    event.stopPropagation();
    return false;
  }
  function guardEditorEvent<E extends SyntheticEvent<T>>(handler?: (event: E) => void) {
    if (!canEdit) return handler;
    return (event: E) => {
      if (!acceptEditorEvent(event)) return;
      handler?.(event);
      acceptEditorEvent(event);
    };
  }
  const editorEvents: DOMAttributes<T> = !canEdit ? {} : {
    onInputCapture: guardEditorEvent(native.onInputCapture),
    onChangeCapture: guardEditorEvent(native.onChangeCapture),
    onBeforeInputCapture: guardEditorEvent(native.onBeforeInputCapture),
    onBeforeInput: guardEditorEvent(native.onBeforeInput),
    onPasteCapture: guardEditorEvent(native.onPasteCapture),
    onKeyDownCapture: guardEditorEvent(native.onKeyDownCapture),
    onCompositionStartCapture: guardEditorEvent(native.onCompositionStartCapture),
    onCompositionEndCapture: guardEditorEvent(native.onCompositionEndCapture),
  };
  return { canEdit, acceptEditorEvent, editorEvents };
}
