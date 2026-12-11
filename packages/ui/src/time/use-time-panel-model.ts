import { useRef, useState } from "react";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { useLayoutEffect } from "../_utils/use-layout-effect";

export function useTimePanelModel<T>(
  value: T | undefined,
  defaultValue: T | undefined,
  equal: (left: T | undefined, right: T | undefined) => boolean,
  controlled: boolean,
) {
  const [local, setLocal] = useState(() => controlled ? undefined : cloneEditorValue(defaultValue));
  // A controlled replacement supersedes any default or earlier local commit.
  if (controlled && local !== undefined) setLocal(undefined);
  const model = controlled ? value : local;
  const [previous, setPrevious] = useState(() => cloneEditorValue(model));
  const [draft, setDraft] = useState(() => cloneEditorValue(model));
  const [confirmationRequired, setConfirmationRequired] = useState(false);
  const latestDraft = useRef(draft);
  const pendingConfirmation = useRef(false);
  useLayoutEffect(() => {
    latestDraft.current = draft;
    pendingConfirmation.current = confirmationRequired;
  }, [draft, confirmationRequired]);
  const modelChanged = !equal(previous, model);
  if (modelChanged) {
    setPrevious(() => cloneEditorValue(model));
    setDraft(() => cloneEditorValue(model));
    setConfirmationRequired(false);
  }
  function commitLocal(next: T) {
    if (!controlled) setLocal(() => cloneEditorValue(next));
  }
  function stageDraft(next: T, explicitConfirmation = false) {
    if (explicitConfirmation) {
      pendingConfirmation.current = true;
      setConfirmationRequired(true);
    }
    latestDraft.current = next;
    setDraft(() => next);
  }
  function clearConfirmation() {
    pendingConfirmation.current = false;
    setConfirmationRequired(false);
  }
  return {
    model, modelSnapshot: previous, modelChanged, draft, setDraft, stageDraft,
    readDraft: () => latestDraft.current,
    confirmationRequired, readConfirmationRequired: () => pendingConfirmation.current,
    clearConfirmation, commitLocal,
  };
}
