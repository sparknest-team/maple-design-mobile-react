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
  Upload,
  uploadProps,
  type UploadFileItem,
  type UploadPreviewEvent,
  type UploadProps,
} from "../../index";

type ResolveFn = NonNullable<UploadProps["resolveUrl"]>;
type PreviewGuard = NonNullable<UploadProps["beforePreview"]>;
type DownloadGuard = NonNullable<UploadProps["beforeDownload"]>;

afterEach(cleanup);

it("exports upload URL resolution and action guard types and runtime prop definitions", () => {
  expect(uploadProps.resolveUrl).toBe(Function);
  expect(uploadProps.beforePreview).toBe(Function);
  expect(uploadProps.beforeDownload).toBe(Function);
  expect(uploadProps.previewProps).toBe(Object);
  expect(uploadProps.isImage).toEqual([Boolean, Function]);

  const verifyTypes = (
    action: Parameters<ResolveFn>[1]["action"],
    ctx: Parameters<ResolveFn>[1],
    resolver: ResolveFn,
    urlCtx: Parameters<PreviewGuard>[1],
    beforePreview: PreviewGuard,
    beforeDownload: DownloadGuard,
    event: UploadPreviewEvent,
    isImage: UploadProps["isImage"],
    itemIsImage: UploadFileItem["isImage"],
  ) => ({
    action,
    ctx,
    resolver,
    urlCtx,
    beforePreview,
    beforeDownload,
    eventUrl: event.url,
    isImage,
    itemIsImage,
  });
  expect(typeof verifyTypes).toBe("function");
});

it("auto-resolves picture thumbnails for fileKey-only images, retries once on 403 error, and keeps controlled items pure", async () => {
  const keyOnlyPhoto: UploadFileItem = {
    uid: "photo-1",
    name: "evidence.png",
    status: "success",
    percent: 100,
  };
  const expiredPhoto: UploadFileItem = {
    uid: "photo-2",
    name: "expired.jpg",
    thumbnailUrl: "https://oss.example.com/expired-thumb.jpg",
    status: "success",
    percent: 100,
  };
  const keyOnlyDoc: UploadFileItem = {
    uid: "doc-1",
    name: "statement.pdf",
    status: "success",
    percent: 100,
  };
  const videoNoThumb: UploadFileItem = {
    uid: "vid-1",
    name: "walkthrough.mp4",
    url: "https://oss.example.com/walkthrough.mp4",
    status: "success",
    percent: 100,
  };
  const videoWithThumb: UploadFileItem = {
    uid: "vid-2",
    name: "demo.mp4",
    url: "https://oss.example.com/demo.mp4",
    thumbnailUrl: "https://oss.example.com/demo-cover.jpg",
    status: "success",
    percent: 100,
  };

  const controlledList = [
    keyOnlyPhoto,
    expiredPhoto,
    keyOnlyDoc,
    videoNoThumb,
    videoWithThumb,
  ];
  const resolveUrl = vi.fn<ResolveFn>(async (file, { action }) => {
    if (file.uid === "photo-1" && action === "thumbnail") {
      return "https://oss.example.com/signed-evidence-thumb.png";
    }
    if (file.uid === "photo-2" && action === "thumbnail") {
      return "https://oss.example.com/refreshed-thumb.jpg";
    }
    return undefined;
  });

  const view = render(
    <Upload
      listType="picture-card"
      value={controlledList}
      resolveUrl={resolveUrl}
    />,
  );

  // Only keyOnlyPhoto auto-resolves on mount; expiredPhoto uses initial thumbnailUrl; PDF and videos do not fetch thumbnails
  await waitFor(() =>
    expect(resolveUrl).toHaveBeenCalledExactlyOnceWith(keyOnlyPhoto, {
      action: "thumbnail",
    }),
  );

  const thumbs = view.container.querySelectorAll(".mp-upload__thumb");
  await waitFor(() =>
    expect(thumbs[0]!.querySelector("img")?.getAttribute("src")).toBe(
      "https://oss.example.com/signed-evidence-thumb.png",
    ),
  );
  expect(thumbs[1]!.querySelector("img")?.getAttribute("src")).toBe(
    "https://oss.example.com/expired-thumb.jpg",
  );
  expect(thumbs[2]!.querySelector("img")).toBeNull();
  expect(thumbs[3]!.querySelector("img")).toBeNull();
  expect(thumbs[4]!.querySelector("img")?.getAttribute("src")).toBe(
    "https://oss.example.com/demo-cover.jpg",
  );

  // Controlled data remains untouched
  expect(keyOnlyPhoto.url).toBeUndefined();
  expect(keyOnlyPhoto.thumbnailUrl).toBeUndefined();

  // Trigger 403 error on expiredPhoto -> single retry via resolveUrl
  fireEvent.error(thumbs[1]!.querySelector("img")!);
  expect(resolveUrl).toHaveBeenLastCalledWith(expiredPhoto, {
    action: "thumbnail",
  });
  await waitFor(() =>
    expect(thumbs[1]!.querySelector("img")?.getAttribute("src")).toBe(
      "https://oss.example.com/refreshed-thumb.jpg",
    ),
  );
  fireEvent.error(thumbs[1]!.querySelector("img")!);
  expect(resolveUrl).toHaveBeenCalledTimes(2);
});

it("shows preview/download actions based on file readiness and runs async resolveUrl + beforePreview + previewProps download pipeline", async () => {
  const downloaded: string[] = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      downloaded.push(`${this.getAttribute("download")}:${this.href}`);
    });

  try {
    const readyImageA: UploadFileItem = {
      uid: "img-a",
      name: "blueprint-a.png",
      status: "success",
      percent: 100,
    };
    const readyImageB: UploadFileItem = {
      uid: "img-b",
      name: "blueprint-b.png",
      status: "success",
      percent: 100,
    };
    const uploadingDoc: UploadFileItem = {
      uid: "up-1",
      name: "uploading.pdf",
      status: "uploading",
      percent: 45,
    };

    let releasePreview!: (allow: boolean) => void;
    let previewAttempts = 0;
    const resolveUrl = vi.fn<ResolveFn>(async (file, { action }) => {
      if (action === "preview" && file.uid === "img-a") {
        previewAttempts += 1;
        return previewAttempts >= 2
          ? `https://oss.example.com/${file.uid}-preview-fresh.png`
          : `https://oss.example.com/${file.uid}-preview.png`;
      }
      return `https://oss.example.com/${file.uid}-${action}.png`;
    });
    const beforePreview = vi.fn<PreviewGuard>(
      () =>
        new Promise<boolean>((resolve) => {
          releasePreview = resolve;
        }),
    );
    const beforeDownload = vi.fn<DownloadGuard>(() => true);
    const onPreview = vi.fn();
    const onDownload = vi.fn();

    const view = render(
      <Upload
        aria-label="Attachments"
        value={[readyImageA, readyImageB, uploadingDoc]}
        showDownloadButton
        showRemoveButton={false}
        showCancelButton={false}
        resolveUrl={resolveUrl}
        beforePreview={beforePreview}
        beforeDownload={beforeDownload}
        onPreview={onPreview}
        onDownload={onDownload}
        previewProps={{
          interaction: "desktop",
          actionsLayout: ["download"],
        }}
      />,
    );

    const rows = view.container.querySelectorAll(".mp-upload__item");
    // Ready items get Preview + Download buttons; uploading item without url gets neither
    expect(rows[0]!.querySelectorAll(".mp-upload__action")).toHaveLength(2);
    expect(rows[2]!.querySelectorAll(".mp-upload__action")).toHaveLength(0);

    const previewBtnA = rows[0]!.querySelectorAll<HTMLButtonElement>(
      ".mp-upload__action",
    )[0]!;
    fireEvent.click(previewBtnA);
    expect(
      view.getByRole("group", { name: "Attachments" }).getAttribute("aria-busy"),
    ).toBe("true");
    expect(
      view.container.querySelector(".mp-pending-feedback"),
    ).not.toBeNull();

    await waitFor(() =>
      expect(beforePreview).toHaveBeenCalledExactlyOnceWith(readyImageA, {
        url: "https://oss.example.com/img-a-preview.png",
      }),
    );
    expect(resolveUrl).toHaveBeenLastCalledWith(readyImageA, {
      action: "preview",
    });

    // Veto first preview
    await act(async () => releasePreview(false));
    expect(
      view.getByRole("group", { name: "Attachments" }).hasAttribute("aria-busy"),
    ).toBe(false);
    expect(onPreview).not.toHaveBeenCalled();
    expect(document.querySelector("[data-image-preview-stage]")).toBeNull();

    // Approve second preview
    fireEvent.click(previewBtnA);
    await waitFor(() => expect(beforePreview).toHaveBeenCalledTimes(2));
    await act(async () => releasePreview(true));
    expect(onPreview).toHaveBeenCalledOnce();
    expect(onPreview.mock.calls[0]?.[1]?.url).toBe(
      "https://oss.example.com/img-a-preview.png",
    );
    expect(
      document
        .querySelector("[data-image-preview-image]")
        ?.getAttribute("src"),
    ).toBe("https://oss.example.com/img-a-preview.png");
    expect(
      document.querySelector(".mp-image-preview__indicator")?.textContent,
    ).toBe("1 / 2");

    // 403 error on the active slide inside ImagePreviewGroup bypasses handed cache and fetches fresh preview URL
    fireEvent.error(document.querySelector("[data-image-preview-image]")!);
    await waitFor(() =>
      expect(
        document
          .querySelector("[data-image-preview-image]")
          ?.getAttribute("src"),
      ).toBe("https://oss.example.com/img-a-preview-fresh.png"),
    );
    expect(resolveUrl).toHaveBeenLastCalledWith(readyImageA, {
      action: "preview",
    });

    // Trigger built-in download inside the hosted ImagePreviewGroup toolbar
    await act(async () => {
      fireEvent.click(
        document.querySelector('[data-image-preview-action="download"]')!,
      );
    });
    expect(resolveUrl).toHaveBeenLastCalledWith(readyImageA, {
      action: "download",
    });
    expect(beforeDownload).toHaveBeenCalledExactlyOnceWith(readyImageA, {
      url: "https://oss.example.com/img-a-download.png",
    });
    expect(onDownload).toHaveBeenCalledExactlyOnceWith(readyImageA, {
      url: "https://oss.example.com/img-a-download.png",
    });
  } finally {
    clickSpy.mockRestore();
  }
});

it("locks managed list downloads against double clicks, honors beforeDownload vetoes, and emits onDownload on native links too", async () => {
  const clicks: Array<{ href: string; download: string }> = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      clicks.push({ href: this.href, download: this.download });
    });

  try {
    const docItem: UploadFileItem = {
      uid: "contract-1",
      name: "contract.pdf",
      status: "success",
      percent: 100,
    };

    let releaseDownload!: (allow: boolean) => void;
    const resolveUrl = vi.fn<ResolveFn>(
      async () => "https://oss.example.com/contract-signed.pdf",
    );
    const beforeDownload = vi.fn<DownloadGuard>(
      () =>
        new Promise<boolean>((resolve) => {
          releaseDownload = resolve;
        }),
    );
    const onDownload = vi.fn();

    const view = render(
      <Upload
        value={[docItem]}
        showDownloadButton
        showPreviewButton={false}
        showRemoveButton={false}
        resolveUrl={resolveUrl}
        beforeDownload={beforeDownload}
        onDownload={onDownload}
      />,
    );

    const button = screen.getByRole("button", { name: /下载|Download/i }) as HTMLButtonElement;
    fireEvent.click(button);
    expect(button.disabled).toBe(true);
    fireEvent.click(button);

    await waitFor(() =>
      expect(beforeDownload).toHaveBeenCalledExactlyOnceWith(docItem, {
        url: "https://oss.example.com/contract-signed.pdf",
      }),
    );
    expect(resolveUrl).toHaveBeenCalledExactlyOnceWith(docItem, {
      action: "download",
    });

    // Custom takeover returning false
    await act(async () => releaseDownload(false));
    expect(button.disabled).toBe(false);
    expect(clicks).toEqual([]);
    expect(onDownload).not.toHaveBeenCalled();

    // Approved download
    fireEvent.click(button);
    await waitFor(() => expect(beforeDownload).toHaveBeenCalledTimes(2));
    await act(async () => releaseDownload(true));
    expect(button.disabled).toBe(false);
    expect(clicks).toEqual([
      {
        href: "https://oss.example.com/contract-signed.pdf",
        download: "contract.pdf",
      },
    ]);
    expect(onDownload).toHaveBeenCalledExactlyOnceWith(docItem, {
      url: "https://oss.example.com/contract-signed.pdf",
    });

    // Native <a> download (neither resolveUrl nor beforeDownload) still fires onDownload
    onDownload.mockClear();
    const publicDoc: UploadFileItem = {
      uid: "public-1",
      name: "readme.txt",
      url: "data:text/plain,hello",
      status: "success",
      percent: 100,
    };
    view.rerender(
      <Upload
        value={[publicDoc]}
        showDownloadButton
        showPreviewButton={false}
        showRemoveButton={false}
        onDownload={onDownload}
      />,
    );
    const link = screen.getByRole("link");
    fireEvent.click(link);
    expect(onDownload).toHaveBeenCalledExactlyOnceWith(publicDoc, {
      url: "data:text/plain,hello",
    });
  } finally {
    clickSpy.mockRestore();
  }
});

it("reuses cached resolved preview URLs across close and reopen in Upload and refreshes on 403 error", async () => {
  const item: UploadFileItem = {
    uid: "cached-img",
    name: "diagram.png",
    status: "success",
    percent: 100,
  };
  let version = 0;
  const resolveUrl = vi.fn<ResolveFn>(async (_file, { action }) => {
    version += 1;
    return `https://oss.example.com/diagram-${action}-v${version}.png`;
  });

  const view = render(
    <Upload
      value={[item]}
      showRemoveButton={false}
      resolveUrl={resolveUrl}
    />,
  );

  const previewBtn = view.container.querySelector<HTMLButtonElement>(
    ".mp-upload__action",
  )!;
  await act(async () => {
    fireEvent.click(previewBtn);
  });
  await waitFor(() =>
    expect(
      document
        .querySelector("[data-image-preview-image]")
        ?.getAttribute("src"),
    ).toBe("https://oss.example.com/diagram-preview-v1.png"),
  );
  expect(resolveUrl).toHaveBeenCalledTimes(1);
  expect(resolveUrl).toHaveBeenLastCalledWith(item, {
    action: "preview",
  });

  // Close the preview viewer and reopen the same unchanged item -> 0 extra resolveUrl calls
  fireEvent.click(document.querySelector("[data-image-preview-close]")!);
  await waitFor(() =>
    expect(document.querySelector("[data-image-preview-stage]")).toBeNull(),
  );

  await act(async () => {
    fireEvent.click(previewBtn);
  });
  await waitFor(() =>
    expect(
      document
        .querySelector("[data-image-preview-image]")
        ?.getAttribute("src"),
    ).toBe("https://oss.example.com/diagram-preview-v1.png"),
  );
  expect(resolveUrl).toHaveBeenCalledTimes(1);

  // Simulate 403 expiration on the reopened preview -> triggers fresh resolveUrl call and updates cache
  fireEvent.error(document.querySelector("[data-image-preview-image]")!);
  await waitFor(() =>
    expect(
      document
        .querySelector("[data-image-preview-image]")
        ?.getAttribute("src"),
    ).toBe("https://oss.example.com/diagram-preview-v2.png"),
  );
  expect(resolveUrl).toHaveBeenCalledTimes(2);
  expect(resolveUrl).toHaveBeenLastCalledWith(item, {
    action: "preview",
  });

  // Close and reopen again -> reuses v2 with 0 extra calls
  fireEvent.click(document.querySelector("[data-image-preview-close]")!);
  await waitFor(() =>
    expect(document.querySelector("[data-image-preview-stage]")).toBeNull(),
  );
  await act(async () => {
    fireEvent.click(previewBtn);
  });
  await waitFor(() =>
    expect(
      document
        .querySelector("[data-image-preview-image]")
        ?.getAttribute("src"),
    ).toBe("https://oss.example.com/diagram-preview-v2.png"),
  );
  expect(resolveUrl).toHaveBeenCalledTimes(2);
});

it("opens non-image PDF previews in a new tab via window.open without mounting ImagePreviewGroup and sets safe target/rel on programmatic download anchors", async () => {
  const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
  const anchorAttrs: Array<{ target: string; rel: string }> = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      anchorAttrs.push({ target: this.target, rel: this.rel });
    });

  try {
    const pdfItem: UploadFileItem = {
      uid: "pdf-1",
      name: "invoice.pdf",
      status: "success",
      percent: 100,
    };
    let calls = 0;
    const resolveUrl = vi.fn<ResolveFn>(async (_file, { action }) => {
      calls += 1;
      return `https://oss.example.com/invoice-${action}-${calls}.pdf`;
    });

    const view = render(
      <Upload
        value={[pdfItem]}
        showDownloadButton
        showRemoveButton={false}
        resolveUrl={resolveUrl}
      />,
    );

    const actions = view.container.querySelectorAll<HTMLButtonElement>(
      ".mp-upload__action",
    );
    // Preview non-image PDF -> resolves fresh and calls window.open without mounting ImagePreviewGroup
    await act(async () => {
      fireEvent.click(actions[0]!);
    });
    expect(resolveUrl).toHaveBeenCalledExactlyOnceWith(pdfItem, {
      action: "preview",
    });
    expect(openSpy).toHaveBeenCalledExactlyOnceWith(
      "https://oss.example.com/invoice-preview-1.pdf",
      "_blank",
      "noopener,noreferrer",
    );
    expect(document.querySelector("[data-image-preview-image]")).toBeNull();

    // Non-image PDF preview URLs are not cached in resolvedPreviewsRef
    await act(async () => {
      fireEvent.click(actions[0]!);
    });
    expect(resolveUrl).toHaveBeenCalledTimes(2);
    expect(openSpy).toHaveBeenLastCalledWith(
      "https://oss.example.com/invoice-preview-2.pdf",
      "_blank",
      "noopener,noreferrer",
    );

    // Programmatic download anchor carries target="_blank" and rel="noopener noreferrer"
    await act(async () => {
      fireEvent.click(actions[1]!);
    });
    expect(anchorAttrs).toEqual([
      { target: "_blank", rel: "noopener noreferrer" },
    ]);
  } finally {
    openSpy.mockRestore();
    clickSpy.mockRestore();
  }
});

it("probes extensionless ID-only items as images in picture-card and picture modes, opens ImagePreviewGroup, and falls back to file placeholder on terminal thumbnail error", async () => {
  const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
  try {
    const idCardFront: UploadFileItem = {
      uid: "id-1",
      status: "success",
      percent: 100,
    };
    const binaryStream: UploadFileItem = {
      uid: "id-2",
      name: "归档凭证",
      status: "success",
      percent: 100,
    };
    const resolveUrl = vi.fn<ResolveFn>(
      async (file, { action }) =>
        `https://api.example.com/stream?id=${file.uid}&action=${action}`,
    );

    const view = render(
      <Upload
        listType="picture-card"
        value={[idCardFront, binaryStream]}
        showRemoveButton={false}
        resolveUrl={resolveUrl}
      />,
    );

    // Both extensionless items probe thumbnail URLs in picture-card mode (domain TLD .com is never misclassified as file extension)
    await waitFor(() => expect(resolveUrl).toHaveBeenCalledTimes(2));
    const thumbs = view.container.querySelectorAll(".mp-upload__thumb");
    await waitFor(() => {
      expect(thumbs[0]!.querySelector("img")?.getAttribute("src")).toBe(
        "https://api.example.com/stream?id=id-1&action=thumbnail",
      );
      expect(thumbs[1]!.querySelector("img")?.getAttribute("src")).toBe(
        "https://api.example.com/stream?id=id-2&action=thumbnail",
      );
    });

    // Clicking preview on valid extensionless stream opens ImagePreviewGroup
    await act(async () => {
      fireEvent.click(thumbs[0]!);
    });
    await waitFor(() =>
      expect(
        document
          .querySelector("[data-image-preview-image]")
          ?.getAttribute("src"),
      ).toBe("https://api.example.com/stream?id=id-1&action=preview"),
    );
    fireEvent.click(document.querySelector("[data-image-preview-close]")!);
    await waitFor(() =>
      expect(document.querySelector("[data-image-preview-stage]")).toBeNull(),
    );

    // Terminal thumbnail error on id-2 (single retry returns identical failing stream URL) falls back to <span> placeholder
    fireEvent.error(thumbs[1]!.querySelector("img")!);
    await waitFor(() => {
      expect(thumbs[1]!.querySelector("img")).toBeNull();
      expect(thumbs[1]!.querySelector("span")?.textContent).toBe("归");
    });

    // Previewing id-2 after terminal thumbnail failure routes to window.open instead of ImagePreviewGroup
    await act(async () => {
      fireEvent.click(thumbs[1]!);
    });
    expect(openSpy).toHaveBeenCalledExactlyOnceWith(
      "https://api.example.com/stream?id=id-2&action=preview",
      "_blank",
      "noopener,noreferrer",
    );
    expect(document.querySelector("[data-image-preview-image]")).toBeNull();

    // Also works in listType="picture"
    const singleId: UploadFileItem = {
      uid: "pic-id-1",
      status: "success",
      percent: 100,
    };
    view.rerender(
      <Upload
        listType="picture"
        value={[singleId]}
        showRemoveButton={false}
        resolveUrl={resolveUrl}
      />,
    );
    await waitFor(() =>
      expect(
        view.container
          .querySelector(".mp-upload__thumb img")
          ?.getAttribute("src"),
      ).toBe("https://api.example.com/stream?id=pic-id-1&action=thumbnail"),
    );
  } finally {
    openSpy.mockRestore();
  }
});

it("honors item-level file.isImage over component-level isImage boolean/predicate and built-in extension inference", async () => {
  const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
  try {
    const streamImg: UploadFileItem = {
      uid: "img-stream-1",
      name: "身份证正面",
      status: "success",
      percent: 100,
    };
    const forcedDoc: UploadFileItem = {
      uid: "img-forced-doc",
      name: "scan.png",
      isImage: false,
      status: "success",
      percent: 100,
    };
    const forcedImg: UploadFileItem = {
      uid: "doc-forced-img",
      name: "raw-photo.bin",
      isImage: true,
      status: "success",
      percent: 100,
    };
    const normalStreamDoc: UploadFileItem = {
      uid: "doc-stream-2",
      name: "申请表",
      status: "success",
      percent: 100,
    };

    const resolveUrl = vi.fn<ResolveFn>(
      async (file, { action }) =>
        `https://files.example.cn/download/${file.uid}?intent=${action}`,
    );

    // 1. listType="text" with isImage={true} routes extensionless stream to ImagePreviewGroup, while file.isImage=false overrides to window.open
    const view = render(
      <Upload
        listType="text"
        isImage={true}
        value={[streamImg, forcedDoc]}
        showRemoveButton={false}
        resolveUrl={resolveUrl}
      />,
    );

    const textActions = view.container.querySelectorAll<HTMLButtonElement>(
      ".mp-upload__action",
    );
    await act(async () => {
      fireEvent.click(textActions[0]!);
    });
    await waitFor(() =>
      expect(
        document
          .querySelector("[data-image-preview-image]")
          ?.getAttribute("src"),
      ).toBe(
        "https://files.example.cn/download/img-stream-1?intent=preview",
      ),
    );
    // Gallery only contains streamImg (1 / 1) because forcedDoc has file.isImage: false
    expect(
      document.querySelector(".mp-image-preview__indicator"),
    ).toBeNull();
    fireEvent.click(document.querySelector("[data-image-preview-close]")!);
    await waitFor(() =>
      expect(document.querySelector("[data-image-preview-stage]")).toBeNull(),
    );

    await act(async () => {
      fireEvent.click(textActions[1]!);
    });
    expect(openSpy).toHaveBeenCalledExactlyOnceWith(
      "https://files.example.cn/download/img-forced-doc?intent=preview",
      "_blank",
      "noopener,noreferrer",
    );

    // 2. Predicate isImage={(file) => file.uid.startsWith("img-")} in picture-card mode + file.isImage overrides
    resolveUrl.mockClear();
    view.rerender(
      <Upload
        listType="picture-card"
        isImage={(file) => file.uid.startsWith("img-")}
        value={[streamImg, forcedDoc, forcedImg, normalStreamDoc]}
        showRemoveButton={false}
        resolveUrl={resolveUrl}
      />,
    );

    // Only streamImg (predicate true) and forcedImg (file.isImage: true) resolve thumbnails; forcedDoc (file.isImage: false) and normalStreamDoc (predicate false) do not
    await waitFor(() => expect(resolveUrl).toHaveBeenCalledTimes(2));
    expect(
      resolveUrl.mock.calls.map(([f]) => f.uid).sort(),
    ).toEqual(["doc-forced-img", "img-stream-1"]);

    const thumbs = view.container.querySelectorAll(".mp-upload__thumb");
    await waitFor(() => {
      expect(thumbs[0]!.querySelector("img")).not.toBeNull();
      expect(thumbs[1]!.querySelector("img")).toBeNull();
      expect(thumbs[2]!.querySelector("img")).not.toBeNull();
      expect(thumbs[3]!.querySelector("img")).toBeNull();
    });
  } finally {
    openSpy.mockRestore();
  }
});
