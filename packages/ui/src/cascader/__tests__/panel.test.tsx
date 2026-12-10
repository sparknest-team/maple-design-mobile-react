import { createPortal } from "react-dom";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { CascaderPanel } from "../CascaderPanel";
import type { CascaderLoader } from "../use-lazy-options";

afterEach(cleanup);

it.each(["focus", "pointer"] as const)("cancels a virtual focus handoff after outside %s", outsideAction => {
  const options = Array.from({length: 40}, (_, value) => ({value, label: "Zone " + value}));
  const view = render(<>
    <button type="button">Elsewhere</button>
    <CascaderPanel options={options} virtualListProps={{height: 64, estimatedSize: 32, fixedSize: true, buffer: 0}} />
  </>);
  const start = view.getByTitle("Zone 0");
  const outside = view.getByRole("button", {name: "Elsewhere"});
  expect(view.queryByTitle("Zone 39")).toBeNull();
  act(() => start.focus());

  act(() => {
    fireEvent.keyDown(start, {key: "ArrowUp"});
    if (outsideAction === "focus") outside.focus();
    else fireEvent.pointerDown(outside);
  });

  const last = view.getByTitle("Zone 39");
  expect(document.activeElement).toBe(outsideAction === "focus" ? outside : document.body);
  act(() => last.focus());
  fireEvent.keyDown(last, {key: "ArrowUp"});
  expect(document.activeElement).toBe(view.getByTitle("Zone 38"));
});
const options = [{ label: "East", value: "e", children: [
  { label: "Closed", value: 0, disabled: true }, { label: "Port", value: 1 },
] }];

it("moves focus between RTL columns, skips disabled children and emits a leaf path", () => {
  const change = vi.fn();
  render(<CascaderPanel dir="rtl" options={options} pathMode onChange={change} />);
  const east = screen.getByRole("menuitem", { name: "East" });
  act(() => east.focus());
  fireEvent.keyDown(east, { key: "ArrowLeft" });
  const port = screen.getByRole("menuitemradio", { name: "Port" });
  expect(document.activeElement).toBe(port);
  expect(east.getAttribute("aria-controls")).toBe(port.parentElement?.id);
  fireEvent.keyDown(port, { key: "Enter" });
  expect(change).toHaveBeenCalledWith(["e", 1]);
  expect(port.getAttribute("aria-checked")).toBe("true");
  fireEvent.keyDown(port, { key: "ArrowRight" });
  expect(document.activeElement).toBe(east);
});

it("reads the current shadow host direction on each horizontal keypress", () => {
  const host = document.createElement("div");
  host.dir = "rtl";
  document.body.append(host);
  const shadow = host.attachShadow({ mode: "open" });
  const container = document.createElement("div");
  shadow.append(container);
  const change = vi.fn();
  const view = render(<CascaderPanel options={options} pathMode onChange={change} />, { container });
  try {
    const east = within(container).getByRole("menuitem", { name: "East" });
    act(() => east.focus());
    fireEvent.keyDown(east, { key: "ArrowLeft" });
    const port = within(container).getByRole("menuitemradio", { name: "Port" });
    expect(shadow.activeElement).toBe(port);
    host.dir = "ltr";
    fireEvent.keyDown(port, { key: "ArrowLeft" });
    expect(shadow.activeElement).toBe(east);
    fireEvent.keyDown(east, { key: "ArrowRight" });
    expect(shadow.activeElement).toBe(port);
    expect(change).not.toHaveBeenCalled();
    fireEvent.keyDown(port, { key: "Enter" });
    expect(change).toHaveBeenCalledExactlyOnceWith(["e", 1]);
  } finally {
    view.unmount();
    host.remove();
  }
});

it("selects via the branch checkbox without expanding and leaves custom buttons independent", () => {
  const change = vi.fn(), nested = vi.fn();
  render(<CascaderPanel multiple options={[{ ...options[0], render: () => <button onClick={nested}>Details</button> }]} onChange={change} />);
  fireEvent.click(screen.getByRole("button", { name: "Details" }));
  expect(nested).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("checkbox", { name: "East" }));
  expect(change).toHaveBeenCalledExactlyOnceWith([1]);
  expect(screen.getAllByRole("menu")).toHaveLength(1);
});

it.each(["Enter", " "] as const)("keeps the pending forward focus when %j is pressed again on the loading branch", async key => {
  const loadMore = vi.fn<CascaderLoader>();
  const onValueChange = vi.fn();
  render(<CascaderPanel options={[{value:"east", label:"East"}]} loadMore={loadMore} pathMode onValueChange={onValueChange} />);
  const east = screen.getByRole("menuitem", {name:"East"});
  act(() => east.focus());
  fireEvent.keyDown(east, {key:"ArrowRight"});
  fireEvent.keyDown(east, {key});
  expect(loadMore).toHaveBeenCalledTimes(1);
  expect(east.getAttribute("aria-busy")).toBe("true");
  expect(document.activeElement).toBe(east);
  expect(onValueChange).not.toHaveBeenCalled();

  await act(async () => loadMore.mock.calls[0][1]([
    {value:"closed", label:"Closed", disabled:true, isLeaf:true},
    {value:"port", label:"Port", isLeaf:true},
  ]));
  const port = screen.getByRole("menuitemradio", {name:"Port"});
  expect(east.hasAttribute("aria-busy")).toBe(false);
  expect(document.activeElement).toBe(port);
  fireEvent.keyDown(port, {key:"Enter"});
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["east","port"]);
});

it("does not reclaim focus when a keyboard-expanded branch finishes loading after blur", () => {
  const loader = vi.fn<CascaderLoader>();
  render(<><CascaderPanel options={[{ value: "East" }]} loadMore={loader} /><button>Outside</button></>);
  const east = screen.getByRole("menuitem", { name: "East" }), outside = screen.getByText("Outside");
  act(() => east.focus());
  fireEvent.keyDown(east, { key: "ArrowRight" });
  expect(east.getAttribute("aria-busy")).toBe("true");
  act(() => outside.focus());
  act(() => loader.mock.calls[0][1]([{ value: "Port", isLeaf: true }]));
  expect(screen.getByRole("menuitemradio", { name: "Port" })).toBeTruthy();
  expect(document.activeElement).toBe(outside);
});

it("selects ordinary custom content and respects the first concrete role and tab stop", () => {
  const change = vi.fn();
  render(<CascaderPanel onChange={change} options={[{ value: "leaf", render: () => <>
    <span role="note button" tabIndex={-1}>Caption</span>
    <span role="unknown-role button" tabIndex={-1}>Action</span>
    <span tabIndex={0}>Focusable</span>
    <label><span>Toggle</span><input type="checkbox" /></label>
  </> }]} />);
  for (const label of ["Action", "Focusable", "Toggle"]) fireEvent.click(screen.getByText(label));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Caption"));
  expect(change).toHaveBeenCalledExactlyOnceWith("leaf");
});

it("leaves a shadow button in charge of its own click", () => {
  const change = vi.fn(), action = vi.fn();
  render(<CascaderPanel onChange={change} options={[{ value: "leaf", render: () => <span data-testid="host" /> }]} />);
  const root = screen.getByTestId("host").attachShadow({ mode: "open" });
  const button = document.createElement("button");
  button.onclick = action;
  root.append(button);
  fireEvent.click(button);
  expect(action).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
});

it("passes the normalized option path to the custom renderer and keeps keyboard selection", () => {
  const fallback = vi.fn(() => "Fallback");
  const change = vi.fn();
  render(<CascaderPanel options={[{value:"area", label:"Area", children:[{value:"port", label:"Port", render:fallback}]}]}
    pathMode onChange={change} renderOption={node => <strong>{node.path.map(part => part.label).join(": ")}</strong>} />);
  fireEvent.click(screen.getByRole("menuitem", {name:"Area"}));
  const port = screen.getByRole("menuitemradio", {name:"Area: Port"});
  fireEvent.keyDown(port, {key:"Enter"});
  expect(change).toHaveBeenCalledWith(["area", "port"]);
  expect(fallback).not.toHaveBeenCalled();
});

it.each(["keyboard", "click", "hover"] as const)("reports one %s branch-loader exception and permits retry", async trigger => {
  const cause = new Error("Branch unavailable");
  const report = vi.fn();
  vi.stubGlobal("reportError", report);
  const loadMore = vi.fn<CascaderLoader>()
    .mockImplementationOnce(() => { throw cause; })
    .mockImplementationOnce((_, done) => done([{ value: "port", label: "Port", isLeaf: true }]));
  try {
    render(<CascaderPanel options={[{ value: "east", label: "East" }]} loadMore={loadMore}
      expandTrigger={trigger === "hover" ? "hover" : "click"} />);
    const branch = screen.getByRole("menuitem", { name: "East" });
    function open() {
      if (trigger === "keyboard") fireEvent.keyDown(branch, { key: "ArrowRight" });
      else if (trigger === "hover") fireEvent.mouseEnter(branch);
      else fireEvent.click(branch);
    }

    act(() => branch.focus());
    await act(async () => open());
    expect(report).toHaveBeenCalledExactlyOnceWith(cause);
    expect(branch.hasAttribute("aria-busy")).toBe(false);
    expect(document.activeElement).toBe(branch);

    await act(async () => open());
    expect(loadMore).toHaveBeenCalledTimes(2);
    expect(report).toHaveBeenCalledTimes(1);
    const child = screen.getByRole("menuitemradio", { name: "Port" });
    expect(document.activeElement).toBe(trigger === "keyboard" ? child : branch);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("reports a synchronous exception after done without discarding the accepted children", async () => {
  const cause = new Error("After completion");
  const report = vi.fn();
  vi.stubGlobal("reportError", report);
  try {
    render(<CascaderPanel options={[{ value: "east", label: "East" }]} loadMore={(_, done) => {
      done([{ value: "port", label: "Port", isLeaf: true }]);
      throw cause;
    }} />);
    await act(async () => fireEvent.click(screen.getByRole("menuitem", { name: "East" })));
    expect(report).toHaveBeenCalledExactlyOnceWith(cause);
    expect(screen.getByRole("menuitemradio", { name: "Port" })).toBeTruthy();
  } finally {
    vi.unstubAllGlobals();
  }
});

it("does not open a lazy branch from hovering its physically separate portal", async () => {
  const loader = vi.fn<CascaderLoader>();
  const view = render(<CascaderPanel expandTrigger="hover" loadMore={loader} options={[{
    value:"Root", isLeaf:false,
    render: () => <>Root{createPortal(<button type="button">External action</button>, document.body)}</>,
  }]} />);
  const action = view.getByRole("button", {name:"External action"});
  const branch = view.getByTitle("Root");
  fireEvent.mouseEnter(action);
  expect(loader).not.toHaveBeenCalled();
  expect(branch.getAttribute("aria-expanded")).toBe("false");

  fireEvent.mouseOver(branch, {relatedTarget:action});
  expect(loader).toHaveBeenCalledTimes(1);
  await act(async () => loader.mock.calls[0][1]([{value:"Child", isLeaf:true}]));
  expect(view.getByTitle("Child")).toBeTruthy();
  expect(branch.getAttribute("aria-expanded")).toBe("true");
});

it("moves the sequential tab stop to an enabled option when the previous one is disabled", () => {
  const tree = (disableFirst: boolean) => <CascaderPanel options={[
    {value:"First", disabled:disableFirst}, {value:"Next"},
  ]} />;
  const view = render(tree(false));
  const first = view.getByTitle("First");
  const next = view.getByTitle("Next");
  act(() => first.focus());
  expect(first.tabIndex).toBe(0);
  view.rerender(tree(true));
  expect(first.getAttribute("aria-disabled")).toBe("true");
  expect(first.tabIndex).toBe(-1);
  expect(next.tabIndex).toBe(0);
  fireEvent.keyDown(first, {key:"ArrowDown"});
  expect(document.activeElement).toBe(next);
});
