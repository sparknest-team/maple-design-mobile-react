"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createContext,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";

export interface ImageGroupOptions {
  images?: readonly string[];
  value?: number;
  defaultValue?: number;
  open?: boolean;
  defaultOpen?: boolean;
  loop?: boolean;
  onValueChange?: (value: number) => void;
  onChange?: (value: number, previous: number) => void;
  onOpenChange?: (open: boolean) => void;
}
interface Entry {
  id: string;
  url: string;
  element: HTMLElement;
}
interface Registry {
  dataMode: boolean;
  register(entry: Entry): () => void;
  preview(id: string): void;
}
export const ImageGroupContext = createContext<Registry | null>(null);
function compareEntries(a: Entry, b: Entry) {
  if (
    a.element === b.element ||
    a.element.ownerDocument !== b.element.ownerDocument
  )
    return 0;
  const pos = a.element.compareDocumentPosition(b.element);
  return pos & 1 ? 0 : pos & 4 ? -1 : pos & 2 ? 1 : 0;
}
function clamp(n: number, length: number) {
  return Math.max(1, Math.min(Number.isFinite(n) ? Math.trunc(n) : 1, length));
}
export function useImageGroup(options: ImageGroupOptions) {
  const registry = useRef(new Map<string, Entry>());
  const [entries, setEntries] = useState<Entry[]>([]);
  const refresh = useCallback(() => {
    const next = [...registry.current.values()].sort(compareEntries);
    setEntries((prev) =>
      prev.length === next.length && prev.every((entry, i) => entry === next[i])
        ? prev
        : next,
    );
  }, []);
  const register = useCallback(
    (entry: Entry) => {
      registry.current.set(entry.id, entry);
      refresh();
      return () => {
        if (registry.current.get(entry.id) === entry) {
          registry.current.delete(entry.id);
          refresh();
        }
      };
    },
    [refresh],
  );
  useLayoutEffect(refresh);
  // A keyed child can move inside a memoized gallery without rendering its parent.
  useLayoutEffect(() => {
    const observers: MutationObserver[] = [];
    const roots = new Set(entries.map(({ element }) => element.getRootNode()));
    for (const root of roots) {
      const doc = root.nodeType === 9 ? (root as Document) : root.ownerDocument;
      const Observer = doc?.defaultView?.MutationObserver;
      if (!Observer) continue;
      const observer = new Observer(refresh);
      observer.observe(root, { childList: true, subtree: true });
      observers.push(observer);
    }
    return () => observers.forEach((observer) => observer.disconnect());
  }, [entries, refresh]);
  const { images } = options;
  // The caller can mutate its array between renders. Keep the last observed URLs
  // independent so both selection and preview track can detect those changes.
  const [sourceUrls, setSourceUrls] = useState(() => images?.slice());
  if (images?.length !== sourceUrls?.length || images?.some((url, index) => url !== sourceUrls?.[index])) {
    setSourceUrls(images?.slice());
  }
  const dataMode = sourceUrls !== undefined;
  const urls = useMemo(
    () => sourceUrls ?? entries.map((e) => e.url),
    [sourceUrls, entries],
  );
  const [localValue, setLocalValue] = useState(options.defaultValue ?? 1);
  const currentLocalValue = useRef(localValue);
  const previousProposal = useRef(options.value ?? localValue);
  useLayoutEffect(() => {
    if (options.value !== undefined) previousProposal.current = options.value;
  }, [options.value]);
  const { onValueChange, onChange } = options;
  const notifyValueChange = useCallback((next: number) => {
    const previousValue = previousProposal.current;
    previousProposal.current = next;
    onValueChange?.(next);
    onChange?.(next, previousValue);
  }, [onValueChange, onChange]);
  const [localOpen, setLocalOpen] = useState(options.defaultOpen ?? false);
  const open = options.open ?? localOpen,
    raw = options.value ?? localValue,
    value = clamp(raw, urls.length);
  const previous = useRef<{
    urls: readonly string[];
    entries: Entry[];
    dataMode: boolean;
  } | null>(null);
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { urls, entries, dataMode };
    if (!old) return;
    if (
      dataMode === old.dataMode &&
      (dataMode
        ? urls.length === old.urls.length &&
          urls.every((url, i) => url === old.urls[i])
        : entries === old.entries)
    )
      return;
    let next = value;
    if (!dataMode && !old.dataMode && old.entries.length) {
      const selected = old.entries[clamp(raw, old.entries.length) - 1];
      const index = entries.findIndex((e) => e.id === selected.id);
      if (index >= 0) next = index + 1;
    }
    if (raw !== next && urls.length) {
      if (options.value === undefined) updateLocalValue(next);
      else notifyValueChange(next);
    }
  }, [urls, entries, dataMode, raw, value, options.value, notifyValueChange]);
  function setOpen(next: boolean) {
    if (next === open) return;
    if (options.open === undefined) setLocalOpen(next);
    options.onOpenChange?.(next);
  }
  function updateLocalValue(next: number) {
    currentLocalValue.current = next;
    setLocalValue(next);
  }
  function getCurrentValue() {
    return clamp(options.value ?? currentLocalValue.current, urls.length);
  }
  function to(next: number) {
    if (
      !Number.isInteger(next) ||
      next < 1 ||
      next > urls.length ||
      next === getCurrentValue()
    )
      return;
    if (options.value === undefined) updateLocalValue(next);
    notifyValueChange(next);
  }
  function show(next = 1) {
    if (!Number.isInteger(next) || next < 1 || next > urls.length) return;
    to(next);
    setOpen(true);
  }
  function preview(id: string) {
    if (!dataMode) show(entries.findIndex((entry) => entry.id === id) + 1);
  }
  return {
    urls,
    value,
    isOpen: open,
    currentUrl: urls[value - 1],
    open: show,
    close: () => setOpen(false),
    to,
    getCurrentValue,
    prev: () => {
      const current = getCurrentValue();
      to(current === 1 && options.loop ? urls.length : current - 1);
    },
    next: () => {
      const current = getCurrentValue();
      to(current === urls.length && options.loop ? 1 : current + 1);
    },
    context: { register, preview, dataMode },
  };
}
