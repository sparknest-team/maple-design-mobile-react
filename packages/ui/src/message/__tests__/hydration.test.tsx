import { act, StrictMode } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import Message from "..";

it("hydrates an already open inline message without replacing its action or replaying its entrance", async () => {
  const events: string[] = [];
  const element = (open: boolean) => <StrictMode><Message.Component open={open} overlay popupContainer={false}
    duration={0} action={<input aria-label="Reply" />} onOpen={() => events.push("open")}
    onOpened={() => events.push("opened")} onClose={() => events.push("close")}
    onClosed={() => events.push("closed")} /></StrictMode>;
  const container = document.createElement("div");
  container.innerHTML = renderToString(element(true));
  container.dir = "rtl";
  document.body.append(container);
  const alert = container.querySelector("[role=alert]")!;
  expect(alert.closest("[dir]")).toBe(container);
  const draft = container.querySelector("input")!;
  const recover = vi.fn();
  let root: Root | undefined;
  try {
    draft.value = "unsent";
    draft.focus();
    await act(async () => { root = hydrateRoot(container, element(true), { onRecoverableError: recover }); });
    expect(container.querySelector("input")).toBe(draft);
    expect(document.activeElement).toBe(draft);
    expect(alert.closest("[dir]")?.getAttribute("dir")).toBe("rtl");
    await act(async () => { container.dir = "ltr"; });
    expect(alert.closest("[dir]")?.getAttribute("dir")).toBe("ltr");
    expect(draft.value).toBe("unsent");
    expect(events).toEqual(["open", "opened"]);
    await act(async () => root!.render(element(false)));
    await act(async () => root!.render(element(true)));
    expect(events).toEqual(["open", "opened", "close", "closed", "open", "opened"]);
    expect(recover).not.toHaveBeenCalled();
  } finally {
    await act(async () => root?.unmount());
    container.remove();
  }
});
