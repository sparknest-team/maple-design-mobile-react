import { createRef } from "react";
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
  Image,
  ImagePreview,
  ImagePreviewGroup,
  imagePreviewGroupProps,
  imagePreviewProps,
  imageProps,
  previewImage,
  type ImagePreviewGroupInstance,
  type ImagePreviewGroupProps,
  type ImagePreviewProps,
  type ImageProps,
} from "../../index";

type ImgResolve = NonNullable<ImageProps["resolveUrl"]>;
type ImgGuard = NonNullable<ImageProps["beforeDownload"]>;
type PreviewResolve = NonNullable<ImagePreviewProps["resolveUrl"]>;
type PreviewGuard = NonNullable<ImagePreviewProps["beforeDownload"]>;
type GroupResolve = NonNullable<ImagePreviewGroupProps["resolveUrl"]>;
type GroupGuard = NonNullable<ImagePreviewGroupProps["beforeDownload"]>;

afterEach(async () => {
  cleanup();
  previewImage.resetDefaultOptions();
  vi.unstubAllGlobals();
  await act(async () => previewImage.close());
});

it("exports url-resolution and download-guard types and runtime prop metadata", () => {
  expect(imageProps.resolveUrl).toBe(Function);
  expect(imageProps.beforeDownload).toBe(Function);
  expect(imagePreviewProps.resolveUrl).toBe(Function);
  expect(imagePreviewProps.beforeDownload).toBe(Function);
  expect(imagePreviewGroupProps.resolveUrl).toBe(Function);
  expect(imagePreviewGroupProps.beforeDownload).toBe(Function);

  const checkTypes = (
    action: Parameters<ImgResolve>[0]["action"],
    previewAction: Parameters<PreviewResolve>[0]["action"],
    ctx: Parameters<ImgResolve>[0],
    resolver: ImgResolve,
    dlCtx: Parameters<ImgGuard>[0],
    guard: ImgGuard,
    pCtx: Parameters<PreviewResolve>[0],
    pResolver: PreviewResolve,
    pGuard: PreviewGuard,
    gCtx: Parameters<GroupResolve>[0],
    gResolver: GroupResolve,
    gDlCtx: Parameters<GroupGuard>[0],
    gGuard: GroupGuard,
  ) => ({
    action,
    previewAction,
    ctx,
    resolver,
    dlCtx,
    guard,
    pCtx,
    pResolver,
    pGuard,
    gCtx,
    gResolver,
    gDlCtx,
    gGuard,
  });
  expect(typeof checkTypes).toBe("function");
});

it("keeps initial src with zero extra requests and retries once on 403 thumbnail error before falling back", async () => {
  const onError = vi.fn();
  const onLoad = vi.fn();
  const resolveUrl = vi
    .fn<ImgResolve>()
    .mockResolvedValueOnce("https://cdn.example.com/fresh-thumb.jpg");

  const view = render(
    <Image
      src="https://cdn.example.com/expired-thumb.jpg"
      fallbackSrc="https://cdn.example.com/fallback.jpg"
      alt="Receipt"
      resolveUrl={resolveUrl}
      onLoad={onLoad}
      onError={onError}
    />,
  );
  const firstImg = screen.getByRole("button", { name: /Receipt/ });
  expect(firstImg.getAttribute("src")).toBe(
    "https://cdn.example.com/expired-thumb.jpg",
  );
  expect(resolveUrl).not.toHaveBeenCalled();

  fireEvent.error(firstImg);
  expect(resolveUrl).toHaveBeenCalledExactlyOnceWith({
    src: "https://cdn.example.com/expired-thumb.jpg",
    action: "thumbnail",
  });
  expect(onError).not.toHaveBeenCalled();

  await waitFor(() =>
    expect(
      view.container.querySelector("img")?.getAttribute("src"),
    ).toBe("https://cdn.example.com/fresh-thumb.jpg"),
  );
  const retriedImg = view.container.querySelector("img")!;
  fireEvent.error(retriedImg);
  expect(resolveUrl).toHaveBeenCalledTimes(1);
  expect(onError).toHaveBeenCalledTimes(1);

  const fallbackImg = view.container.querySelector("img")!;
  expect(fallbackImg.getAttribute("src")).toBe(
    "https://cdn.example.com/fallback.jpg",
  );
  fireEvent.load(fallbackImg);
  expect(onLoad).toHaveBeenCalledTimes(1);
});

it("resolves missing initial src on mount or via lazy IntersectionObserver and handles empty resolution", async () => {
  let observeCallback: IntersectionObserverCallback | undefined;
  const disconnect = vi.fn();
  class MockIO {
    constructor(cb: IntersectionObserverCallback) {
      observeCallback = cb;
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

  const resolveUrl = vi.fn<ImgResolve>(async () => "https://cdn.example.com/lazy.jpg");
  const view = render(
    <Image
      lazy
      alt="Contract"
      placeholder={<span>Loading contract</span>}
      resolveUrl={resolveUrl}
    />,
  );
  expect(screen.getByText("Loading contract")).toBeTruthy();
  expect(resolveUrl).not.toHaveBeenCalled();

  await act(async () => {
    observeCallback?.(
      [{ isIntersecting: true, intersectionRatio: 1 } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  });
  expect(disconnect).toHaveBeenCalledOnce();
  expect(resolveUrl).toHaveBeenCalledExactlyOnceWith({
    src: undefined,
    action: "thumbnail",
  });
  await waitFor(() =>
    expect(view.container.querySelector("img")?.getAttribute("src")).toBe(
      "https://cdn.example.com/lazy.jpg",
    ),
  );
  fireEvent.load(view.container.querySelector("img")!);
  expect(screen.queryByText("Loading contract")).toBeNull();

  const onError = vi.fn();
  view.rerender(
    <Image
      alt="Missing"
      error={<span>Failed to sign</span>}
      resolveUrl={async () => undefined}
      onError={onError}
    />,
  );
  await waitFor(() => expect(screen.getByText("Failed to sign")).toBeTruthy());
  expect(onError).toHaveBeenCalledOnce();
});

it("resolves preview and download URLs in ImagePreview, locks download button while pending, and respects beforeDownload vetoes", async () => {
  const clicks: string[] = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      clicks.push(this.href);
    });

  try {
    let releaseDownloadGuard!: (allow: boolean) => void;
    const resolveUrl = vi.fn<PreviewResolve>(
      async ({ src, action }) => {
        if (action === "preview") {
          return src === "https://cdn.example.com/preview-1.jpg"
            ? "https://cdn.example.com/preview-refreshed.jpg"
            : "https://cdn.example.com/preview-1.jpg";
        }
        return "https://cdn.example.com/download-signed.jpg";
      },
    );
    const beforeDownload = vi.fn<PreviewGuard>(
      () =>
        new Promise<boolean>((resolve) => {
          releaseDownloadGuard = resolve;
        }),
    );
    const onDownload = vi.fn();

    render(
      <ImagePreview
        open
        interaction="desktop"
        actionsLayout={["download"]}
        resolveUrl={resolveUrl}
        beforeDownload={beforeDownload}
        onDownload={onDownload}
      />,
    );

    expect(document.querySelector(".mp-image-preview__loading")).not.toBeNull();
    expect(resolveUrl).toHaveBeenCalledExactlyOnceWith({
      src: undefined,
      action: "preview",
    });
    await waitFor(() =>
      expect(
        document
          .querySelector("[data-image-preview-image]")
          ?.getAttribute("src"),
      ).toBe("https://cdn.example.com/preview-1.jpg"),
    );

    // Simulate 403 expiration in preview viewer -> single retry
    fireEvent.error(document.querySelector("[data-image-preview-image]")!);
    expect(resolveUrl).toHaveBeenLastCalledWith({
      src: "https://cdn.example.com/preview-1.jpg",
      action: "preview",
    });
    await waitFor(() =>
      expect(
        document
          .querySelector("[data-image-preview-image]")
          ?.getAttribute("src"),
      ).toBe("https://cdn.example.com/preview-refreshed.jpg"),
    );
    fireEvent.load(document.querySelector("[data-image-preview-image]")!);
    expect(document.querySelector(".mp-image-preview__loading")).toBeNull();

    const downloadBtn = document.querySelector<HTMLButtonElement>(
      '[data-image-preview-action="download"]',
    )!;
    fireEvent.click(downloadBtn);
    expect(downloadBtn.disabled).toBe(true);
    fireEvent.click(downloadBtn); // duplicate click ignored while locked

    await waitFor(() =>
      expect(beforeDownload).toHaveBeenCalledExactlyOnceWith({
        url: "https://cdn.example.com/download-signed.jpg",
      }),
    );
    expect(resolveUrl).toHaveBeenLastCalledWith({
      src: "https://cdn.example.com/preview-refreshed.jpg",
      action: "download",
    });

    // Veto first download attempt
    await act(async () => releaseDownloadGuard(false));
    expect(downloadBtn.disabled).toBe(false);
    expect(clicks).toEqual([]);
    expect(onDownload).not.toHaveBeenCalled();

    // Approve second download attempt
    fireEvent.click(downloadBtn);
    await waitFor(() => expect(beforeDownload).toHaveBeenCalledTimes(2));
    await act(async () => releaseDownloadGuard(true));
    expect(downloadBtn.disabled).toBe(false);
    expect(clicks).toEqual(["https://cdn.example.com/download-signed.jpg"]);
    expect(onDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://cdn.example.com/download-signed.jpg",
    });
  } finally {
    clickSpy.mockRestore();
  }
});

it("bridges child Image and group-level resolveUrl, beforeDownload, onDownload, and passes { url, index } to actions/extra slots", async () => {
  const clicks: string[] = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      clicks.push(this.href);
    });

  try {
    const childResolve = vi.fn<ImgResolve>(
      async ({ src, action }) =>
        action === "thumbnail"
          ? "https://cdn.example.com/child-thumb.jpg"
          : `https://cdn.example.com/child-${action}${src === "https://cdn.example.com/child-preview.jpg" && action === "preview" ? "-fresh" : ""}.jpg`,
    );
    const childBeforeDownload = vi.fn<ImgGuard>(() => true);
    const childOnDownload = vi.fn();

    const groupResolve = vi.fn<GroupResolve>(
      async ({ src, index, action }) =>
        `https://cdn.example.com/group-${index}-${action}${src === `https://cdn.example.com/group-${index}-preview.jpg` && action === "preview" ? "-fresh" : ""}.jpg`,
    );
    const groupBeforeDownload = vi.fn<GroupGuard>(
      () => true,
    );
    const groupOnDownload = vi.fn();
    const slotSnapshots: Array<{ url: string | undefined; index: number }> = [];
    const groupRef = createRef<ImagePreviewGroupInstance>();

    render(
      <ImagePreviewGroup
        ref={groupRef}
        interaction="desktop"
        actionsLayout={["download"]}
        resolveUrl={groupResolve}
        beforeDownload={groupBeforeDownload}
        onDownload={groupOnDownload}
        extra={(info) => {
          slotSnapshots.push(info);
          return <span data-testid="extra-slot">{`${info.index}:${info.url ?? ""}`}</span>;
        }}
      >
        <Image
          alt="First child"
          resolveUrl={childResolve}
          beforeDownload={childBeforeDownload}
          onDownload={childOnDownload}
        />
        <Image src="https://cdn.example.com/second-thumb.jpg" alt="Second child" />
      </ImagePreviewGroup>,
    );

    await waitFor(() =>
      expect(screen.getByAltText("First child").getAttribute("src")).toBe(
        "https://cdn.example.com/child-thumb.jpg",
      ),
    );

    fireEvent.click(screen.getByAltText("First child"));
    await waitFor(() =>
      expect(screen.getByTestId("extra-slot").textContent).toBe(
        "0:https://cdn.example.com/child-preview.jpg",
      ),
    );
    expect(childResolve).toHaveBeenLastCalledWith({
      src: "https://cdn.example.com/child-thumb.jpg",
      action: "preview",
    });

    const downloadBtn = document.querySelector<HTMLButtonElement>(
      '[data-image-preview-action="download"]',
    )!;
    await act(async () => {
      fireEvent.click(downloadBtn);
    });
    expect(childResolve).toHaveBeenLastCalledWith({
      src: "https://cdn.example.com/child-preview.jpg",
      action: "download",
    });
    expect(childBeforeDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://cdn.example.com/child-download.jpg",
    });
    expect(groupBeforeDownload).not.toHaveBeenCalled();
    expect(childOnDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://cdn.example.com/child-download.jpg",
    });
    expect(groupOnDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://cdn.example.com/child-download.jpg",
      index: 0,
    });

    // Switch to slide 1 (uses group-level resolveUrl & beforeDownload)
    act(() => groupRef.current!.next());
    await waitFor(() =>
      expect(screen.getByTestId("extra-slot").textContent).toBe(
        "1:https://cdn.example.com/group-1-preview.jpg",
      ),
    );
    expect(groupResolve).toHaveBeenLastCalledWith({
      src: "https://cdn.example.com/second-thumb.jpg",
      index: 1,
      action: "preview",
    });

    // Simulate 403 error on slide 1 -> single retry
    const slideImgs = document.querySelectorAll("[data-image-preview-image]");
    fireEvent.error(slideImgs[1]!);
    await waitFor(() =>
      expect(screen.getByTestId("extra-slot").textContent).toBe(
        "1:https://cdn.example.com/group-1-preview-fresh.jpg",
      ),
    );
    expect(groupResolve).toHaveBeenLastCalledWith({
      src: "https://cdn.example.com/group-1-preview.jpg",
      index: 1,
      action: "preview",
    });

    await act(async () => {
      fireEvent.click(downloadBtn);
    });
    expect(groupResolve).toHaveBeenLastCalledWith({
      src: "https://cdn.example.com/group-1-preview-fresh.jpg",
      index: 1,
      action: "download",
    });
    expect(groupBeforeDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://cdn.example.com/group-1-download.jpg",
      index: 1,
    });
    expect(groupOnDownload).toHaveBeenLastCalledWith({
      url: "https://cdn.example.com/group-1-download.jpg",
      index: 1,
    });
    expect(clicks).toEqual([
      "https://cdn.example.com/child-download.jpg",
      "https://cdn.example.com/group-1-download.jpg",
    ]);
  } finally {
    clickSpy.mockRestore();
  }
});

it("adapts index: 0 in previewImage service for single-image resolveUrl, beforeDownload, and onDownload", async () => {
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {});
  try {
    const resolveUrl = vi.fn<GroupResolve>(
      async ({ src, index, action }) =>
        `https://cdn.example.com/service-${index}-${action}${src === `https://cdn.example.com/service-${index}-preview.jpg` && action === "preview" ? "-fresh" : ""}.jpg`,
    );
    const beforeDownload = vi.fn<GroupGuard>(() => true);
    const onDownload = vi.fn();

    await act(async () => {
      previewImage({
        src: "https://cdn.example.com/raw.jpg",
        interaction: "desktop",
        actionsLayout: ["download"],
        resolveUrl,
        beforeDownload,
        onDownload,
      });
    });

    await waitFor(() =>
      expect(resolveUrl).toHaveBeenCalledWith({
        src: "https://cdn.example.com/raw.jpg",
        index: 0,
        action: "preview",
      }),
    );

    await waitFor(() =>
      expect(
        document
          .querySelector("[data-image-preview-image]")
          ?.getAttribute("src"),
      ).toBe("https://cdn.example.com/service-0-preview.jpg"),
    );
    fireEvent.error(document.querySelector("[data-image-preview-image]")!);
    await waitFor(() =>
      expect(resolveUrl).toHaveBeenCalledWith({
        src: "https://cdn.example.com/service-0-preview.jpg",
        index: 0,
        action: "preview",
      }),
    );

    await act(async () => {
      fireEvent.click(
        document.querySelector('[data-image-preview-action="download"]')!,
      );
    });
    expect(resolveUrl).toHaveBeenLastCalledWith({
      src: "https://cdn.example.com/service-0-preview-fresh.jpg",
      index: 0,
      action: "download",
    });

    expect(beforeDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://cdn.example.com/service-0-download.jpg",
      index: 0,
    });
    expect(onDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://cdn.example.com/service-0-download.jpg",
      index: 0,
    });
  } finally {
    clickSpy.mockRestore();
  }
});

it("retains resolved preview URLs across close/reopen without redundant resolveUrl calls while resetting 403 retry budget", async () => {
  let version = 0;
  const singleResolve = vi.fn<PreviewResolve>(async () => {
    version += 1;
    return `https://cdn.example.com/single-v${version}.jpg`;
  });

  const singleView = render(
    <ImagePreview open resolveUrl={singleResolve} />,
  );
  await waitFor(() =>
    expect(
      document
        .querySelector("[data-image-preview-image]")
        ?.getAttribute("src"),
    ).toBe("https://cdn.example.com/single-v1.jpg"),
  );
  expect(singleResolve).toHaveBeenCalledTimes(1);

  // Close and reopen with unchanged src & resolveUrl -> 0 extra resolveUrl calls
  singleView.rerender(<ImagePreview open={false} resolveUrl={singleResolve} />);
  singleView.rerender(<ImagePreview open resolveUrl={singleResolve} />);
  expect(singleResolve).toHaveBeenCalledTimes(1);
  expect(
    document.querySelector("[data-image-preview-image]")?.getAttribute("src"),
  ).toBe("https://cdn.example.com/single-v1.jpg");

  // Subsequent 403 error after reopen triggers a single retry
  fireEvent.error(document.querySelector("[data-image-preview-image]")!);
  expect(singleResolve).toHaveBeenCalledTimes(2);
  expect(singleResolve).toHaveBeenLastCalledWith({
    src: "https://cdn.example.com/single-v1.jpg",
    action: "preview",
  });
  await waitFor(() =>
    expect(
      document
        .querySelector("[data-image-preview-image]")
        ?.getAttribute("src"),
    ).toBe("https://cdn.example.com/single-v2.jpg"),
  );
  singleView.unmount();

  // ImagePreviewGroup also retains resolved slide URLs across close/reopen
  let groupVersion = 0;
  const groupResolve = vi.fn<GroupResolve>(async ({ index }) => {
    groupVersion += 1;
    return `https://cdn.example.com/group-${index}-v${groupVersion}.jpg`;
  });
  const groupView = render(
    <ImagePreviewGroup
      open
      images={["key-0", "key-1"]}
      resolveUrl={groupResolve}
    />,
  );
  await waitFor(() =>
    expect(
      document
        .querySelectorAll("[data-image-preview-image]")[0]
        ?.getAttribute("src"),
    ).toBe("https://cdn.example.com/group-0-v1.jpg"),
  );
  expect(groupResolve).toHaveBeenCalledTimes(1);

  groupView.rerender(
    <ImagePreviewGroup
      open={false}
      images={["key-0", "key-1"]}
      resolveUrl={groupResolve}
    />,
  );
  groupView.rerender(
    <ImagePreviewGroup
      open
      images={["key-0", "key-1"]}
      resolveUrl={groupResolve}
    />,
  );
  expect(groupResolve).toHaveBeenCalledTimes(1);

  fireEvent.error(
    document.querySelectorAll("[data-image-preview-image]")[0]!,
  );
  expect(groupResolve).toHaveBeenCalledTimes(2);
  expect(groupResolve).toHaveBeenLastCalledWith({
    src: "https://cdn.example.com/group-0-v1.jpg",
    index: 0,
    action: "preview",
  });
  await waitFor(() =>
    expect(
      document
        .querySelectorAll("[data-image-preview-image]")[0]
        ?.getAttribute("src"),
    ).toBe("https://cdn.example.com/group-0-v2.jpg"),
  );
});
