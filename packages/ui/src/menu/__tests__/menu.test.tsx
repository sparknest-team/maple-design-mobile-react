import { flushSync } from "react-dom";
import { createRef, useState, type MouseEvent } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { Menu, type MenuOptionData, type MenuOptionInstance, type MenuInstance } from "../index";
afterEach(cleanup);
it.each([false, true])("applies successive commands to the current uncontrolled menu (initially %s)", initial => {
  const ref = createRef<MenuInstance>(), changes = vi.fn();
  render(<Menu ref={ref} defaultOpen={initial} onOpenChange={changes}
    options={[{ label: "PDF", value: "pdf" }]}><button>Export</button></Menu>);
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
  expect(screen.getByRole("button", { name: "Export" }).getAttribute("aria-expanded")).toBe(String(initial));
});

it("keeps requesting the supplied controlled state until the owner accepts the change", () => {
  const ref = createRef<MenuInstance>(), changes = vi.fn();
  render(<Menu ref={ref} open={false} onOpenChange={changes}
    options={[{ label: "PDF", value: "pdf" }]}><button>Export</button></Menu>);
  act(() => { ref.current!.open(); ref.current!.close(); ref.current!.open(); });
  expect(changes.mock.calls).toEqual([[true], [true]]);
  expect(screen.getByRole("button", { name: "Export" }).getAttribute("aria-expanded")).toBe("false");
});

it.each([false, true])("reports current visibility through a retained MenuInstance (controlled=%s)", controlled => {
  const ref = createRef<MenuInstance>();
  const tree = (open: boolean) => <Menu ref={ref} open={controlled ? open : undefined}
    options={[{ label: "PDF", value: "pdf" }]}><button>Export</button></Menu>;
  const view = render(tree(false));
  const saved = ref.current!;
  expect(saved.computedOpen).toBe(false);

  act(() => {
    saved.open();
    expect(saved.computedOpen).toBe(!controlled);
  });
  if (controlled) view.rerender(tree(true));
  expect(ref.current).toBe(saved);
  expect(saved.computedOpen).toBe(true);

  act(() => {
    saved.close();
    expect(saved.computedOpen).toBe(controlled);
  });
  if (controlled) view.rerender(tree(false));
  expect(saved.computedOpen).toBe(false);
  expect(ref.current).toBe(saved);

  if (controlled) view.rerender(tree(true));
  else act(() => saved.open());
  expect(saved.computedOpen).toBe(true);
  view.unmount();
  expect(saved.computedOpen).toBe(false);
  expect(saved.menu).toBeNull();
  expect(saved.panel).toBeNull();
});

it.each([false, true])("keeps a menu reopened from its selection callback (controlled=%s)", async controlled => {
  const ref = createRef<MenuInstance>();
  const changed = vi.fn(), selected = vi.fn();
  function Owner() {
    const [open, setOpen] = useState(true);
    return <Menu ref={ref} defaultOpen open={controlled ? open : undefined}
      options={[{label: "Export PDF", value: "pdf"}]}
      onOpenChange={value => { changed(value); if (controlled) setOpen(value); }}
      onSelect={value => {
        selected(value);
        if (selected.mock.calls.length > 1) return;
        if (controlled) {
          flushSync(() => setOpen(false));
          flushSync(() => setOpen(true));
        } else {
          ref.current!.close();
          ref.current!.open();
        }
      }}><button>Export</button></Menu>;
  }
  render(<Owner />);
  fireEvent.click(await screen.findByRole("menuitem", {name: "Export PDF"}));
  const expected = controlled ? [] : [[false], [true]];
  expect(changed.mock.calls).toEqual(expected);
  const trigger = screen.getByRole("button", {name: "Export"});
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(selected).toHaveBeenCalledExactlyOnceWith("pdf");

  fireEvent.click(await screen.findByRole("menuitem", {name: "Export PDF"}));
  expect(changed.mock.calls).toEqual([...expected, [false]]);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

it("requests one close when a controlled menu becomes disabled", async () => {
  const changed = vi.fn();
  const tree = (disabled: boolean, open = true) => <Menu open={open} disabled={disabled}
    options={[{ label: "Export PDF", value: "pdf" }]} onOpenChange={changed}><button>Actions</button></Menu>;
  const view = render(tree(false));
  expect(await screen.findByRole("menuitem", { name: "Export PDF" })).toBeTruthy();
  view.rerender(tree(true));
  expect(changed).toHaveBeenCalledExactlyOnceWith(false);
  view.rerender(tree(true));
  view.rerender(tree(false));
  expect(await screen.findByRole("menuitem", { name: "Export PDF" })).toBeTruthy();
  expect(changed).toHaveBeenCalledExactlyOnceWith(false);
});

it("resolves field names, preserves object values and blocks descendants of disabled groups", async () => {
  const key={id:4}, active=vi.fn(({active})=>active?"Chosen":"Available"), select=vi.fn();
  const row={text:active,id:key},options:MenuOptionData[]=[row,{type:"group",text:"Group",locked:true,nodes:[{text:"Blocked",id:0}]},{text:"Hidden",show:false}];
  render(<Menu options={options} fieldNames={{label:"text",value:"id",children:"nodes",disabled:"locked"}} hideOnSelect={false} onSelect={select}><button>Open</button></Menu>);
  fireEvent.keyDown(screen.getByRole("button",{name:"Open"}),{key:"ArrowDown"});
  const first=await screen.findByRole("menuitem",{name:"Available"});
  await waitFor(()=>expect(document.activeElement).toBe(first));
  fireEvent.click(screen.getByRole("menuitem",{name:"Blocked"}));expect(select).not.toHaveBeenCalled();
  fireEvent.click(first);
  expect(select).toHaveBeenCalledWith(key,row,expect.anything());
  expect(screen.getByRole("menuitem",{name:"Chosen"})).toBe(first);
  expect(screen.queryByText("Hidden")).toBeNull();
});
it("opens a submenu by keyboard and selects a leaf at its own depth", async () => {
  const select=vi.fn(),leaf={label:({level}:{level:number})=>"Leaf "+level,value:false};
  render(<Menu options={[{label:"Parent",children:[leaf]}]} onSelect={select}><button>Actions</button></Menu>);
  fireEvent.keyDown(screen.getByText("Actions"),{key:"ArrowDown"});
  const parent=await screen.findByRole("menuitem",{name:/Parent/});
  fireEvent.keyDown(parent,{key:"ArrowRight"});
  fireEvent.click(await screen.findByRole("menuitem",{name:"Leaf 1"}));
  expect(select).toHaveBeenCalledWith(false,leaf,expect.anything());
});

it("closes the previous sibling submenu and resets the branch when the root closes", async () => {
  const options=[{label:"One",children:[{label:"First"}]},{label:"Two",children:[{label:"Second"}]}];
  render(<Menu options={options} submenuTrigger="click"><button>Browse</button></Menu>);
  fireEvent.keyDown(screen.getByText("Browse"),{key:"ArrowDown"});
  const one=await screen.findByRole("menuitem",{name:/One/}),two=screen.getByRole("menuitem",{name:/Two/});
  fireEvent.keyDown(one,{key:"ArrowRight"});
  expect(await screen.findByRole("menuitem",{name:"First"})).toBeTruthy();
  fireEvent.keyDown(two,{key:"ArrowRight"});
  fireEvent.click(await screen.findByRole("menuitem",{name:"Second"}));
  fireEvent.keyDown(screen.getByText("Browse"),{key:"ArrowDown"});
  await waitFor(()=>expect(two.getAttribute("aria-expanded")).toBe("false"));
  expect(one.getAttribute("aria-expanded")).toBe("false");
});

it("exposes live focus and selection and separates selection from click notification", async () => {
  const ref = createRef<MenuOptionInstance>();
  const select = vi.fn();
  const click = vi.fn();
  render(<Menu defaultOpen options={[{label: "CSV"}]} hideOnSelect={false} onSelect={select} content={
    <Menu.Option ref={ref} value="pdf" onClick={click}>PDF</Menu.Option>
  }><button>Open</button></Menu>);
  const row = await screen.findByRole("menuitem", {name: "PDF"});
  expect(screen.getAllByRole("menuitem").map(item => item.textContent)).toEqual(["CSV", "PDF"]);
  const instance = ref.current!;
  expect(instance.root).toBe(row);
  expect(instance.optionSelected).toBe(false);
  const event = {defaultPrevented: false} as MouseEvent<HTMLButtonElement>;
  act(() => { row.focus(); instance.handleSelect(event); });
  expect(instance.isFocusing).toBe(true);
  expect(instance.optionSelected).toBe(true);
  expect(select).toHaveBeenCalledWith("pdf", expect.objectContaining({value: "pdf"}), event);
  expect(click).not.toHaveBeenCalled();
  act(() => { instance.handleClick(event); row.blur(); });
  expect(click).toHaveBeenCalledWith(event);
  expect(instance.isFocusing).toBe(false);
});

it("moves keyboard and ARIA ownership with an external reference", async () => {
  const api = createRef<MenuInstance>();
  const view = render(<>
    <button id="reports" aria-haspopup="dialog">Reports</button>
    <input aria-label="Filter" />
    <Menu ref={api} reference="#reports" options={[{label: "CSV"}, {label: "PDF"}]}>
      <button>Fallback</button>
    </Menu>
  </>);
  const reports = screen.getByRole("button", {name: "Reports"});
  const input = screen.getByRole("textbox");
  const fallback = screen.getByRole("button", {name: "Fallback"});
  expect(fallback.hasAttribute("aria-haspopup")).toBe(false);
  expect(reports.getAttribute("aria-haspopup")).toBe("menu");
  fireEvent.keyDown(reports, {key: "ArrowUp"});
  const last = await screen.findByRole("menuitem", {name: "PDF"});
  await waitFor(() => expect(document.activeElement).toBe(last));
  expect(reports.getAttribute("aria-controls")).toBe(screen.getByRole("menu").id);
  fireEvent.keyDown(last, {key: "Escape"});
  await waitFor(() => expect(document.activeElement).toBe(reports));
  act(() => api.current!.setReference(input));
  expect(reports.getAttribute("aria-haspopup")).toBe("dialog");
  expect(reports.hasAttribute("aria-expanded")).toBe(false);
  expect(fireEvent.keyDown(reports, {key: "ArrowDown"})).toBe(true);
  expect(fireEvent.keyDown(input, {key: "Enter"})).toBe(true);
  expect(input.getAttribute("aria-expanded")).toBe("false");
  fireEvent.keyDown(input, {key: "ArrowDown"});
  await waitFor(() => expect(document.activeElement?.textContent).toBe("CSV"));
  view.unmount();
  expect(input.hasAttribute("aria-haspopup")).toBe(false);
});

it("converts rem and viewport offsets relative to the anchor document", async () => {
  const root = document.documentElement;
  const original = root.style.fontSize;
  root.style.fontSize = "18px";
  const tree = (x: string | number, y: string | number) =>
    <Menu open options={[{label: "CSV"}]} autoFitPosition={false} offsetX={x} offsetY={y}>
      <button>Formats</button>
    </Menu>;
  try {
    const view = render(tree(0, 0));
    const panel = await screen.findByRole("menu");
    const popup = panel.closest<HTMLElement>("[data-placement]")!;
    const left = parseFloat(popup.style.left);
    const top = parseFloat(popup.style.top);
    view.rerender(tree("2rem", "5vh"));
    expect(parseFloat(popup.style.left) - left).toBeCloseTo(36);
    expect(parseFloat(popup.style.top) - top).toBeCloseTo(window.innerHeight / 20);
  } finally {
    root.style.fontSize = original;
  }
});

it("preserves a configured object selection across the root and option entries", async () => {
  const value = {id: 4};
  const select = vi.fn();
  const ref = createRef<MenuOptionInstance>();
  Menu.setPropsDefaults({defaultOpen:true, defaultValue:value});
  Menu.Option.setPropsDefaults({value, label:"Archive"});
  onTestFinished(() => {
    Menu.setPropsDefaults({defaultOpen:undefined, defaultValue:undefined});
    Menu.Option.setPropsDefaults({value:undefined, label:undefined});
  });
  render(<Menu onSelect={select} content={<Menu.Option ref={ref}/>}><button>Actions</button></Menu>);
  const row = await screen.findByRole("menuitem", {name:"Archive"});
  expect(ref.current?.optionSelected).toBe(true);
  fireEvent.click(row);
  expect(select.mock.calls[0][0]).toBe(value);
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
});

it("uses the branch reference direction across a portal and restores focus when the direction changes", async () => {
  const popup = document.body.appendChild(document.createElement("div"));
  popup.dir = "ltr";
  onTestFinished(() => popup.remove());
  const options = [{label:"Departments", children:[{label:"Blocked", disabled:true}, {label:"Design"}]}];
  const view = (dir: "rtl" | "ltr") => <div dir={dir}>
    <Menu defaultOpen submenuTrigger="click" popupContainer={popup} options={options}>
      <button>Choose department</button>
    </Menu>
  </div>;
  const rendered = render(view("rtl"));
  const parent = await screen.findByRole("menuitem", {name:/Departments/});
  vi.spyOn(parent, "getBoundingClientRect").mockReturnValue(new DOMRect(300, 100, 120, 32));
  act(() => parent.focus());
  fireEvent.keyDown(parent, {key:"ArrowLeft"});
  const child = await screen.findByRole("menuitem", {name:"Design"});
  await waitFor(() => expect(document.activeElement).toBe(child));
  expect(child.closest("[data-placement]")?.getAttribute("data-placement")).toBe("left-start");
  rendered.rerender(view("ltr"));
  await waitFor(() => expect(child.closest("[data-placement]")?.getAttribute("data-placement")).toBe("right-start"));
  fireEvent.keyDown(child, {key:"ArrowLeft"});
  await waitFor(() => expect(document.activeElement).toBe(parent));
  expect(parent.getAttribute("aria-expanded")).toBe("false");
});

it("preserves editor Home and End and finds the last enabled item when navigating from custom content", async () => {
  render(<Menu defaultOpen options={[{label:"One"}, {label:"Two"}, {label:"Three"}, {label:"Blocked", disabled:true}]}
    content={<input aria-label="Filter menu" />}><button>Browse</button></Menu>);
  const editor = await screen.findByRole("textbox", {name:"Filter menu"});
  act(() => editor.focus());
  expect(fireEvent.keyDown(editor, {key:"Home"})).toBe(true);
  expect(fireEvent.keyDown(editor, {key:"End"})).toBe(true);
  expect(document.activeElement).toBe(editor);
  fireEvent.keyDown(editor, {key:"ArrowUp"});
  expect(document.activeElement).toBe(screen.getByRole("menuitem", {name:"Three"}));
});

it("applies ripple to enabled options and cleans it up when an option becomes disabled", async () => {
  const menu = (disabled: boolean) => <Menu defaultOpen options={[
    {value:"copy", label:"Copy", disabled}, {value:"quiet", label:"Quiet", ripple:false}, {value:"locked", label:"Locked", disabled:true},
  ]}><button>Options</button></Menu>;
  const view = render(menu(false));
  const copy = await screen.findByRole("menuitem", {name:"Copy"});
  for (const name of ["Copy", "Quiet", "Locked"]) fireEvent.mouseDown(screen.getByRole("menuitem", {name}));
  await waitFor(() => expect(copy.querySelector(":scope > .mp-ripple")).toBeTruthy());
  for (const name of ["Quiet", "Locked"]) expect(screen.getByRole("menuitem", {name}).querySelector(".mp-ripple")).toBeNull();
  view.rerender(menu(true));
  expect(screen.getByRole("menuitem", {name:"Copy"})).toBe(copy);
  fireEvent.mouseDown(copy);
  expect(copy.querySelector(".mp-ripple")).toBeNull();
});

it("reports root Escape from the trigger and leaves composition keystrokes alone", async () => {
  const escape = vi.fn();
  render(<Menu defaultOpen onKeyEscape={escape} options={[{ label: "Copy" }]}
    content={<input aria-label="Filter" />}>
    <button>Actions</button>
  </Menu>);
  const field = await screen.findByRole("textbox", { name: "Filter" });
  act(() => field.focus());
  expect(fireEvent.keyDown(field, { key: "ArrowDown", isComposing: true })).toBe(true);
  expect(document.activeElement).toBe(field);
  fireEvent.keyDown(field, { key: "Escape", isComposing: true });
  expect(escape).not.toHaveBeenCalled();
  const trigger = screen.getByRole("button", { name: "Actions" });
  act(() => trigger.focus());
  fireEvent.keyDown(trigger, { key: "Escape" });
  expect(escape).toHaveBeenCalledOnce();
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

it("applies the same maximum height to a nested menu", async () => {
  render(<Menu popupMaxHeight={112} submenuTrigger="click"
    options={[{ label: "Formats", children: [{ label: "PDF" }] }]}>
    <button>Export</button>
  </Menu>);
  fireEvent.click(screen.getByRole("button", { name: "Export" }));
  fireEvent.click(await screen.findByRole("menuitem", { name: /Formats/ }));
  const child = await screen.findByRole("menuitem", { name: "PDF" });
  expect(child.closest<HTMLElement>('[data-menu-panel]')?.style.maxHeight).toBe("112px");
  expect(screen.getAllByRole("menu")).toHaveLength(2);
});
