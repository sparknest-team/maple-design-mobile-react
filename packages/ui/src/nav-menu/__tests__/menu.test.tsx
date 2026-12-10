import { createRef } from "react";
import { Trigger } from "../../trigger";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import NavMenu,{type NavMenuItemInstance,type NavMenuInstance} from "..";
afterEach(cleanup);
const options=[{key:"team",label:"Team",children:[{key:0,label:"North"},{key:"0",label:"South"}]}];
const button=(name:string)=>screen.getByRole("button",{name});
it("selects a nested option, activates its named entry and restores focus to its relabelled trigger",()=>{
  NavMenu.setPropsDefaults({defaultActiveItem:"other"});
  NavMenu.Item.setPropsDefaults({label:"Region", options});
  onTestFinished(() => {
    NavMenu.setPropsDefaults({defaultActiveItem:undefined});
    NavMenu.Item.setPropsDefaults({label:undefined, options:undefined});
  });
  const active=vi.fn(),select=vi.fn(),valueChange=vi.fn(),openChange=vi.fn();
  render(<NavMenu onActiveItemChange={active}><NavMenu.Item name={0} onValueChange={valueChange}
    onSelect={select} onOpenChange={openChange}/></NavMenu>);
  const trigger=button("Region");
  fireEvent.click(trigger);fireEvent.click(button("Team"));fireEvent.click(button("South"));
  expect(select.mock.calls[0].slice(0,2)).toEqual(["0",options[0].children[1]]);
  expect(active.mock.calls).toEqual([[0]]);
  expect(valueChange).toHaveBeenCalledExactlyOnceWith("0");
  expect(active.mock.invocationCallOrder[0]).toBeLessThan(valueChange.mock.invocationCallOrder[0]);
  expect(valueChange.mock.invocationCallOrder[0]).toBeLessThan(select.mock.invocationCallOrder[0]);
  expect(select.mock.invocationCallOrder[0]).toBeLessThan(openChange.mock.invocationCallOrder[1]);
  expect(trigger.textContent).toBe("South");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(trigger);
});
it("switches between panels without changing business selection and skips disabled entries",()=>{
  const select=vi.fn();
  render(<NavMenu onActiveItemChange={select}><NavMenu.Item label="One" options={options}/><NavMenu.Item label="Skip" disabled/><NavMenu.Item label="Two" options={options}/></NavMenu>);
  fireEvent.click(button("One"));
  fireEvent.keyDown(button("One"),{key:"ArrowRight"});
  expect(document.activeElement).toBe(button("Two"));
  fireEvent.click(button("Two"));
  expect(button("One").getAttribute("aria-expanded")).toBe("false");
  expect(button("Two").getAttribute("aria-expanded")).toBe("true");
  expect(select).not.toHaveBeenCalled();
});
it("respects controlled selection and mapped fields, including disabled and hidden options",()=>{
  const root=createRef<NavMenuInstance>(),item=createRef<NavMenuItemInstance>(),change=vi.fn(),active=vi.fn();
  render(<NavMenu ref={root} activeItem="other" onActiveItemChange={active}><NavMenu.Item ref={item} label="Filter" name="filter"
    fieldNames={{key:"id",label:"text",disabled:"locked"}} value={1} onChange={change}
    options={[{id:1,text:"Old"},{id:2,text:"New"},{id:3,text:"Disabled",locked:true},{id:4,text:"Hidden",show:false}]}/></NavMenu>);
  act(()=>item.current!.setOpen(true));
  expect(screen.queryByRole("button",{name:"Hidden"})).toBeNull();
  act(()=>item.current!.select(3));expect(change).not.toHaveBeenCalled();
  fireEvent.click(button("New"));expect(change.mock.calls).toEqual([[2]]);
  expect(button("Old").classList.contains("mp-nav-menu--active")).toBe(false);
  act(()=>root.current!.setActiveItem(null));expect(active.mock.calls).toEqual([["filter"],[null]]);
});

it("moves focus into a keyboard-opened custom group, labels it and returns focus on Escape",()=>{
  render(<NavMenu><NavMenu.Item label="Actions" renderContent={({close})=><button onClick={close}>Done</button>}/></NavMenu>);
  const entry=button("Actions");
  act(()=>entry.focus());fireEvent.keyDown(entry,{key:"ArrowDown"});
  expect(screen.getByRole("group",{name:"Actions"}).id).toBe(entry.getAttribute("aria-controls"));
  expect(document.activeElement).toBe(button("Done"));
  fireEvent.keyDown(button("Done"),{key:"Escape"});
  expect(entry.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(entry);
});

it("retains a draft when reopening cancels a pending unmount, then releases it after the final close",async()=>{
  const parent=createRef<NavMenuInstance>();
  render(<NavMenu ref={parent} popupContainer={false}><NavMenu.Item label="Edit" unmountOnClose
    renderContent={()=><input aria-label="Draft"/>}/></NavMenu>);
  const entry=button("Edit");
  fireEvent.click(entry);
  const input=screen.getByRole("textbox") as HTMLInputElement;
  input.value="unsaved";
  act(()=>parent.current!.close());
  fireEvent.click(entry);
  expect(screen.getByRole("textbox")).toBe(input);
  expect(input.value).toBe("unsaved");
  act(()=>parent.current!.close());
  await act(async()=>{});
  expect(input.isConnected).toBe(false);
  expect(entry.hasAttribute("aria-controls")).toBe(false);
});

it("does not reclaim focus from a sibling when resizing a closed menu",()=>{
  const parent=createRef<NavMenuInstance>();
  render(<><NavMenu ref={parent}><NavMenu.Item label="Edit" options={options}/></NavMenu><button>Elsewhere</button></>);
  fireEvent.click(button("Edit"));act(()=>parent.current!.close());
  act(()=>button("Elsewhere").focus());act(()=>parent.current!.resize());
  expect(document.activeElement).toBe(button("Elsewhere"));
});

it("uses committed props through retained handles and ignores them after unmount", () => {
  const root = createRef<NavMenuInstance>();
  const item = createRef<NavMenuItemInstance>();
  const active = vi.fn(), select = vi.fn(), valueChange = vi.fn(), openChange = vi.fn();
  const menu = (locked: boolean) => <NavMenu ref={root} popupContainer={false} onActiveItemChange={active}>
    <NavMenu.Item ref={item} name="region" label="Region"
      options={[{key:0,label:"North",disabled:locked}]} onSelect={select}
      onValueChange={valueChange} onOpenChange={openChange} />
  </NavMenu>;
  const view = render(menu(false));
  const retainedRoot = root.current!;
  const retainedItem = item.current!;
  view.rerender(menu(true));
  act(() => retainedItem.select(0));
  expect(valueChange).not.toHaveBeenCalled();

  view.rerender(menu(false));
  act(() => retainedItem.setOpen(true));
  act(() => retainedItem.select(0));
  expect(valueChange).toHaveBeenCalledExactlyOnceWith(0);
  expect(active.mock.calls).toEqual([["region"]]);
  expect(openChange.mock.calls).toEqual([[true], [false]]);
  expect(select).toHaveBeenCalledOnce();

  view.unmount();
  act(() => {
    retainedRoot.setActiveItem("elsewhere");
    retainedRoot.close();
    retainedItem.setOpen(true);
    retainedItem.select(0);
  });
  expect(active).toHaveBeenCalledOnce();
  expect(select).toHaveBeenCalledOnce();
  expect(valueChange).toHaveBeenCalledOnce();
  expect(openChange).toHaveBeenCalledTimes(2);
});

it("gives renderers the original records and distinguishes a selected leaf from its expanded parent",()=>{
  const root=options[0],leaf=root.children[1];
  const renderIcon=vi.fn(()=>null),renderOptionIcon=vi.fn(()=>null),renderOptionExtra=vi.fn(()=>null);
  render(<NavMenu size="lg"><NavMenu.Item options={options} defaultOpen defaultValue="0" renderIcon={renderIcon}
    renderOptionLabel={({option})=>"Option "+option.label} renderOptionIcon={renderOptionIcon} renderOptionExtra={renderOptionExtra}/></NavMenu>);
  expect(renderIcon).toHaveBeenCalledWith(expect.objectContaining({selectedOption:leaf,value:"0",open:true}));
  expect(renderOptionIcon).toHaveBeenCalledWith({option:root,active:false,expanded:true,level:0});
  expect(renderOptionExtra).toHaveBeenCalledWith({option:leaf,active:true,expanded:false,level:1});
  expect(button("Option South").getAttribute("aria-pressed")).toBe("true");
  expect(button("Option South").closest(".mp-nav-menu__popup")?.classList.contains("mp-nav-menu--lg")).toBe(true);
});

it("expires a rejected keyboard focus request before a later external opening",async()=>{
  const fixture=(open:boolean)=><><NavMenu.Item label="Filters" open={open} options={options}/><button>Elsewhere</button></>;
  const view=render(fixture(false));
  act(()=>button("Filters").focus());fireEvent.keyDown(button("Filters"),{key:"ArrowDown"});
  act(()=>button("Elsewhere").focus());await act(async()=>{});
  view.rerender(fixture(true));
  expect(document.activeElement).toBe(button("Elsewhere"));
});

it("keeps focus chosen by the caller during a close request",()=>{
  const elsewhere=createRef<HTMLButtonElement>();
  render(<><NavMenu.Item label="Actions" defaultOpen onOpenChange={open=>{if(!open)elsewhere.current?.focus();}}
    renderContent={({close})=><button onClick={close}>Done</button>}/><button ref={elsewhere}>Tasks</button></>);
  act(()=>button("Done").focus());fireEvent.click(button("Done"));
  expect(document.activeElement).toBe(elsewhere.current);
});

it.each([false, true])("shares one backdrop and preserves draft nodes when changing the active panel (external: %s)", external => {
  const destination = document.createElement("aside");
  document.body.append(destination);
  const change = vi.fn();
  try {
    render(<NavMenu popupContainer={external ? destination : false} onActiveItemChange={change}>
      <NavMenu.Item label="First" renderContent={() => <input aria-label="Draft" />}/>
      <NavMenu.Item label="Second" options={[{ key: "new", label: "New orders" }]}/>
    </NavMenu>);
    fireEvent.click(button("First"));
    const draft = screen.getByRole<HTMLInputElement>("textbox", { name: "Draft" });
    const mask = document.querySelector(".mp-overlay__backdrop")!;
    fireEvent.change(draft, { target: { value: "saved in panel" } });
    act(() => draft.focus());
    fireEvent.click(button("Second"));
    expect(document.querySelectorAll(".mp-overlay__backdrop")).toHaveLength(1);
    expect(document.querySelector(".mp-overlay__backdrop")).toBe(mask);
    expect(button("First").getAttribute("aria-expanded")).toBe("false");
    expect(button("Second").getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(button("First"));
    expect(screen.getByRole("textbox", { name: "Draft" })).toBe(draft);
    expect(draft.value).toBe("saved in panel");
    expect(document.querySelector(".mp-overlay__backdrop")).toBe(mask);
    fireEvent.pointerDown(mask);
    fireEvent.click(mask);
    expect(button("First").getAttribute("aria-expanded")).toBe("false");
    expect(change).not.toHaveBeenCalled();
  } finally {
    cleanup();
    destination.remove();
  }
});

it("keeps the shared layer within the visual viewport when the available height changes", () => {
  const viewport = Object.assign(new EventTarget(), { offsetTop: 18, offsetLeft: 6, width: 370, height: 520 });
  vi.stubGlobal("visualViewport", viewport);
  try {
    const { container } = render(<NavMenu popupContainer={false}>
      <NavMenu.Item label="Filters" options={options} />
    </NavMenu>);
    vi.spyOn(container.querySelector(".mp-nav-menu")!, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 96, 390, 48));
    fireEvent.click(button("Filters"));
    const overlay = container.querySelector<HTMLElement>(".mp-overlay")!;
    expect([overlay.style.top, overlay.style.left, overlay.style.width, overlay.style.height])
      .toEqual(["144px", "6px", "370px", "394px"]);
    viewport.height = 300;
    act(() => { viewport.dispatchEvent(new Event("resize")); });
    expect(overlay.style.height).toBe("174px");
  } finally {
    vi.unstubAllGlobals();
  }
});

it("moves the shared overlay between item containers without rebuilding either retained panel", () => {
  const left = document.createElement("aside"), right = document.createElement("aside");
  document.body.append(left, right);
  try {
    render(<NavMenu>
      <NavMenu.Item label="First" popupContainer={left} renderContent={() => <input aria-label="First notes" />}/>
      <NavMenu.Item label="Second" popupContainer={right} renderContent={() => <input aria-label="Second notes" />}/>
    </NavMenu>);
    fireEvent.click(button("First"));
    const mask = left.querySelector(".mp-overlay__backdrop")!;
    const first = screen.getByRole<HTMLInputElement>("textbox", { name: "First notes" });
    fireEvent.change(first, { target: { value: "keep me" } });
    fireEvent.click(button("Second"));
    expect(right.querySelector(".mp-overlay__backdrop")).toBe(mask);
    expect(right.contains(first)).toBe(true);
    expect(first.hidden || first.closest("[hidden]")).toBeTruthy();
    fireEvent.click(button("First"));
    expect(left.querySelector(".mp-overlay__backdrop")).toBe(mask);
    expect(screen.getByRole("textbox", { name: "First notes" })).toBe(first);
    expect(first.value).toBe("keep me");
  } finally {
    cleanup();
    left.remove();
    right.remove();
  }
});

it("closes a nested portal with its panel while the group stays open", async () => {
  render(<NavMenu popupContainer={false}>
    <NavMenu.Item label="First" defaultOpen renderContent={() =>
      <Trigger defaultOpen trigger="click" content={<button>Nested actions</button>}>
        <button>Open nested actions</button>
      </Trigger>
    }/>
    <NavMenu.Item label="Second" options={options}/>
  </NavMenu>);
  expect(await screen.findByRole("button",{name:"Nested actions"})).toBeTruthy();
  await act(async () => { fireEvent.click(button("Second")); });
  expect(screen.queryByRole("button",{name:"Nested actions"})).toBeNull();
  expect(button("Second").getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(button("Second"),{key:"Escape"});
  expect(button("Second").getAttribute("aria-expanded")).toBe("false");
});
