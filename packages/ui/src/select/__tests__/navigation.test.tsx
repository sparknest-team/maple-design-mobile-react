import { useState, type KeyboardEvent } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { OptionList, optionId } from "../OptionList";
import { optionCatalog, optionKey, type SelectOption } from "../options";
import { useSelectNavigation } from "../useSelectNavigation";

afterEach(cleanup);
function Editor({options, choose, loading, onKeyDown, selected="late", initiallyOpen=true}:
  {options:SelectOption[]; choose:(value:unknown,event:Event)=>void; loading?:boolean; onKeyDown?:(event:KeyboardEvent)=>void;
    selected?:string; initiallyOpen?:boolean}) {
  const [open,setOpen] = useState(initiallyOpen);
  const [viewport,setViewport] = useState<HTMLDivElement | null>(null);
  const {entries} = optionCatalog(options);
  const nav = useSelectNavigation({entries,open,listId:"list",selectedKey:optionKey(selected),viewport,loading,
    onChoose:(option,event)=>choose(option.value,event),onOpenChange:setOpen});
  return <><input role="combobox" aria-expanded={open} aria-controls={open ? "list" : undefined}
    aria-activedescendant={nav.activeKey ? optionId("list",nav.activeKey) : undefined}
    onKeyDown={event=>{onKeyDown?.(event);nav.keyDown(event);}}/>
    {open && <div ref={setViewport} onWheel={nav.cancelInitialScroll}><OptionList id="list" entries={entries}
      selected={new Set()} activeKey={nav.activeKey} onActive={nav.setActive} onChoose={()=>{}}/></div>}</>;
}
const active = () => document.getElementById(screen.getByRole("combobox").getAttribute("aria-activedescendant") ?? "")?.textContent;

it("activates a selected option arriving late until the user navigates or scrolls", () => {
  const choose=vi.fn();
  const view=render(<Editor options={["first"]} choose={choose}/>);
  expect(active()).toBe("first");
  view.rerender(<Editor options={["first","late"]} choose={choose}/>);
  expect(active()).toBe("late");
  view.unmount();
  const other=render(<Editor options={["first","second"]} choose={choose}/>);
  fireEvent.keyDown(screen.getByRole("combobox"),{key:"ArrowDown"});
  other.rerender(<Editor options={["first","late","second"]} choose={choose}/>);
  expect(active()).toBe("second");
  other.unmount();
  const scrolled=render(<Editor options={["first"]} choose={choose}/>);
  fireEvent.wheel(screen.getByRole("listbox"));
  scrolled.rerender(<Editor options={["first","late"]} choose={choose}/>);
  expect(active()).toBe("first");
});

it("wraps around disabled choices, honors canceled and composing keys, and closes with Escape", () => {
  const options=["a",{value:"b",disabled:true},"c"], choose=vi.fn();
  const view=render(<Editor options={options} choose={choose} initiallyOpen={false} onKeyDown={event=>event.preventDefault()}/>);
  const input=screen.getByRole("combobox");
  fireEvent.keyDown(input,{key:"Enter"});
  expect(screen.queryByRole("listbox")).toBeNull();
  view.rerender(<Editor options={options} choose={choose}/>);
  fireEvent.keyDown(input,{key:"Enter"});
  expect(active()).toBe("a");
  fireEvent.keyDown(input,{key:"ArrowUp"});
  expect(active()).toBe("c");
  fireEvent.keyDown(input,{key:"Enter",isComposing:true});
  fireEvent.keyDown(input,{key:"Enter",keyCode:229});
  expect(choose).not.toHaveBeenCalled();
  fireEvent.keyDown(input,{key:"Enter"});
  expect(choose.mock.calls[0][0]).toBe("c");
  fireEvent.keyDown(input,{key:"ArrowDown"});
  expect(active()).toBe("a");
  fireEvent.keyDown(input,{key:"Escape"});
  expect(screen.queryByRole("listbox")).toBeNull();
});

it("activates the first enabled remote result and scrolls only the scaled list viewport", () => {
  const choose=vi.fn();
  const view=render(<Editor options={[]} choose={choose}/>);
  view.rerender(<Editor options={[{value:"disabled",disabled:true},"a","b"]} choose={choose}/>);
  expect(active()).toBe("a");
  const viewport=screen.getByRole("listbox").parentElement!;
  Object.defineProperties(viewport,{clientTop:{value:2},clientHeight:{value:100},offsetHeight:{value:104},scrollTop:{value:8}});
  vi.spyOn(viewport,"getBoundingClientRect").mockReturnValue({top:20,height:208} as DOMRect);
  const scroll=vi.fn();
  Object.defineProperty(viewport,"scrollTo",{value:scroll});
  vi.spyOn(screen.getByRole("option",{name:"b"}),"getBoundingClientRect").mockReturnValue({top:220,bottom:264} as DOMRect);
  fireEvent.keyDown(screen.getByRole("combobox"),{key:"ArrowDown"});
  expect(scroll).toHaveBeenCalledWith(0,28);
});
