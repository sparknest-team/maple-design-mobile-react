import { createRef } from "react";
import { afterEach, expect, it } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Trigger, type TriggerInstance } from "../index";
import { Tooltip } from "../../tooltip";
import { Popover } from "../../popover";

afterEach(cleanup);

it.each([["Trigger", Trigger], ["Tooltip", Tooltip], ["Popover", Popover]] as const)(
  "%s reads and focuses a new anchor in the same command as setReference",
  (_, Component) => {
    const ref = createRef<TriggerInstance>();
    const view = render(<>
      <button id="replacement-reference">Replacement</button>
      <Component ref={ref} trigger="click" content="Details"><button>Local reference</button></Component>
    </>);
    const fallback = screen.getByRole("button", {name: "Local reference"});
    const replacement = screen.getByRole("button", {name: "Replacement"});
    const saved = ref.current!;

    act(() => {
      saved.setReference("#replacement-reference");
      expect(saved.getReference()).toBe(replacement);
      saved.focusReference();
      expect(document.activeElement).toBe(replacement);
      saved.setReference(undefined);
      expect(saved.getReference()).toBe(fallback);
      saved.focusReference();
      expect(document.activeElement).toBe(fallback);
    });
    act(() => { saved.setReference(replacement); });
    expect(saved.getReference()).toBe(replacement);

    view.unmount();
    act(() => { saved.setReference(undefined); saved.focusReference(); });
    expect(saved.getReference()).toBeUndefined();
  },
);

it("switches the anchor, position, click listener and attributes, and resets to the prop", () => {
  const api = createRef<TriggerInstance>();
  render(<><button id="first">First</button><button id="second">Second</button>
    <Popover ref={api} reference="#first" trigger="click" content="Result" autoFitPosition={false} unmountOnClose>
      <button>Fallback</button></Popover></>);
  const first = screen.getByText("First"), second = screen.getByText("Second");
  const fallback = screen.getByText("Fallback");
  first.getBoundingClientRect = () => new DOMRect(20, 30, 60, 10);
  second.getBoundingClientRect = () => new DOMRect(90, 30, 60, 10);
  fireEvent.click(fallback);
  expect(screen.queryByText("Result")).toBeNull();
  fireEvent.click(first);
  const panel = screen.getByText("Result").closest<HTMLElement>(".mp-popover")!;
  const firstPosition = panel.style.left;
  act(() => api.current!.setReference(second));
  expect(panel.style.left).not.toBe(firstPosition);
  expect(first.hasAttribute("aria-expanded")).toBe(false);
  expect(api.current!.getReference()).toBe(second);
  expect(second.getAttribute("aria-expanded")).toBe("true");
  act(() => api.current!.focusReference());
  expect(document.activeElement).toBe(second);
  fireEvent.click(second);
  expect(screen.queryByText("Result")).toBeNull();
  act(() => api.current!.setReference(undefined));
  expect(api.current!.getReference()).toBe(first);
  expect(second.hasAttribute("aria-expanded")).toBe(false);
  fireEvent.click(second);
  expect(screen.queryByText("Result")).toBeNull();
  fireEvent.click(first);
  expect(screen.getByText("Result")).toBeTruthy();
});

it("merges multiple tooltip descriptions and restores the latest authored value on release", async () => {
  const tree = (count: number) => <><button id="shared" aria-describedby="existing">Anchor</button>
    {count > 0 && <Tooltip open reference="#shared" content="First hint" />}
    {count > 1 && <Tooltip open reference="#shared" content="Second hint" />}
  </>;
  const view = render(tree(2));
  const button = screen.getByText("Anchor");
  const first = screen.getByText("First hint").id, second = screen.getByText("Second hint").id;
  expect(button.getAttribute("aria-describedby")?.split(" ").sort()).toEqual(["existing",first,second].sort());
  await act(async () => { button.setAttribute("aria-describedby", "updated"); });
  view.rerender(tree(1));
  expect(button.getAttribute("aria-describedby")).toBe("updated " + first);
  view.rerender(tree(0));
  expect(button.getAttribute("aria-describedby")).toBe("updated");
});

it("supports an SVG anchor inside another document and returns focus there after Escape", () => {
  const view = render(<iframe title="preview" />);
  const frame = screen.getByTitle("preview") as HTMLIFrameElement;
  const svg = frame.contentDocument!.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("tabindex","0");
  frame.contentDocument!.body.append(svg);
  const api = createRef<TriggerInstance>();
  const tip = render(<Tooltip ref={api} reference={svg} trigger="click" content="Remote hint" />);
  fireEvent.click(svg);
  const panel = frame.contentDocument!.querySelector('[role="tooltip"]')!;
  expect(panel.textContent).toBe("Remote hint");
  expect(svg.getAttribute("aria-describedby")).toBe(panel.id);
  fireEvent.keyDown(svg, { key:"Escape" });
  expect(svg.ownerDocument.activeElement).toBe(svg);
  expect(svg.hasAttribute("aria-describedby")).toBe(false);
  tip.unmount();
  view.unmount();
});

it("tracks a nested bound button, preserves authored events and ignores unbound siblings", async () => {
  const api = createRef<TriggerInstance>();
  const authored = createRef<HTMLButtonElement>();
  const tree = (replace: boolean, prevent: boolean) =>
    <Trigger ref={api} trigger="click" content="Details" openedClass="active"
      renderReference={({bindReference, open}) => <div>
        <button>Sibling</button>
        <button key={String(replace)} {...bindReference({ref:authored, className:"authored", "aria-expanded":open,
          onClick:event => { if (prevent) event.preventDefault(); }})}>Anchor</button>
      </div>}/>;
  const view = render(tree(false, true));
  const original = authored.current!;
  expect(api.current!.getReference()).toBe(original);
  fireEvent.click(original);
  fireEvent.click(screen.getByText("Sibling"));
  expect(screen.queryByText("Details")).toBeNull();
  view.rerender(tree(true, false));
  await waitFor(() => expect(api.current!.getReference()).toBe(authored.current));
  expect(authored.current).not.toBe(original);
  fireEvent.click(authored.current!);
  expect(authored.current!.classList.contains("active")).toBe(true);
  expect(authored.current!.classList.contains("authored")).toBe(true);
  expect(screen.getByText("Details")).toBeTruthy();
  act(() => api.current!.focusReference());
  expect(document.activeElement).toBe(authored.current);
});

it("combines the tooltip description with attributes on the explicitly bound nested button", () => {
  render(<Tooltip open content="Hint" renderReference={({bindReference}) =>
    <div><button {...bindReference({"aria-describedby":"authored"})}>Product</button></div>}/>);
  const button = screen.getByText("Product");
  expect(button.getAttribute("aria-describedby")?.split(" ")).toEqual(["authored",screen.getByRole("tooltip").id]);
  expect(button.parentElement?.hasAttribute("aria-describedby")).toBe(false);
});

it("retains authored popup roles across updates and temporarily switches to an external reference", async () => {
  const api = createRef<TriggerInstance>();
  const tree = (role: "dialog" | "tree" | "listbox") => <>
    <button>External</button>
    <Popover ref={api} content="Delivery" renderReference={({bindReference}) => <div>
      <button {...bindReference({"aria-haspopup":role})}>Nested</button>
    </div>}/>
  </>;
  const view = render(tree("dialog"));
  const nested = screen.getByRole("button", {name:"Nested"});
  const external = screen.getByRole("button", {name:"External"});
  expect(nested.getAttribute("aria-haspopup")).toBe("dialog");
  view.rerender(tree("tree"));
  expect(nested.getAttribute("aria-haspopup")).toBe("tree");
  act(() => api.current!.setReference(external));
  fireEvent.click(nested);
  expect(screen.queryByRole("group")).toBeNull();
  fireEvent.click(external);
  expect(screen.getByRole("group").id).toBe(external.getAttribute("aria-controls"));
  expect(nested.hasAttribute("aria-controls")).toBe(false);
  act(() => api.current!.setReference(undefined));
  await waitFor(() => expect(api.current!.getReference()).toBe(nested));
  view.rerender(tree("listbox"));
  expect(nested.getAttribute("aria-haspopup")).toBe("listbox");
  expect(nested.getAttribute("aria-expanded")).toBe("true");
  expect(external.hasAttribute("aria-expanded")).toBe(false);
  view.unmount();
  expect(nested.getAttribute("aria-haspopup")).toBe("listbox");
});

it("keeps the event recipient in its document when the top trigger closes", () => {
  const first = createRef<TriggerInstance>(), second = createRef<TriggerInstance>(), remote = createRef<TriggerInstance>();
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const anchor = frame.contentDocument!.createElement("button");
  frame.contentDocument!.body.append(anchor);
  try {
    const tree = (open: boolean) => <>
      <Trigger ref={first} open content="First"><button>First anchor</button></Trigger>
      <Trigger ref={second} open={open} content="Second"><button>Second anchor</button></Trigger>
      <Trigger ref={remote} reference={anchor} open content="Remote"/>
    </>;
    const view = render(tree(true));
    const event = new Event("click");
    expect(second.current!.isTopLayer(event)).toBe(true);
    expect(remote.current!.isTopLayer(event)).toBe(true);
    view.rerender(tree(false));
    expect(second.current!.isTopLayer(event)).toBe(false);
    expect(first.current!.isTopLayer(event)).toBe(false);
    expect(first.current!.isTopLayer()).toBe(true);
    expect(first.current!.isTopLayer(new Event("click"))).toBe(true);
    view.unmount();
  } finally { frame.remove(); }
});

it("keeps captured methods aligned with the live attribute selector and retires them on unmount", async () => {
  const ref = createRef<TriggerInstance>();
  const view = render(<><button data-current-anchor="">Old</button><button>New</button>
    <Trigger ref={ref} reference="[data-current-anchor]" trigger="click" content="Details" unmountOnClose>
      <span>Fallback</span>
    </Trigger></>);
  const old = screen.getByText("Old"), next = screen.getByText("New");
  const {getReference, focusReference, isTopLayer, open, close} = ref.current!;
  expect(getReference()).toBe(old);
  old.removeAttribute("data-current-anchor");
  next.setAttribute("data-current-anchor", "");
  await waitFor(() => expect(getReference()).toBe(next));
  act(() => focusReference());
  expect(document.activeElement).toBe(next);
  act(() => open());
  expect(isTopLayer()).toBe(true);
  act(() => close());
  expect(isTopLayer()).toBe(false);
  view.unmount();
  expect(getReference()).toBeUndefined();
  expect(isTopLayer()).toBe(false);
  act(() => { open(); focusReference(); });
});

it("keeps openedClass on the default child while an external reference owns the description and clicks", () => {
  const tree = (target: string) => <>
    <button id="first-anchor">First</button><button id="second-anchor">Second</button>
    <Tooltip reference={target} trigger="click" content="Details" openedClass={["active", { raised:true }]}>
      <button className="authored" aria-describedby="own-note">Fallback</button>
    </Tooltip>
  </>;
  const view = render(tree("#first-anchor"));
  const first = screen.getByText("First"), second = screen.getByText("Second"), child = screen.getByText("Fallback");
  fireEvent.click(first);
  const id = screen.getByRole("tooltip").id;
  expect(first.getAttribute("aria-describedby")).toBe(id);
  expect(child.className).toBe("authored active raised");
  expect(child.getAttribute("aria-describedby")).toBe("own-note");
  view.rerender(tree("#second-anchor"));
  expect(first.hasAttribute("aria-describedby")).toBe(false);
  expect(second.getAttribute("aria-describedby")).toBe(id);
  expect(child.className).toBe("authored active raised");
  fireEvent.click(second);
  expect(child.className).toBe("authored");
  expect(second.hasAttribute("aria-describedby")).toBe(false);
  fireEvent.click(first);
  expect(screen.queryByRole("tooltip")).toBeNull();
});

it("aligns external references across padded and scaled same-origin frames", () => {
  const source = document.createElement("iframe");
  const target = document.createElement("iframe");
  Object.assign(source.style, { paddingLeft: "24px", paddingTop: "12px" });
  Object.assign(target.style, { paddingLeft: "22px", paddingTop: "15px" });
  document.body.append(source, target);
  Object.defineProperties(source, {
    offsetWidth: { value: 250 }, offsetHeight: { value: 200 },
    clientLeft: { value: 5 }, clientTop: { value: 5 },
  });
  Object.defineProperties(target, {
    offsetWidth: { value: 250 }, offsetHeight: { value: 200 },
    clientLeft: { value: 3 }, clientTop: { value: 3 },
  });
  source.getBoundingClientRect = () => new DOMRect(100, 80, 312.5, 300);
  target.getBoundingClientRect = () => new DOMRect(450, 390, 200, 240);

  const anchor = source.contentDocument!.createElement("button");
  source.contentDocument!.body.append(anchor);
  anchor.getBoundingClientRect = () => new DOMRect(42, 56, 70, 22);
  const tree = (popupContainer: HTMLElement) => <Trigger open reference={anchor} popupContainer={popupContainer}
    placement="bottom-start" strategy="fixed" popupOffset={0} autoFitPosition={false} autoFitPopupWidth
    popupClass="frame-panel" content="Frame content" />;
  const view = render(tree(document.body));
  try {
    const panel = document.querySelector<HTMLElement>(".frame-panel")!;
    expect([panel.style.left, panel.style.top, panel.style.width]).toEqual(["188.75px", "222.5px", "87.5px"]);

    view.rerender(tree(target.contentDocument!.body));
    expect(target.contentDocument!.querySelector(".frame-panel")).toBe(panel);
    expect(parseFloat(panel.style.left)).toBeCloseTo(-351.5625);
    expect(parseFloat(panel.style.top)).toBeCloseTo(-157.583333);
    expect(parseFloat(panel.style.width)).toBeCloseTo(109.375);
  } finally {
    view.unmount();
    source.remove();
    target.remove();
  }
});
