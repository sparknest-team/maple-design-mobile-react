import { act, useState } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import NavMenu from "..";

afterEach(cleanup);
const options=[{key:"alpha",label:"Alpha"}];
it.each([false,true])("preserves initial panel ownership, input state and server entry identity when disabled=%s",async disabled=>{
  const onOpenChange=vi.fn();
  function Fixture({later=false}:{later?:boolean}){
    return <NavMenu popupContainer={false}>
      <NavMenu.Item key="one" label="First" disabled={disabled} defaultOpen onOpenChange={onOpenChange} renderContent={()=><input aria-label="first draft"/>}/>
      <NavMenu.Item key="two" label="Second" defaultOpen onOpenChange={onOpenChange} renderContent={()=><input aria-label="second draft"/>}/>
      {later && <NavMenu.Item key="three" label="Third" defaultOpen options={options}/>}
    </NavMenu>;
  }
  const container=document.createElement("div");
  container.innerHTML=renderToString(<Fixture/>);
  document.body.append(container);
  const entries=()=>Array.from(container.querySelectorAll<HTMLButtonElement>("[data-nav-item]"));
  const expanded=()=>entries().map(entry=>entry.getAttribute("aria-expanded"));
  const buttons=entries(),expected=disabled ? ["false","true"] : ["true","false"];
  const draft=container.querySelector("input")!;
  const recover=vi.fn();
  let root:Root|undefined;
  try {
    expect(expanded()).toEqual(expected);
    const id=buttons[disabled?1:0].getAttribute("aria-controls")!;
    expect(document.getElementById(id)?.contains(draft)).toBe(true);
    expect((container.querySelector(".mp-overlay") as HTMLElement).style.top).toBe("var(--mp-nav-menu-height)");
    draft.value="unsaved";draft.focus();
    await act(async()=>{root=hydrateRoot(container,<Fixture/>,{onRecoverableError:recover});});
    expect(entries()[0]).toBe(buttons[0]);
    expect(expanded()).toEqual(expected);
    expect(container.querySelector("input")).toBe(draft);
    expect(draft.value).toBe("unsaved");expect(document.activeElement).toBe(draft);
    expect(onOpenChange).not.toHaveBeenCalled();
    await act(async()=>root!.render(<Fixture later/>));
    expect(expanded()).toEqual(["false","false","true"]);
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    expect(recover).not.toHaveBeenCalled();
  } finally {await act(async()=>root?.unmount());container.remove();}
});

it("omits dangling panel IDs in portal SSR, then points to the mounted panel after hydration",async()=>{
  const element=<NavMenu.Item defaultOpen label="State" options={options}/>;
  const container=document.createElement("div");container.innerHTML=renderToString(element);
  document.body.append(container);
  const button=container.querySelector("button")!;
  const recover=vi.fn();
  let root:Root|undefined;
  try {
    expect(button.hasAttribute("aria-controls")).toBe(false);
    await act(async()=>{root=hydrateRoot(container,element,{onRecoverableError:recover});});
    expect(document.getElementById(button.getAttribute("aria-controls")!)?.textContent).toContain("Alpha");
    expect(recover).not.toHaveBeenCalled();
  } finally {await act(async()=>root?.unmount());container.remove();}
});

it("requests closing the first entry when a controlled sibling is opened by its owner",()=>{
  function Fixture(){
    const [open,setOpen]=useState(false);
    return <><button onClick={()=>setOpen(true)}>Show second</button><NavMenu popupContainer={false}>
      <NavMenu.Item defaultOpen label="First" options={options}/>
      <NavMenu.Item open={open} onOpenChange={setOpen} label="Second" options={options}/>
    </NavMenu></>;
  }
  render(<Fixture/>);
  fireEvent.click(screen.getByRole("button",{name:"Show second"}));
  expect(screen.getByRole("button",{name:"First"}).getAttribute("aria-expanded")).toBe("false");
  expect(screen.getByRole("button",{name:"Second"}).getAttribute("aria-expanded")).toBe("true");
});

it.each([false,true])("follows a controlled panel when its custom content changes (initial %s)",initial=>{
  const content=()=> <input aria-label="Draft"/>;
  const fixture=(present:boolean)=><NavMenu.Item open label="Choices" popupContainer={false}
    renderContent={present ? content : undefined}>{scope=><span data-open={String(scope.open)}>Choices</span>}</NavMenu.Item>;
  const view=render(fixture(initial));
  for(const present of [initial,!initial,initial]){
    view.rerender(fixture(present));
    const trigger=screen.getByRole("button",{name:"Choices"});
    expect(trigger.getAttribute("aria-expanded")).toBe(present?"true":null);
    expect(trigger.firstElementChild?.getAttribute("data-open")).toBe(String(present));
    expect(!!screen.queryByRole("textbox",{name:"Draft"})).toBe(present);
  }
});

it("lets a newer opening request from a close callback win",()=>{
  const third:{current:import("..").NavMenuItemInstance|null}={current:null};
  const firstClose=vi.fn((open:boolean)=>{if(!open)third.current?.setOpen(true);});
  render(<NavMenu popupContainer={false}>
    <NavMenu.Item defaultOpen options={options} label="First" onOpenChange={firstClose}/>
    <NavMenu.Item options={options} label="Second"/>
    <NavMenu.Item ref={third} options={options} label="Third"/>
  </NavMenu>);
  fireEvent.click(screen.getByRole("button",{name:"Second"}));
  expect(firstClose.mock.calls).toEqual([[false]]);
  expect(["First","Second","Third"].map(name=>screen.getByRole("button",{name}).getAttribute("aria-expanded")))
    .toEqual(["false","false","true"]);
});

it("keeps a server-rendered draft and its focus while an entry suspends during hydration",async()=>{
  const {Suspense}=await import("react");
  let resolve!:()=>void;
  const pending=new Promise<void>(done=>{resolve=done;});
  let ready=true;
  function Entry(){
    if(!ready)throw pending;
    return <NavMenu.Item label="Draft" defaultOpen renderContent={()=><input aria-label="Notes"/>}/>;
  }
  const fixture=<NavMenu popupContainer={false}><Suspense fallback="Loading"><Entry/></Suspense></NavMenu>;
  const container=document.createElement("div");container.innerHTML=renderToString(fixture);
  document.body.append(container);
  const input=container.querySelector("input")!;
  const recover=vi.fn();
  let root:Root|undefined;
  try {
    input.value="before hydration";input.focus();ready=false;
    await act(async()=>{root=hydrateRoot(container,fixture,{onRecoverableError:recover});});
    expect(container.querySelector("input")).toBe(input);
    input.value="while waiting";
    await act(async()=>{ready=true;resolve();});
    expect(container.querySelector("input")).toBe(input);
    expect(input.value).toBe("while waiting");
    expect(document.activeElement).toBe(input);
    expect(recover).not.toHaveBeenCalled();
  } finally {await act(async()=>root?.unmount());container.remove();}
});

it("keeps both controlled decisions and their selection when both owners reject a root close",()=>{
  const root:{current:import("..").NavMenuInstance|null}={current:null};
  const first=vi.fn(),second=vi.fn(),selection=vi.fn();
  render(<NavMenu ref={root} popupContainer={false} activeItem="first" onActiveItemChange={selection}>
    <NavMenu.Item label="First" name="first" open options={options} onOpenChange={first}/>
    <NavMenu.Item label="Second" name="second" open options={options} onOpenChange={second}/>
  </NavMenu>);
  first.mockClear();second.mockClear();
  act(()=>root.current!.close());
  expect(first.mock.calls).toEqual([[false]]);expect(second.mock.calls).toEqual([[false]]);
  for(const name of ["First","Second"]){
    const entry=screen.getByRole("button",{name});
    expect(entry.getAttribute("aria-expanded")).toBe("true");
    expect(document.getElementById(entry.getAttribute("aria-controls")!)).toBeTruthy();
  }
  expect(selection).not.toHaveBeenCalled();
});

it("renders one group backdrop for two controlled inline panels and preserves both drafts during hydration", async () => {
  const fixture=<NavMenu popupContainer={false}>
    <NavMenu.Item label="First" open renderContent={()=><input aria-label="First note"/>}/>
    <NavMenu.Item label="Second" open renderContent={()=><input aria-label="Second note"/>}/>
  </NavMenu>;
  const container=document.createElement("div");
  container.innerHTML=renderToString(fixture);
  document.body.append(container);
  const [first,second]=container.querySelectorAll("input");
  const recover=vi.fn();
  let root:Root|undefined;
  try {
    expect(container.querySelectorAll(".mp-nav-menu__initial-backdrop")).toHaveLength(1);
    expect(container.querySelectorAll(".mp-overlay__backdrop")).toHaveLength(0);
    first.value="first draft";
    second.value="second draft";
    second.focus();

    await act(async()=>{root=hydrateRoot(container,fixture,{onRecoverableError:recover});});
    expect(container.querySelectorAll(".mp-nav-menu__initial-backdrop")).toHaveLength(0);
    expect(container.querySelectorAll(".mp-overlay__backdrop")).toHaveLength(1);
    expect([...container.querySelectorAll("input")]).toEqual([first,second]);
    expect([first.value,second.value]).toEqual(["first draft","second draft"]);
    expect(document.activeElement).toBe(second);
    expect(recover).not.toHaveBeenCalled();
  } finally {
    await act(async()=>root?.unmount());
    container.remove();
  }
});
