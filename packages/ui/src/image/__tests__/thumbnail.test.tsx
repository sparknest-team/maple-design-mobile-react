import { createRef } from "react";
import {
  cleanup,
  createEvent,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { ImageThumbnail, type ImageInstance } from "../ImageThumbnail";
import {
  ImagePreviewAction,
  ImagePreviewToolbar,
} from "../ImagePreviewToolbar";
afterEach(cleanup);
it("retries a failed source once, recovers on replacement and ignores late events from a replaced request", () => {
  const errors = vi.fn(),
    loaded = vi.fn();
  const view = (src: string) => (
    <ImageThumbnail
      src={src}
      fallbackSrc="b"
      description="book"
      onLoad={loaded}
      onError={errors}
      error="unavailable"
      placeholder="waiting"
    />
  );
  const { rerender } = render(view("a"));
  const original = screen.getByRole("img");
  fireEvent.error(original);
  const fallback = screen.getByRole("img");
  expect(fallback.getAttribute("src")).toBe("b");
  fireEvent.error(fallback);
  expect(screen.getByText("unavailable")).toBeTruthy();
  expect(errors).toHaveBeenCalledTimes(2);
  rerender(view("c"));
  fireEvent.load(fallback);
  expect(screen.getByText("waiting")).toBeTruthy();
  fireEvent.load(screen.getByRole("img"));
  expect(screen.queryByText("waiting")).toBeNull();
  expect(loaded).toHaveBeenCalledOnce();
});
it("assigns native names, styles, footer and image attributes to their semantic targets", () => {
  const props = {
    src: "/a",
    description: "caption",
    alt: "",
    title: "Title",
    lazy: true,
    imgProps: {
      "aria-label": "custom",
      className: "native",
      style: { opacity: 0.5 },
    },
    className: "wrapper",
    width: "24",
    height: "2rem",
    radius: 4,
    footerClass: "footer",
    footerPosition: "outer" as const,
    objectFit: "contain" as const,
    extra: <strong>credit</strong>,
    onPreviewRequest: () => {},
  };
  const { container, rerender } = render(<ImageThumbnail {...props} />);
  const img = screen.getByRole("button", { name: "custom" });
  expect(img.getAttribute("alt")).toBe("");
  expect(img.getAttribute("loading")).toBe("lazy");
  expect(img.style.objectFit).toBe("contain");
  expect(img.classList.contains("native")).toBe(true);
  expect(container.querySelector<HTMLElement>(".wrapper")?.style.width).toBe(
    "24px",
  );
  expect(screen.queryByText("credit")).toBeNull();
  fireEvent.load(img);
  expect(
    container.querySelector(".wrapper > .footer strong")?.textContent,
  ).toBe("credit");
  rerender(<ImageThumbnail {...props} src="other" hideFooter="never" />);
  expect(screen.getByText("credit")).toBeTruthy();
});
it("opens once for Enter or a focused Space release, and cancels held keys on blur or loss of preview eligibility", () => {
  const request = vi.fn(),
    ref = createRef<ImageInstance>();
  const view = (disabled = false) => (
    <ImageThumbnail
      src="a"
      alt="shelf"
      ref={ref}
      previewDisabled={disabled}
      onPreviewRequest={request}
    />
  );
  const { rerender } = render(view());
  const image = screen.getByRole("button");
  expect(image.getAttribute("aria-label")).toContain("shelf");
  image.focus();
  fireEvent.keyDown(image, { key: "Enter" });
  fireEvent.keyDown(image, { key: "Enter", repeat: true });
  fireEvent.keyDown(image, { key: " " });
  fireEvent.blur(image);
  fireEvent.keyUp(image, { key: " " });
  expect(request).toHaveBeenCalledTimes(1);
  fireEvent.keyDown(image, { key: " " });
  fireEvent.keyUp(image, { key: " " });
  ref.current?.showPreview();
  expect(request).toHaveBeenCalledTimes(3);
  fireEvent.keyDown(image, { key: " " });
  rerender(view(true));
  fireEvent.keyUp(image, { key: " " });
  ref.current?.showPreview();
  expect(request).toHaveBeenCalledTimes(3);
  expect(screen.queryByRole("button")).toBeNull();
});
it("keeps an externally labelled image name, handles explicit placeholder and empty fallback, and renders lazy markup on the server", () => {
  const html = renderToString(
    <ImageThumbnail
      src="a"
      onPreviewRequest={() => {}}
      aria-labelledby="title"
      loadDescription="loading text"
      lazy
      showLoader
      placeholder={<span>skeleton</span>}
    />,
  );
  expect(html).toContain('aria-labelledby="title"');
  expect(html).not.toContain("aria-label=");
  expect(html).toContain("skeleton");
  expect(html).toContain('alt="loading text"');
  expect(html).toContain('loading="lazy"');
  render(
    <ImageThumbnail
      src="a"
      fallbackSrc="a"
      onPreviewRequest={() => {}}
      error="failed"
    />,
  );
  fireEvent.error(screen.getByRole("button"));
  expect(screen.getByText("failed")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
});
it("renders configured preview actions once, in order, keeping custom labels and native disabled behavior", () => {
  const click = vi.fn();
  render(
    <ImagePreviewToolbar
      layout={["zoomOut", "zoomIn", "zoomIn"]}
      actions={[
        { key: "zoomIn", name: "increase", content: "+", onClick: click },
        {
          key: "zoomOut",
          name: "decrease",
          content: "-",
          disabled: true,
          onClick: click,
        },
      ]}
    >
      <ImagePreviewAction name="custom action" aria-label="custom label">
        !
      </ImagePreviewAction>
    </ImagePreviewToolbar>,
  );
  const buttons = screen.getAllByRole("button");
  expect(buttons.map((x) => x.getAttribute("aria-label"))).toEqual([
    "decrease",
    "increase",
    "custom label",
  ]);
  fireEvent.click(buttons[0]);
  fireEvent.click(buttons[1]);
  expect(click).toHaveBeenCalledOnce();
  const down = createEvent.mouseDown(buttons[1]);
  fireEvent(buttons[1], down);
  expect(down.defaultPrevented).toBe(true);
  expect(buttons[1].hasAttribute("data-image-preview-interactive")).toBe(true);
});

it("keeps a configured action disabled until explicitly enabled", () => {
  ImagePreviewAction.setPropsDefaults({name: "Zoom", disabled: true});
  onTestFinished(() => ImagePreviewAction.setPropsDefaults({name: undefined, disabled: undefined}));
  const click = vi.fn();
  const view = render(<ImagePreviewAction onClick={click}/>);
  const button = screen.getByRole("button", {name: "Zoom"}) as HTMLButtonElement;
  expect(button.disabled).toBe(true);
  fireEvent.click(button);
  expect(click).not.toHaveBeenCalled();
  view.rerender(<ImagePreviewAction aria-label="Zoom in" disabled={false} onClick={click}/>);
  expect(screen.getByRole("button", {name: "Zoom in"})).toBe(button);
  expect(button.title).toBe("Zoom");
  fireEvent.click(button);
  expect(click).toHaveBeenCalledOnce();
});

it("activates a focused thumbnail on Space release inside a shadow root", () => {
  const request = vi.fn();
  const host = document.createElement("div");
  document.body.append(host);
  onTestFinished(() => host.remove());
  const shadow = host.attachShadow({ mode: "open" });
  const container = document.createElement("div");
  shadow.append(container);
  const view = render(<ImageThumbnail src="map.png" alt="Trail map" onPreviewRequest={request} />, { container });
  const image = view.getByRole("button");
  image.focus();
  expect(document.activeElement).toBe(host);
  expect(shadow.activeElement).toBe(image);
  fireEvent.keyDown(image, { key: " " });
  expect(request).not.toHaveBeenCalled();
  fireEvent.keyUp(image, { key: " " });
  expect(request).toHaveBeenCalledOnce();
});
