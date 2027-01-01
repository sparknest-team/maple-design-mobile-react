import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { PopupProps } from "../index";
import {
  usePopupVisibility,
  type PopupVisibilityProps,
} from "../use-popup-visibility";

type CloseGuard = NonNullable<PopupProps["beforeClose"]>;

afterEach(cleanup);

it("keeps an unguarded controlled popup visible until its owner accepts the change", async () => {
  const onOpenChange = vi.fn();
  const { result, rerender } = renderHook(
    (props: PopupVisibilityProps) => usePopupVisibility(props),
    { initialProps: { open: true, onOpenChange } },
  );
  await act(async () => {
    expect(await result.current.requestClose("api")).toBe(true);
  });
  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(result.current.visible).toBe(true);
  rerender({ open: false, onOpenChange });
  expect(result.current.visible).toBe(false);
});

it("deduplicates callbacks and passes the original swipe event only after permission", async () => {
  let finish!: () => void;
  const guard = vi.fn<CloseGuard>((_, done) => {
    finish = done;
  });
  const onSwipeClose = vi.fn();
  const { result } = renderHook(() =>
    usePopupVisibility({ defaultOpen: true, beforeClose: guard, onSwipeClose }),
  );
  const event = new Event("pointerup");
  let first!: Promise<boolean>;
  act(() => {
    first = result.current.requestClose("swipe", event);
  });
  expect(result.current.pending).toBe(true);
  expect(await result.current.requestClose("api")).toBe(false);
  expect(guard).toHaveBeenCalledWith(
    { reason: "swipe" },
    expect.any(Function),
    expect.objectContaining({ event }),
  );
  expect(onSwipeClose).not.toHaveBeenCalled();
  await act(async () => {
    finish();
    expect(await first).toBe(true);
  });
  expect(onSwipeClose).toHaveBeenCalledWith(event);
  expect(result.current.visible).toBe(false);
});

it("repairs rejected model changes and reports errors with the close reason", async () => {
  const error = new Error("failed");
  const opts = {
    beforeClose: () => Promise.reject(error),
    onOpenChange: vi.fn(),
    onCloseError: vi.fn(),
  };
  const { result, rerender } = renderHook(
    ({ open }) => usePopupVisibility({ open, ...opts }),
    { initialProps: { open: true } },
  );
  await act(async () => {
    rerender({ open: false });
  });
  expect(result.current.visible).toBe(true);
  expect(opts.onCloseError).toHaveBeenCalledWith(error, "model");
  expect(opts.onOpenChange).toHaveBeenCalledWith(true);
});

it("aborts stale callbacks on reopen, configuration changes, and unmount", async () => {
  let signal!: AbortSignal;
  const guard: CloseGuard = (_, __, context) => {
    signal = context.signal;
  };
  const onOpenChange = vi.fn();
  const { result, rerender, unmount } = renderHook(
    (props: PopupVisibilityProps) =>
      usePopupVisibility({ ...props, onOpenChange, beforeClose: guard }),
    { initialProps: { open: true, loading: false } },
  );
  rerender({ open: false, loading: false });
  const modelSignal = signal;
  await act(async () => {
    rerender({ open: true, loading: false });
  });
  expect(modelSignal.aborted).toBe(true);
  let request!: Promise<boolean>;
  act(() => {
    request = result.current.requestClose();
  });
  rerender({ open: true, loading: true });
  expect(await request).toBe(false);
  expect(signal.aborted).toBe(true);
  rerender({ open: true, loading: false });
  act(() => {
    request = result.current.requestClose();
  });
  unmount();
  expect(signal.aborted).toBe(true);
  expect(await request).toBe(false);
  expect(onOpenChange).not.toHaveBeenCalled();
});
