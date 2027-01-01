import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  Avatar,
  avatarProps,
  type AvatarProps,
} from "../../index";

type ResolveFn = NonNullable<AvatarProps["resolveUrl"]>;
type ResolveCtx = Parameters<ResolveFn>[0];

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("exports AvatarProps['resolveUrl'] contract and avatarProps.resolveUrl metadata", () => {
  expect(avatarProps.resolveUrl).toBe(Function);
  const check = (
    ctx: ResolveCtx,
    fn: ResolveFn,
  ) => ({ ctx, fn });
  expect(typeof check).toBe("function");
});

it("resolves missing initial imageUrl on mount and via lazy IntersectionObserver while showing loading placeholder", async () => {
  let ioCallback: IntersectionObserverCallback | undefined;
  const disconnect = vi.fn();
  class MockIO {
    constructor(cb: IntersectionObserverCallback) {
      ioCallback = cb;
    }
    observe = vi.fn();
    disconnect = disconnect;
    unobserve = vi.fn();
    takeRecords = () => [];
    root = null;
    rootMargin = "";
    thresholds = [];
  }
  vi.stubGlobal("IntersectionObserver", MockIO);

  const onLoad = vi.fn();
  const resolveUrl = vi.fn<ResolveFn>(
    async () => "https://cdn.example.com/avatar-signed.png",
  );
  const view = render(
    <Avatar
      lazy
      alt="Lin"
      loading="https://cdn.example.com/loading.png"
      resolveUrl={resolveUrl}
      onLoad={onLoad}
    />,
  );

  expect(view.container.querySelector(".mp-avatar__image")).not.toBeNull();
  expect(
    view.container.querySelector('img[src="https://cdn.example.com/loading.png"]'),
  ).not.toBeNull();
  expect(resolveUrl).not.toHaveBeenCalled();

  await act(async () => {
    ioCallback?.(
      [{ isIntersecting: true, intersectionRatio: 1 } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  });
  expect(disconnect).toHaveBeenCalledOnce();
  expect(resolveUrl).toHaveBeenCalledExactlyOnceWith({
    src: undefined,
  });

  await waitFor(() =>
    expect(
      view.container.querySelector(
        'img[src="https://cdn.example.com/avatar-signed.png"]',
      ),
    ).not.toBeNull(),
  );
  fireEvent.load(
    view.container.querySelector(
      'img[src="https://cdn.example.com/avatar-signed.png"]',
    )!,
  );
  expect(onLoad).toHaveBeenCalledOnce();
});

it("retries once via resolveUrl on 403 image error and transitions to error state on second failure or empty resolution", async () => {
  const onError = vi.fn();
  const onLoad = vi.fn();
  const resolveUrl = vi
    .fn<ResolveFn>()
    .mockResolvedValueOnce("https://cdn.example.com/fresh-avatar.png");

  const view = render(
    <Avatar
      imageUrl="https://cdn.example.com/expired-avatar.png"
      alt="Reviewer"
      errorContent={<span>Fallback Initials</span>}
      resolveUrl={resolveUrl}
      onLoad={onLoad}
      onError={onError}
    />,
  );

  // Initial render makes zero resolveUrl requests
  expect(resolveUrl).not.toHaveBeenCalled();
  const expiredImg = view.container.querySelector(
    'img[src="https://cdn.example.com/expired-avatar.png"]',
  )!;

  // First 403 triggers single refresh without firing onError
  fireEvent.error(expiredImg);
  expect(resolveUrl).toHaveBeenCalledExactlyOnceWith({
    src: "https://cdn.example.com/expired-avatar.png",
  });
  expect(onError).not.toHaveBeenCalled();

  await waitFor(() =>
    expect(
      view.container.querySelector(
        'img[src="https://cdn.example.com/fresh-avatar.png"]',
      ),
    ).not.toBeNull(),
  );

  // If the refreshed URL also fails, do not retry again; transition to error + onError
  fireEvent.error(
    view.container.querySelector(
      'img[src="https://cdn.example.com/fresh-avatar.png"]',
    )!,
  );
  expect(resolveUrl).toHaveBeenCalledTimes(1);
  expect(onError).toHaveBeenCalledTimes(1);
  expect(screen.getByText("Fallback Initials")).toBeTruthy();

  // Rejecting resolveUrl when imageUrl is omitted transitions directly to error
  onError.mockClear();
  view.rerender(
    <Avatar
      alt="Rejected"
      errorContent={<span>No Token</span>}
      resolveUrl={async () => {
        throw new Error("401");
      }}
      onError={onError}
    />,
  );
  await waitFor(() => expect(screen.getByText("No Token")).toBeTruthy());
  expect(onError).toHaveBeenCalledOnce();
});
