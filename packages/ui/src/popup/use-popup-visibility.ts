import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useRef, useState } from "react";
import {
  invokeBeforeHook,
  type ActionGuardContext,
  type BeforeHookDone,
  type BeforeHookResult,
} from "../utils/before-hook";

export type PopupCloseReason =
  "overlay" | "escape" | "route" | "swipe" | "close" | "api" | "model";
export type PopupBeforeClose = (
  payload: { reason: PopupCloseReason },
  done: BeforeHookDone,
  context: ActionGuardContext,
) => BeforeHookResult;

export interface PopupVisibilityProps {
  open?: boolean;
  defaultOpen?: boolean;
  loading?: boolean;
  beforeClose?: PopupBeforeClose;
  onOpenChange?: (open: boolean) => void;
  onSwipeClose?: (event: PointerEvent) => void;
  onCloseError?: (error: unknown, reason: PopupCloseReason) => void;
}
export function usePopupVisibility(props: PopupVisibilityProps) {
  const [visible, setVisible] = useState(
    props.open ?? props.defaultOpen ?? false,
  );
  const [guardPending, setGuardPending] = useState(false);
  const active = useRef<AbortController | null>(null);
  const available = useRef(false);
  const latest = useRef(props);
  const shown = useRef(visible);
  const isVisible = useCallback(() => available.current && shown.current, []);
  const isPending = useCallback(() =>
    available.current && Boolean(latest.current.loading || active.current), []);
  const previousOpen = useRef(props.open);
  useLayoutEffect(() => {
    latest.current = props;
  });
  const show = useCallback((value: boolean) => {
    shown.current = value;
    setVisible(value);
  }, []);
  const cancel = useCallback(() => {
    const controller = active.current;
    if (!controller) return;
    active.current = null;
    controller.abort();
    setGuardPending(false);
  }, []);
  useLayoutEffect(() => {
    available.current = true;
    return () => {
      available.current = false;
      cancel();
    };
  }, [cancel]);
  useLayoutEffect(() => cancel, [props.beforeClose, props.loading, cancel]);

  const requestClose = useCallback(
    async (reason: PopupCloseReason = "close", event?: Event) => {
      if (!available.current) return false;
      const { beforeClose, loading, open } = latest.current;
      if (!shown.current || loading || active.current) {
        if ((loading || active.current) && reason === "model" && open === false)
          latest.current.onOpenChange?.(true);
        return false;
      }
      if (beforeClose) {
        const controller = new AbortController();
        const context = { signal: controller.signal, event };
        active.current = controller;
        setGuardPending(true);
        let allowed = false;
        try {
          allowed = await invokeBeforeHook(
            (done) => beforeClose({ reason }, done, context),
            context,
          );
        } catch (error) {
          if (!controller.signal.aborted)
            latest.current.onCloseError?.(error, reason);
        } finally {
          if (active.current === controller) active.current = null;
          if (available.current && !active.current) setGuardPending(false);
        }
        if (!available.current || controller.signal.aborted) return false;
        if (!allowed) {
          if (reason === "model" && latest.current.open === false)
            latest.current.onOpenChange?.(true);
          return false;
        }
      }
      if (beforeClose || latest.current.open === undefined) show(false);
      latest.current.onOpenChange?.(false);
      if (reason === "swipe" && event)
        latest.current.onSwipeClose?.(event as PointerEvent);
      return true;
    },
    [show],
  );

  useLayoutEffect(() => {
    if (previousOpen.current === props.open) return;
    previousOpen.current = props.open;
    if (props.open === undefined) return;
    if (props.open) {
      cancel();
      // A controlled reopen must reset guarded visibility before the browser paints.
      // oxlint-disable-next-line react/set-state-in-effect
      show(true);
    } else if (shown.current && latest.current.beforeClose) {
      void requestClose("model");
    } else {
      show(false);
    }
  }, [props.open, cancel, requestClose, show]);
  return {
    visible,
    isVisible,
    isPending,
    pending: Boolean(props.loading || guardPending),
    requestClose,
  };
}
