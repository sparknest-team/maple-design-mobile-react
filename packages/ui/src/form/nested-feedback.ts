import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useMemo, useState } from "react";
export type FeedbackStatus = "success" | "warning" | "danger" | "validating";
export interface FeedbackEntry { field: string; status?: FeedbackStatus; message?: string }
export type ReportFeedback = (source: symbol, entries?: readonly FeedbackEntry[]) => void;
export function useNestedFeedback(field: string | undefined, status: FeedbackStatus | "" | undefined, message: string | undefined,
  delegate: boolean, parent?: ReportFeedback) {
  const [source] = useState(() => Symbol("form-item"));
  const [children, setChildren] = useState(() => new Map<symbol, readonly FeedbackEntry[]>());
  const report = useCallback<ReportFeedback>((owner, value) => {
    setChildren(previous => {
      if ((!value?.length && !previous.has(owner)) || previous.get(owner) === value) return previous;
      const next = new Map(previous);
      if (value?.length) next.set(owner, value);
      else next.delete(owner);
      return next;
    });
  }, []);
  const entries = useMemo(() => {
    const own: FeedbackEntry[] = status || message ? [{field:field ?? "", status:status || undefined, message}] : [];
    const all = own.concat(...children.values());
    return all.filter(entry => entry.status === "danger" && entry.message);
  }, [field, status, message, children]);
  useLayoutEffect(() => { parent?.(source, delegate ? entries : undefined); }, [parent, source, delegate, entries]);
  useLayoutEffect(() => () => parent?.(source), [parent, source]);
  return {report, entries};
}
