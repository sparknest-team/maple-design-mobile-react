import { act, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  Image,
  ImagePreviewFn,
  imagePreview,
  previewImage,
  type ImagePreviewExpose,
} from "../index";
afterEach(async () => {
  previewImage.resetDefaultOptions();
  await act(async () => previewImage.close());
});
it("accepts immediate commands, applies defaults, honors per-call sources and ignores replaced handles", async () => {
  const closed = vi.fn();
  expect(Image.preview).toBe(ImagePreviewFn);
  expect(imagePreview).toBe(previewImage);
  previewImage.setDefaultOptions({
    images: ["default", "other"],
    defaultValue: 2,
    onClosed: closed,
  });
  let first: ImagePreviewExpose | undefined;
  await act(async () => {
    first = Image.preview({
      src: "single",
      previewedImgProps: { alt: "Single" },
    });
    first?.zoomIn();
  });
  expect(screen.getByAltText("Single").style.transform).toContain("scale(1.5)");
  let group: ImagePreviewExpose | undefined;
  await act(async () => {
    group = previewImage({});
  });
  expect(closed).toHaveBeenCalledOnce();
  expect(screen.getByText("2 / 2")).toBeTruthy();
  await act(async () => {
    first?.close();
    group?.prev();
  });
  expect(screen.getByText("1 / 2")).toBeTruthy();
  await act(async () => group?.close());
  expect(closed).toHaveBeenCalledTimes(2);
  expect(document.querySelector("[data-image-preview-stage]")).toBeNull();
});
it("preserves the replacement opened by the old preview's onClosed callback", async () => {
  await act(async () => {
    previewImage({
      src: "old",
      onClosed: () => {
        previewImage("latest");
      },
    });
  });
  await act(async () => {
    expect(previewImage("superseded")).toBeUndefined();
  });
  expect(screen.getByAltText("latest")).toBeTruthy();
  expect(document.querySelectorAll("[data-image-preview-stage]")).toHaveLength(
    1,
  );
});

it("forwards the model callback before change through the preview service", async () => {
  const report = vi.fn();
  let handle: ImagePreviewExpose | undefined;
  await act(async () => {
    handle = previewImage({
      images: ["a", "b", "c"],
      defaultValue: 2,
      onValueChange: (value) => report("value", value),
      onChange: (value, previous) => report("change", value, previous),
    });
  });
  await act(async () => handle?.next());
  expect(report.mock.calls).toEqual([["value", 3], ["change", 3, 2]]);
  expect(screen.getByText("3 / 3")).toBeTruthy();
});
