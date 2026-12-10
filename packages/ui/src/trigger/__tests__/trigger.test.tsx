import { createPortal } from "react-dom";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Trigger, type TriggerInstance } from "../index";
import { calculatePopupPosition } from "../position";

afterEach(cleanup);

it.each([
  [16, "bottom-start", 210, "60px"],
  [185, "top-start", 181, "0px"],
] as const)("fits a scrollable popup next to an input at y=%s", (scrollTop, placement, availableHeight, top) => {
  const position = calculatePopupPosition("bottom-start",
    { scrollTop, scrollLeft: 8, width: 280, height: 40 },
    { scrollTop: 0, scrollLeft: 0, width: 288, height: 238 },
    { view: { innerHeight: 270, innerWidth: 320 } as Window, strategy: "absolute", distance: 4,
      origin: { left: 0, top: 0 }, scaleX: 1, scaleY: 1, autoFitPosition: true,
      keepVerticalAnchor: true, fitPopupHeight: true });
  expect(position.placement).toBe(placement);
  expect(position.availableHeight).toBe(availableHeight);
  expect(position.style.top).toBe(top);
});

it.each([false, true])("uses the latest request for same-batch imperative open and close (initially %s)", initial => {
  const ref = createRef<TriggerInstance>(), changes = vi.fn();
  render(<Trigger ref={ref} defaultOpen={initial} unmountOnClose content="Entries" onOpenChange={changes}>
    <button>Files</button>
  </Trigger>);
  act(() => {
    if (initial) {
      ref.current!.close();
      ref.current!.open();
    } else {
      ref.current!.open();
      ref.current!.close();
    }
  });
  expect(changes.mock.calls).toEqual([[!initial], [initial]]);
  expect(Boolean(screen.queryByText("Entries"))).toBe(initial);
});

it("toggles twice when the reference is clicked twice in the same batch", () => {
  const changes = vi.fn();
  render(<Trigger trigger="click" closeOnClickReference unmountOnClose content="Entries"
    onOpenChange={changes}><button>Files</button></Trigger>);
  const reference = screen.getByRole("button", { name: "Files" });
  act(() => { reference.click(); reference.click(); });
  expect(changes.mock.calls).toEqual([[true], [false]]);
  expect(screen.queryByText("Entries")).toBeNull();
});

it("cancels a delayed hover open when told to close imperatively", () => {
  vi.useFakeTimers();
  try {
    const ref = createRef<TriggerInstance>(), changes = vi.fn();
    render(<Trigger ref={ref} trigger="hover" mouseEnterDelay={100} content="Entries"
      onOpenChange={changes}><button>Files</button></Trigger>);
    fireEvent.mouseEnter(screen.getByRole("button", { name: "Files" }));
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    act(() => ref.current!.close());
    act(() => vi.advanceTimersByTime(150));
    expect(changes).not.toHaveBeenCalled();
    expect(screen.queryByText("Entries")).toBeNull();
  } finally { vi.useRealTimers(); }
});

it("renders initial inline content on the server, retaining or unmounting per contract", () => {
  const tree = (open: boolean, unmountOnClose: boolean) => <Trigger open={open} popupContainer={false}
    unmountOnClose={unmountOnClose} content="Server panel" openedClass="expanded"><button className="initial">Open</button></Trigger>;
  expect(renderToString(tree(true, true))).toContain("Server panel");
  expect(renderToString(tree(true, true))).toContain('class="initial expanded"');
  expect(renderToString(tree(false, true))).not.toContain("Server panel");
  expect(renderToString(tree(false, false))).toContain("Server panel");
});

it("exposes the reference and manual controls without adding popup semantics", () => {
  const api = createRef<TriggerInstance>();
  render(<Trigger ref={api} trigger="manual" openedClass="expanded" content={<button>Panel</button>}>
    <button className="reference">Open</button></Trigger>);
  const button = screen.getByRole("button", {name:"Open"});
  fireEvent.click(button);
  expect(screen.queryByText("Panel")).toBeNull();
  act(() => api.current!.open());
  expect(api.current!.getReference()).toBe(button);
  expect(api.current!.isTopLayer()).toBe(true);
  expect(button.className).toBe("reference expanded");
  expect(button.hasAttribute("aria-expanded")).toBe(false);
  screen.getByRole("button",{name:"Panel"}).focus();
  act(() => api.current!.focusReference());
  expect(document.activeElement).toBe(button);
  act(() => api.current!.close());
  expect(button.className).toBe("reference");
  expect(screen.queryByText("Panel")).toBeNull();
});

it("dispatches an outside click to the top layer only, including keyboard-generated clicks", () => {
  const first = vi.fn(), second = vi.fn();
  render(<><Trigger defaultOpen onClickOutside={first} content="One"><button>A</button></Trigger>
    <Trigger defaultOpen onClickOutside={second} content="Two"><button>B</button></Trigger></>);
  fireEvent.pointerDown(document.body);
  expect(second).not.toHaveBeenCalled();
  fireEvent.click(document.body, {detail:0});
  expect(second).toHaveBeenCalledOnce();
  expect(first).not.toHaveBeenCalled();
  expect(screen.queryByText("Two")).toBeNull();
  expect(screen.getByText("One")).toBeTruthy();
  fireEvent.click(document.body);
  expect(first).toHaveBeenCalledOnce();
});

it("closes on cumulative scrolling of a reference ancestor and ignores unrelated scrolls", () => {
  render(<div data-testid="scroll" style={{ overflow: "auto" }}>
    <Trigger defaultOpen scrollToClose scrollToCloseDistance={20} content="Floating content"><button>Show</button></Trigger>
    <div data-testid="other" style={{overflow:"auto"}} />
  </div>);
  const scroll = screen.getByTestId("scroll"), other = screen.getByTestId("other");
  other.scrollTop = 100;
  fireEvent.scroll(other);
  scroll.scrollTop = 12;
  fireEvent.scroll(scroll);
  expect(screen.getByText("Floating content")).toBeTruthy();
  scroll.scrollTop = 20;
  fireEvent.scroll(scroll);
  expect(screen.queryByText("Floating content")).toBeNull();
});

it.each(["Enter", " ", "ArrowDown", "ArrowUp", "click"])("switches to an open peer menu on %s", key => {
  const outside = vi.fn();
  render(<>
    <Trigger defaultOpen content="Previous menu" onClickOutside={outside}><button>Previous</button></Trigger>
    <Trigger defaultOpen trigger="hover" popupStyle={{ zIndex: 90000 }} content={<button>Menu action</button>}>
      <button aria-haspopup="menu">Next menu</button>
    </Trigger>
  </>);
  const next = screen.getByRole("button", { name: "Next menu" });
  fireEvent.click(screen.getByText("Menu action"));
  fireEvent.keyDown(next, { key: "Enter", isComposing: true });
  expect(screen.getByText("Previous menu")).toBeTruthy();
  const allowed = key === "click" ? fireEvent.click(next) : fireEvent.keyDown(next, { key });
  expect(allowed).toBe(true);
  expect(screen.queryByText("Previous menu")).toBeNull();
  expect(screen.getByText("Menu action")).toBeTruthy();
  expect(outside).toHaveBeenCalledTimes(key === "click" ? 1 : 0);
});

it("only dismisses from within the panel when Escape comes from the portal document", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const owner = frame.contentDocument!;
    const view = render(<Trigger defaultOpen popupContainer={owner.body} content={<button>Panel</button>}>
      <button>Open</button>
    </Trigger>);
    fireEvent.keyDown(owner.body, { key: "Escape" });
    const action = owner.querySelector("button")!;
    expect(action.textContent).toBe("Panel");
    action.focus();
    fireEvent.keyDown(action, { key: "Escape" });
    expect(owner.querySelector("button")).toBeNull();
    expect(document.activeElement).toBe(view.getByText("Open"));
  } finally {
    frame.remove();
  }
});

it("switches from an open nested menu to a closed peer without intercepting editable controls", () => {
  const change = vi.fn();
  const tree = (dismiss: boolean) => <>
    <Trigger defaultOpen clickOutsideToClose={dismiss} onOpenChange={change}
      content={<Trigger defaultOpen content="Nested menu"><button>Nested reference</button></Trigger>}>
      <button>First menu</button>
    </Trigger>
    <Trigger trigger="manual" content="Peer menu"><div aria-haspopup="menu" tabIndex={0}>
      Peer reference<input aria-label="Filter" />
    </div></Trigger>
    <button aria-haspopup="menu">Unrelated reference</button>
  </>;
  const view = render(tree(false));
  const peer = screen.getByText("Peer reference");
  fireEvent.keyDown(peer, { key: "ArrowDown" });
  view.rerender(tree(true));
  fireEvent.keyDown(screen.getByRole("textbox"), { key: "ArrowDown" });
  fireEvent.keyDown(screen.getByText("Unrelated reference"), { key: "ArrowUp" });
  expect(screen.getByText("Nested menu")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(peer, { key: "ArrowDown" });
  expect(change.mock.calls).toEqual([[false]]);
  expect(screen.queryByText("Nested menu")).toBeNull();
});

it("repositions an open context menu on another right-click and closes it on a normal click", () => {
  const change = vi.fn();
  render(<Trigger trigger="contextMenu" alignPoint placement="bottom-start" strategy="fixed"
    autoFitPosition={false} popupOffset={0} closeOnClickReference={false} content="Actions" onOpenChange={change}>
    <button>Files</button>
  </Trigger>);
  const reference = screen.getByRole("button", { name: "Files" });
  const menu = (x: number, y: number) => fireEvent.contextMenu(reference, { clientX: x, clientY: y });
  expect(menu(140, 160)).toBe(false);
  const panel = screen.getByText("Actions").closest<HTMLElement>(".mp-trigger")!;
  expect([panel.style.left, panel.style.top]).toEqual(["140px", "160px"]);
  fireEvent.mouseMove(reference, { clientX: 240, clientY: 260 });
  expect([panel.style.left, panel.style.top]).toEqual(["140px", "160px"]);
  expect(menu(440, 460)).toBe(false);
  expect([panel.style.left, panel.style.top]).toEqual(["440px", "460px"]);
  expect(change.mock.calls).toEqual([[true]]);
  fireEvent.click(reference);
  expect(change.mock.calls).toEqual([[true], [false]]);
  expect(screen.queryByText("Actions")).toBeNull();
});

it("keeps the reference anchor with alignPoint off and leaves the native context menu enabled when disabled", () => {
  const tree = (disabled: boolean, alignPoint: boolean) =>
    <Trigger trigger={["contextMenu", "click"]} disabled={disabled} alignPoint={alignPoint}
      placement="bottom-start" strategy="fixed" autoFitPosition={false} popupOffset={0}
      closeOnClickReference={false} content="Actions"><button>Files</button></Trigger>;
  const view = render(tree(true, false));
  const reference = screen.getByRole("button", { name: "Files" });
  vi.spyOn(reference, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 30, 80, 30));
  expect(fireEvent.contextMenu(reference)).toBe(true);
  expect(screen.queryByText("Actions")).toBeNull();
  view.rerender(tree(false, false));
  fireEvent.contextMenu(reference, { clientX: 400, clientY: 420 });
  const panel = screen.getByText("Actions").closest<HTMLElement>(".mp-trigger")!;
  expect([panel.style.left, panel.style.top]).toEqual(["20px", "60px"]);
  view.rerender(tree(false, true));
  fireEvent.click(reference, { clientX: 500, clientY: 520 });
  fireEvent(window, new Event("resize"));
  expect([panel.style.left, panel.style.top]).toEqual(["20px", "60px"]);
  expect(screen.getByText("Actions")).toBeTruthy();
});

it("closes an uncontrolled popup on disable and keeps it closed when re-enabled", () => {
  const changes = vi.fn();
  const tree = (disabled: boolean) => <Trigger disabled={disabled} defaultOpen
    onOpenChange={changes} content="Actions"><button>Files</button></Trigger>;
  const view = render(tree(false));
  expect(screen.getByText("Actions")).toBeTruthy();
  view.rerender(tree(true));
  expect(changes).toHaveBeenCalledExactlyOnceWith(false);
  view.rerender(tree(false));
  expect(screen.queryByText("Actions")).toBeNull();
  expect(changes).toHaveBeenCalledExactlyOnceWith(false);
});

it("requests closure once for a controlled popup when it becomes disabled", () => {
  const changes = vi.fn();
  const tree = (disabled: boolean, open: boolean) => <Trigger disabled={disabled} open={open}
    onOpenChange={changes} content="Actions"><button>Files</button></Trigger>;
  const view = render(tree(false, true));
  view.rerender(tree(true, true));
  view.rerender(tree(true, true));
  expect(changes).toHaveBeenCalledExactlyOnceWith(false);
  view.rerender(tree(true, false));
  view.rerender(tree(false, false));
  expect(screen.queryByText("Actions")).toBeNull();
  expect(changes).toHaveBeenCalledExactlyOnceWith(false);
});

it("lets an imperative close clear a pending open while disabled", () => {
  const ref = createRef<TriggerInstance>(), changes = vi.fn();
  const tree = (disabled: boolean) => <Trigger ref={ref} disabled={disabled} defaultOpen
    onOpenChange={changes} content="Actions"><button>Files</button></Trigger>;
  const view = render(tree(true));
  act(() => ref.current!.close());
  expect(changes).toHaveBeenCalledExactlyOnceWith(false);
  act(() => ref.current!.open());
  view.rerender(tree(false));
  expect(screen.queryByText("Actions")).toBeNull();
  expect(changes).toHaveBeenCalledExactlyOnceWith(false);
});

it("exposes the resolved placement after flipping and updates the arrow when enabled", () => {
  let y = 2;
  const original = HTMLElement.prototype.getBoundingClientRect;
  const rect = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.tagName === "BUTTON") return new DOMRect(100, y, 60, 20);
    if (this.classList.contains("placed")) return new DOMRect(100, 0, 90, 40);
    return original.call(this);
  });
  try {
    const tree = (arrow: boolean) => <Trigger open placement="top-start" dir="rtl" strategy="fixed" autoFitTransformOrigin showArrow={arrow}
      popupClass="placed" popupContainer={false} content="Panel"><button>Anchor</button></Trigger>;
    const server = document.createElement("div");
    server.innerHTML = renderToString(tree(false));
    expect(server.querySelector(".placed")!.getAttribute("trigger-placement")).toBe("top-start");
    const view = render(tree(false));
    const panel = screen.getByText("Panel").closest<HTMLElement>(".placed")!;
    expect(panel.getAttribute("trigger-placement")).toBe("bottom-start");
    expect(panel.classList.contains("mp-trigger--placement-bottom-start")).toBe(true);
    view.rerender(tree(true));
    const arrow = panel.querySelector<HTMLElement>(".mp-trigger__arrow")!;
    expect(arrow.style.top).toBe("0px");
    y = 200;
    fireEvent(window, new Event("resize"));
    expect(panel.dataset.placement).toBe("top-start");
    expect(panel.getAttribute("trigger-placement")).toBe("top-start");
    expect(panel.classList.contains("mp-trigger--placement-bottom-start")).toBe(false);
    expect(panel.querySelector<HTMLElement>(".mp-trigger__popup-wrapper")!.style.transformOrigin).toBe("100% 100%");
    expect(arrow.style.bottom).toBe("0px");
    expect(arrow.style.top).toBe("");
  } finally { rect.mockRestore(); }
});

it("keeps a focused combobox visible when neither vertical placement fits", () => {
  const original = HTMLElement.prototype.getBoundingClientRect;
  const rect = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.classList.contains("combo-anchor")) return new DOMRect(60, 140, 120, 30);
    if (this.classList.contains("large-panel")) return new DOMRect(0, 0, 180, window.innerHeight + 100);
    return original.call(this);
  });
  try {
    render(<Trigger open trigger="manual" placement="bottom" strategy="fixed" popupOffset={0}
      popupClass="large-panel" content="Choices"><div className="combo-anchor"><input role="combobox"/></div></Trigger>);
    const box = screen.getByRole("combobox");
    const panel = screen.getByText("Choices").closest<HTMLElement>(".large-panel")!;
    expect(panel.style.top).toBe("0px");
    act(() => box.focus());
    fireEvent(window, new Event("resize"));
    expect(panel.style.top).toBe("170px");
    act(() => box.blur());
    fireEvent(window, new Event("resize"));
    expect(panel.style.top).toBe("0px");
  } finally { rect.mockRestore(); }
});

it("follows an anchor after viewport resize, ancestor motion and silent page panning", () => {
  vi.useFakeTimers();
  const viewport = Object.assign(new EventTarget(), { width: 390, height: 800 });
  vi.stubGlobal("visualViewport", viewport);
  try {
    const tree = (open: boolean) => <section data-testid="scroll-host"><Trigger open={open} updateAtScroll autoFixPosition
      trigger="manual" placement="bottom-start" strategy="fixed" popupOffset={0} popupClass="tracked" content="Panel">
      <button>Anchor</button></Trigger></section>;
    const view = render(tree(true));
    const reference = screen.getByRole("button");
    let y = 160;
    const measure = vi.spyOn(reference, "getBoundingClientRect").mockImplementation(() => new DOMRect(40, y, 50, 20));
    const panel = screen.getByText("Panel").closest<HTMLElement>(".tracked")!;
    act(() => { viewport.dispatchEvent(new Event("resize")); });
    expect(panel.style.top).toBe("180px");
    y = 120;
    fireEvent(screen.getByTestId("scroll-host"), new Event("transitionend", { bubbles: true }));
    expect(panel.style.top).toBe("140px");
    y = 90;
    act(() => vi.advanceTimersByTime(50));
    expect(panel.style.top).toBe("110px");
    view.rerender(tree(false));
    measure.mockClear();
    act(() => { viewport.dispatchEvent(new Event("resize")); });
    act(() => vi.advanceTimersByTime(50));
    expect(measure).not.toHaveBeenCalled();
  } finally { vi.unstubAllGlobals(); vi.useRealTimers(); }
});

it("keeps the newest geometry when reference measurement triggers a second resize", () => {
  const ref = createRef<TriggerInstance>();
  render(<Trigger ref={ref} open popupContainer={false} autoFitPosition={false} autoFitPopupWidth
    placement="bottom-start" showArrow content="Panel"><button>Anchor</button></Trigger>);
  const anchor = screen.getByRole("button");
  const popup = screen.getByText("Panel").closest<HTMLElement>("[data-placement]")!;
  const measure = vi.spyOn(anchor, "getBoundingClientRect")
    .mockImplementationOnce(() => {
      ref.current!.resize();
      return new DOMRect(1, 2, 10, 12);
    })
    .mockReturnValue(new DOMRect(100, 150, 80, 35));
  try {
    act(() => ref.current!.resize());
    expect(popup.style.width).toBe("80px");
    expect(popup.style.left).toBe("100px");
    expect(popup.style.top).toBe("185px");
  } finally { measure.mockRestore(); }
});

it("leaves retained panel geometry intact if the parent closes it during measurement", () => {
  const ref = createRef<TriggerInstance>();
  const tree = (open: boolean) => <Trigger ref={ref} open={open} unmountOnClose={false}
    popupContainer={false} autoFitPopupWidth content="Retained"><button>Anchor</button></Trigger>;
  const view = render(tree(true));
  const popup = screen.getByText("Retained").closest<HTMLElement>("[data-placement]")!;
  const width = popup.style.width;
  const measure = vi.spyOn(screen.getByRole("button"), "getBoundingClientRect").mockImplementationOnce(() => {
    view.rerender(tree(false));
    return new DOMRect(40, 40, 125, 30);
  });
  try {
    ref.current!.resize();
    expect(popup.isConnected).toBe(true);
    expect(popup.style.width).toBe(width);
  } finally { measure.mockRestore(); }
});

it.each(["implicit", "bound"] as const)("ignores native reference actions from an external portal with %s binding", (binding) => {
  const onOpenChange = vi.fn(), onExternalClick = vi.fn();
  const external = createPortal(<button onClick={onExternalClick}>External action</button>, document.body);
  render(<Trigger trigger={["click", "contextMenu"]} onOpenChange={onOpenChange} content="Delivery panel"
    renderReference={binding === "bound" ? ({bindReference}) => (
      <button type="button" {...bindReference()}>Open delivery{external}</button>
    ) : undefined}>
    <button type="button">Open delivery{external}</button>
  </Trigger>);
  const action = screen.getByRole("button", {name:"External action"});
  const reference = screen.getByRole("button", {name:"Open delivery"});
  fireEvent.click(action);
  expect(onExternalClick).toHaveBeenCalledOnce();
  expect(fireEvent.contextMenu(action)).toBe(true);
  expect(onOpenChange).not.toHaveBeenCalled();
  expect(screen.queryByText("Delivery panel")).toBeNull();

  expect(fireEvent.contextMenu(reference)).toBe(false);
  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(screen.getByText("Delivery panel")).toBeTruthy();
});
