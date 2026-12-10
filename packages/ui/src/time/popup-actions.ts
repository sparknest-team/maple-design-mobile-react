import { createContext, useContext } from "react";
import { FieldEditorOutlets } from "../_components/field-editor-outlets";

export const TimePopupActionsContext = createContext(false);

export function useTimePopupActions() {
  const popupOwnsConfirm = useContext(TimePopupActionsContext);
  const outlets = useContext(FieldEditorOutlets);
  return { popupOwnsConfirm, host: popupOwnsConfirm ? outlets : undefined };
}
