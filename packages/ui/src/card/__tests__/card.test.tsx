import { createPortal } from "react-dom";
import { Activity, useState } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Menu } from "../../menu";
import { Card } from "../index";
afterEach(cleanup);


it("keeps a custom close command current and suppresses suspended and disposed callbacks", () => {
  const previous = vi.fn(), next = vi.fn(), click = vi.fn();
  const closeButton = vi.fn((close: () => void) => <button onClick={close}>Close custom</button>);
  const tree = (mode: "visible" | "hidden", onFloatingChange: typeof next) => <Activity mode={mode}>
    <Card data-testid="card" title="Editor" floating floatingDuration={0}
      onFloatingChange={onFloatingChange} onClick={click} closeButton={closeButton}/>
  </Activity>;
  const view = render(tree("visible", previous));
  const card = screen.getByTestId("card");
  const retained = closeButton.mock.calls[0][0];
  view.rerender(tree("visible", next));
  act(retained);
  expect(previous).not.toHaveBeenCalled();
  expect(next).toHaveBeenCalledExactlyOnceWith(false);

  view.rerender(tree("hidden", next));
  act(retained);
  fireEvent.click(card);
  expect(next).toHaveBeenCalledOnce();
  expect(click).not.toHaveBeenCalled();

  view.rerender(tree("visible", next));
  act(retained);
  fireEvent.click(card);
  expect(next).toHaveBeenCalledTimes(2);
  expect(click).toHaveBeenCalledOnce();
  view.unmount();
  act(retained);
  expect(next).toHaveBeenCalledTimes(2);
});

it("renders semantic headings, sized covers and optional body and footer regions", () => {
  const view = render(<Card title="Report" headingLevel={3} imageSrc="/cover" imageAlt="Harbor" imageWidth="96"
    topDivider footerAlign="start" footer={<button>Share</button>}>{<>  </>}</Card>);
  expect(screen.getByRole("heading",{level:3}).textContent).toBe("Report");
  expect(screen.getByRole("img",{name:"Harbor"}).style.width).toBe("96px");
  expect(view.container.querySelector('[class$="card__content"]')).toBeNull();
  expect(screen.getByRole("button").parentElement?.className).toContain("footer--start");
});

it("restores opener focus and preserves the field DOM when a controlled floating card closes", () => {
  function Example() {
    const [open,setOpen] = useState(false);
    return <><button onClick={() => setOpen(true)}>Open</button><Card title="Editor" floating={open} floatingDuration={0}
      onFloatingChange={setOpen} floatingContent={<input aria-label="Notes" defaultValue="draft"/>}/></>;
  }
  render(<Example/>);
  const opener=screen.getByRole("button",{name:"Open"});
  opener.focus();
  fireEvent.click(opener);
  const panel=screen.getByRole("group",{name:"Editor"});
  expect(document.activeElement).toBe(panel);
  const field=screen.getByRole("textbox");
  fireEvent.change(field,{target:{value:"Edited"}});
  fireEvent.keyDown(panel,{key:"Escape"});
  expect(document.activeElement).toBe(opener);
  expect(field.closest("[inert]")).toBeTruthy();
  fireEvent.click(opener);
  expect(screen.getByDisplayValue("Edited")).toBe(field);
});

it("keeps the editor focused when the duration changes and uses the closing render's duration", () => {
  const card = (floating: boolean, duration: number) => <><button>Open editor</button>
    <Card title="Editor" floating={floating} floatingDuration={duration} floatingContent={<input aria-label="Draft"/>}/></>;
  const view = render(card(false, 80));
  const opener = screen.getByRole("button", {name:"Open editor"});
  const panel = view.container.querySelector<HTMLElement>('[class$="card__floater"]')!;
  const cancel = vi.fn();
  const animate = vi.fn(() => ({cancel}));
  Object.defineProperty(panel, "animate", {value:animate});
  opener.focus();
  view.rerender(card(true, 80));
  const draft = screen.getByRole("textbox");
  draft.focus();
  view.rerender(card(true, 120));
  expect(document.activeElement).toBe(draft);
  expect(animate).toHaveBeenCalledTimes(1);
  expect(cancel).not.toHaveBeenCalled();
  view.rerender(card(false, 200));
  expect(animate).toHaveBeenLastCalledWith(expect.any(Array), {duration:200, easing:"ease"});
  expect(document.activeElement).toBe(opener);
});

it("stops an in-flight animation when reduced motion is enabled", async () => {
  const preference = Object.assign(new EventTarget(), {matches:false});
  vi.stubGlobal("matchMedia", () => preference);
  try {
    const card = (open: boolean) => <Card title="Editor" floating={open} floatingDuration={200}/>;
    const view = render(card(false));
    const panel = view.container.querySelector<HTMLElement>('[class$="card__floater"]')!;
    let finish!: () => void;
    const finished = new Promise<void>(resolve => { finish = resolve; });
    const cancel = vi.fn(finish);
    const animate = vi.fn(() => ({cancel, finished}));
    Object.defineProperty(panel, "animate", {value:animate});
    view.rerender(card(true));
    preference.matches = true;
    preference.dispatchEvent(new Event("change"));
    expect(cancel).toHaveBeenCalledOnce();
    await finished;
    preference.dispatchEvent(new Event("change"));
    expect(cancel).toHaveBeenCalledOnce();
    view.rerender(card(false));
    expect(animate).toHaveBeenCalledTimes(1);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("keeps row cards inline and gives only the top floating card the Escape request", () => {
  const parent=vi.fn(), child=vi.fn();
  const view=render(<Card floating onFloatingChange={parent}><Card floating onFloatingChange={child}/></Card>);
  fireEvent.keyDown(document,{key:"Escape"});
  expect(parent).not.toHaveBeenCalled();
  expect(child).toHaveBeenCalledWith(false);
  view.rerender(<Card direction="row" floating floatingContent="Details"/>);
  expect(screen.queryByRole("group")).toBeNull();
  expect(screen.queryByText("Details")).toBeNull();
});

it("closes a menu before its floating card and restores both openers in order", async () => {
  function Editor() {
    const [open, setOpen] = useState(false);
    return <><button onClick={()=>setOpen(true)}>Open card</button>
      <Card floating={open} floatingDuration={0} title="Editor" onFloatingChange={setOpen}
        floatingContent={<Menu options={[{label:"Export",value:"export"}]}><button>Actions</button></Menu>}/>
    </>;
  }
  render(<Editor/>);
  const opener = screen.getByRole("button", {name:"Open card"});
  opener.focus();
  fireEvent.click(opener);
  const trigger = screen.getByRole("button", {name:"Actions"});
  fireEvent.keyDown(trigger, {key:"ArrowDown"});
  const item = await screen.findByRole("menuitem", {name:"Export"});
  await waitFor(()=>expect(document.activeElement).toBe(item));
  fireEvent.keyDown(item, {key:"Escape"});
  await waitFor(()=>expect(document.activeElement).toBe(trigger));
  expect(screen.getByRole("group", {name:"Editor"})).toBeTruthy();
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  fireEvent.keyDown(trigger, {key:"Escape"});
  expect(screen.queryByRole("group", {name:"Editor"})).toBeNull();
  expect(document.activeElement).toBe(opener);
});

it("lets a modeless dialog pass Escape to the card unless the dialog handles close requests", () => {
  const close = vi.fn();
  const view = render(<Card floating floatingDuration={0} onFloatingChange={close}
    floatingContent={<dialog open><input aria-label="Note"/></dialog>}/>);
  const dialog = view.getByRole("dialog") as HTMLDialogElement;
  const field = view.getByRole("textbox");
  vi.stubGlobal("CSS", {supports: (query: string) => query === "selector(:modal)"});
  const matches = vi.spyOn(dialog, "matches").mockReturnValue(false);
  try {
    Object.defineProperty(dialog, "closedBy", {configurable:true, value:"closerequest"});
    fireEvent.keyDown(field, {key:"Escape"});
    expect(close).not.toHaveBeenCalled();
    Object.defineProperty(dialog, "closedBy", {value:"none"});
    matches.mockReturnValue(true);
    fireEvent.keyDown(field, {key:"Escape"});
    expect(close).not.toHaveBeenCalled();
    matches.mockReturnValue(false);
    fireEvent.keyDown(field, {key:"Escape"});
    expect(close.mock.calls).toEqual([[false]]);
  } finally {
    matches.mockRestore();
    vi.unstubAllGlobals();
  }
});

it("reveals focused content during the ripple delay and cancels a pending opening", () => {
  vi.useFakeTimers();
  try {
    const close = vi.fn();
    const tree = (open: boolean) => <><button>Open editor</button><Card title="Editor" ripple floating={open} onFloatingChange={close}
      floatingContent={<input aria-label="Draft"/>}/></>;
    const view = render(tree(false));
    const opener = screen.getByRole("button", {name:"Open editor"});
    opener.focus();
    view.rerender(tree(true));
    const input = view.getByLabelText("Draft");
    expect(input.parentElement?.getAttribute("aria-hidden")).toBe("true");
    act(() => input.focus());
    expect(input.parentElement?.hasAttribute("aria-hidden")).toBe(false);
    expect(input.parentElement?.style.opacity).toBe("1");
    fireEvent.keyDown(input, {key:"Escape"});
    expect(close.mock.calls).toEqual([[false]]);
    view.rerender(tree(false));
    act(() => vi.advanceTimersByTime(500));
    expect(screen.queryByRole("group")).toBeNull();
    expect(document.activeElement).toBe(opener);
    view.rerender(tree(true));
    act(() => input.focus());
    act(() => vi.advanceTimersByTime(500));
    expect(document.activeElement).toBe(input);
    view.rerender(tree(false));
    expect(document.activeElement).toBe(opener);
  } finally { vi.useRealTimers(); }
});

it("mounts the card ripple on its root and clears it when floating takes over", () => {
  vi.useFakeTimers();
  try {
    const tree = (floating: boolean) => <Card data-testid="card" ripple floating={floating} floatingDuration={0}
      closeButtonAriaLabel="Close card" title="Editor"/>;
    const view = render(tree(false));
    const card = screen.getByTestId("card");
    fireEvent.mouseDown(card, {button: 0});
    vi.advanceTimersByTime(40);
    expect(card.querySelector(":scope > .mp-ripple")).toBeTruthy();
    view.rerender(tree(true));
    expect(card.querySelector(":scope > .mp-ripple")).toBeNull();
    act(() => vi.advanceTimersByTime(499));
    expect(screen.queryByRole("group")).toBeNull();
    act(() => vi.advanceTimersByTime(1));
    const close = screen.getByRole("button", {name:"Close card"});
    expect(close.classList.contains("mp-button")).toBe(true);
    expect(close.querySelector(".mp-icon svg")?.getAttribute("viewBox")).toBe("0 0 24 24");
  } finally { vi.useRealTimers(); }
});

it("reports clicks in the Card DOM without including clicks from a portal outside the Card", () => {
  const onClick = vi.fn(), onExternalClick = vi.fn();
  const portal = document.createElement("div");
  document.body.append(portal);
  try {
    render(<Card onClick={onClick}>
      <button type="button">Inside the card</button>
      {createPortal(<button type="button" onClick={onExternalClick}>Outside the card</button>, portal)}
    </Card>);

    fireEvent.click(screen.getByRole("button", { name: "Inside the card" }));
    expect(onClick).toHaveBeenCalledOnce();

    fireEvent.click(screen.getByRole("button", { name: "Outside the card" }));

    expect(onExternalClick).toHaveBeenCalledOnce();
    expect(onClick).toHaveBeenCalledOnce();
  } finally {
    portal.remove();
  }
});

it("toggles mp-card--flush modifier when flush is enabled", () => {
  const view = render(<Card title="Security">Body</Card>);
  const root = view.container.querySelector(".mp-card");
  expect(root?.classList.contains("mp-card--flush")).toBe(false);
  view.rerender(<Card title="Security" flush>Body</Card>);
  expect(root?.classList.contains("mp-card--flush")).toBe(true);
});
