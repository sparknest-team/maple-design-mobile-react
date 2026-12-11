import { useRef } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";

export function useImmediateTimeCommit<T>(
  modelSnapshot: T,
  enabled: () => boolean,
  commit: (candidate: T) => boolean,
) {
  const current = useRef<{ modelSnapshot: T; enabled: typeof enabled; commit: typeof commit } | null>(null);
  const selection = useRef(0);
  useLayoutEffect(() => {
    current.current = { modelSnapshot, enabled, commit };
    return () => { current.current = null; };
  });

  function publishSelection(candidate: T, notify: () => void, allowImmediate = true) {
    const original = current.current;
    const immediate = allowImmediate && original?.enabled();
    const revision = ++selection.current;
    notify();
    // The callback may replace controlled state or change the rules for this selection.
    const latest = current.current;
    if (immediate && latest?.enabled() && revision === selection.current &&
      Object.is(latest.modelSnapshot, original?.modelSnapshot)) {
      latest.commit(candidate);
    }
  }
  function confirmSelection(candidate: T) {
    const confirmed = current.current?.commit(candidate) ?? false;
    if (confirmed) ++selection.current;
    return confirmed;
  }
  return { publishSelection, confirmSelection };
}
