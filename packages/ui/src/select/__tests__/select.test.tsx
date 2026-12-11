import { flushSync } from "react-dom";
import { onTestFinished } from "vitest";
import { act, cleanup, createEvent, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { createRef, useState } from "react";
import Select, { Option, Optgroup, selectProps, type SelectInstance, type SelectProps } from "..";

afterEach(cleanup);

it.each([false, true])("keeps the reopened direct Select and its query during selection (multiple=%s)", async multiple => {
  const visibility = vi.fn(), queryChanged = vi.fn(), selected = vi.fn();
  function Owner() {
    const [open, setOpen] = useState(true);
    const [query, setQuery] = useState("Ha");
    const [value, setValue] = useState<SelectProps["value"]>(multiple ? [] : "");
    return <Select editMode="direct" open={open} value={value} inputValue={query} multiple={multiple}
      filterable={multiple ? true : {retainInputValue: true}} showExtraOptions={false}
      options={["Harbor", "Pier"]}
      onOpenChange={next => { visibility(next); setOpen(next); }}
      onInputValueChange={next => { queryChanged(next); setQuery(next); }}
      onValueChange={next => {
        selected(next);
        if (selected.mock.calls.length > 1) { setValue(next); return; }
        flushSync(() => { setValue(next); setOpen(false); });
        flushSync(() => { setQuery("Pi"); setOpen(true); });
        queryChanged.mockClear();
      }} />;
  }
  render(<Owner />);
  fireEvent.click(await screen.findByRole("option", {name: "Harbor"}));
  expect(queryChanged).not.toHaveBeenCalled();
  expect(visibility).not.toHaveBeenCalled();
  expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe("Pi");

  fireEvent.click(await screen.findByRole("option", {name: "Pier"}));
  expect(selected.mock.calls.map(([value]) => value)).toEqual(multiple ? [["Harbor"], ["Harbor", "Pier"]] : ["Harbor", "Pier"]);
  expect(visibility.mock.calls).toEqual(multiple ? [] : [[false]]);
});

it.each([["direct", false], ["direct", true], ["popup", false], ["popup", true]] as const)(
  "confirms the latest key in one batch (%s, scroll interaction: %s)",
  async (editMode, scroll) => {
    const changed = vi.fn();
    const options = ["North", { value: "Closed", disabled: true }, "West", "South"];
    render(<Select editMode={editMode} defaultOpen filterable defaultValue="North"
      options={options} onValueChange={changed} />);
    const field = screen.getByRole("combobox");
    const menu = screen.getByRole("listbox");
    act(() => {
      fireEvent.keyDown(field, { key: "ArrowDown" });
      if (scroll) fireEvent.wheel(menu);
      fireEvent.keyDown(field, { key: "ArrowDown" });
      fireEvent.keyDown(field, { key: "Enter" });
    });
    await waitFor(() => expect(changed).toHaveBeenCalledExactlyOnceWith("South"));
  },
);


it.each([["direct", false], ["direct", true], ["popup", false], ["popup", true]] as const)("repositions a resolved selected row in %s mode only while automatic scrolling is active", (editMode, manual) => {
  const props = { editMode, defaultOpen:true, filterable:true, scrollbar:false as const, defaultValue:"port" };
  const view = render(<Select {...props} options={[]} />);
  const input = screen.getByRole("combobox");
  const fallback = screen.getByRole("option", {name:"port"});
  const viewport = screen.getByRole("listbox").parentElement!;
  expect(input.getAttribute("aria-activedescendant")).toBe(fallback.id);
  Object.defineProperties(viewport, {clientHeight:{value:50}, offsetHeight:{value:50}});
  vi.spyOn(viewport, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 100, 50));
  // The resolved row keeps the same id and DOM node, but moves below disabled rows.
  vi.spyOn(fallback, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 120, 100, 20));
  const scrollTo = vi.fn();
  Object.defineProperty(viewport, "scrollTo", { value:scrollTo });
  if (manual) fireEvent.wheel(viewport);

  const options = [
    ...Array.from({length:6}, (_, i) => ({value:"closed-" + i, disabled:true})),
    {value:"port", label:"Harbor"},
  ];
  view.rerender(<Select {...props} options={options} />);
  expect(screen.getByRole("option", {name:"Harbor"})).toBe(fallback);
  expect(input.getAttribute("aria-activedescendant")).toBe(fallback.id);
  expect(scrollTo.mock.calls).toEqual(manual ? [] : [[0,90]]);
});

it.each([["direct", []], ["direct", ["Pier"]], ["popup", []], ["popup", ["Pier"]]] as const)(
  "activates the first enabled %s result after replacing options %j", async (editMode, initialOptions) => {
    const change = vi.fn();
    const props = {editMode, defaultOpen: true, filterable: true, defaultActiveFirstOption: false, onValueChange: change};
    const options = [{ value: "Disabled", disabled: true }, "Harbor", "Estuary"];
    const view = render(<Select {...props} options={initialOptions} />);
    const input = screen.getByRole("combobox");
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    fireEvent.keyDown(input, { key: "Enter" });
    expect(change).not.toHaveBeenCalled();

    view.rerender(<Select {...props} options={[...initialOptions]} />);
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);

    view.rerender(<Select {...props} options={options} />);
    const harbor = await screen.findByRole("option", { name: "Harbor" });
    expect(input.getAttribute("aria-activedescendant")).toBe(harbor.id);
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("Harbor"));
  },
);
it("opens the popup by default and commits one choice with the original pointer event", async () => {
  const change=vi.fn();
  render(<Select aria-label="Destination" onChange={change}><Select.OptGroup label="Ports" renderLabel={() => <strong>Coastal ports</strong>}>
    <Select.Option value={0} icon={<i aria-hidden="true">⚓</i>} suffix={<small>Ferry</small>}>Harbor</Select.Option><Option value="end">Estuary</Option>
  </Select.OptGroup></Select>);
  expect(Select.OptGroup).toBe(Optgroup);
  const field=screen.getByRole("button",{name:"Destination"});
  fireEvent.click(field);
  const harbor = within(screen.getByRole("group",{name:"Coastal ports"})).getByRole("option",{name:"Harbor Ferry"});
  expect(harbor.querySelector(".mp-select-option-icon")?.textContent).toBe("⚓");
  fireEvent.click(harbor);
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(field.textContent).toBe("Harbor");
  expect(change.mock.calls[0][0]).toBe(0);
  expect(change.mock.calls[0][1].type).toBe("click");
});

it("discards a multi-select draft on Escape, then publishes only the confirmed values", async () => {
  const change=vi.fn();
  render(<Select multiple defaultValue={["a"]} options={["a","b"]} onChange={change} aria-label="Stops"/>);
  const field=screen.getByRole("button",{name:"Stops"});
  fireEvent.click(field);
  fireEvent.click(screen.getByRole("option",{name:"b"}));
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("dialog"),{key:"Escape"});
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  fireEvent.click(field);
  expect(screen.getByRole("option",{name:"b"}).getAttribute("aria-selected")).toBe("false");
  fireEvent.click(screen.getByRole("option",{name:"b"}));
  const buttons=within(screen.getByRole("dialog")).getAllByRole("button");
  fireEvent.click(buttons[buttons.length-1]);
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(change.mock.calls[0][0]).toEqual(["a","b"]);
});

it("loads labels for the closed field and reuses that request when opening", async () => {
  const loader=vi.fn(async()=>[{label:"Harbor",value:"h"}]);
  render(<Select options={loader} value="h" aria-label="Stop"/>);
  await waitFor(()=>expect(screen.getByRole("button",{name:"Stop"}).textContent).toBe("Harbor"));
  fireEvent.click(screen.getByRole("button",{name:"Stop"}));
  expect(screen.getByRole("option",{name:"Harbor"}).getAttribute("aria-selected")).toBe("true");
  expect(loader).toHaveBeenCalledTimes(1);
});

it("keeps detail edits in the parent draft and confirms from the selected list", async () => {
  const change = vi.fn(), remove = vi.fn();
  render(<Select multiple clearable defaultValue={["a","b"]} options={["a",{value:"b",disabled:true}]}
    aria-label="Stops" onChange={change} onRemove={remove}/>);
  const field=screen.getByRole("button",{name:"Stops"});
  fireEvent.click(field);
  const panel=screen.getByRole("dialog",{name:"Stops"});
  const search=within(panel).getByRole("combobox");
  fireEvent.change(search,{target:{value:"a"}});
  const count=within(panel).getByRole("button",{name:/2/});
  expect(count.closest("footer")).not.toBeNull();
  expect(count.closest(".mp-select-dropdown")).toBeNull();
  fireEvent.click(count);
  const details=screen.getByRole("dialog",{name:/2/});
  expect(panel.querySelector(".mp-selected-options__options")?.contains(search)).toBe(true);
  expect((within(details).getByRole("button",{name:/b$/}) as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(within(details).getByRole("button",{name:/a$/}));
  expect(remove).toHaveBeenCalledWith("a");
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(details,{key:"Escape"});
  await waitFor(()=>expect(screen.queryByRole("dialog",{name:/1/})).toBeNull());
  expect(within(panel).getByRole("combobox")).toBe(search);
  expect((search as HTMLInputElement).value).toBe("a");
  expect(count.getAttribute("aria-expanded")).toBe("false");
  expect(within(panel).getByRole("option",{name:"a"}).getAttribute("aria-selected")).toBe("false");
  fireEvent.keyDown(panel,{key:"Escape"});
  fireEvent.click(field);
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button",{name:/2/}));
  const reopened=screen.getByRole("dialog",{name:/2/});
  fireEvent.click(within(reopened).getByRole("button",{name:/a$/}));
  fireEvent.click(within(reopened).getByRole("button",{name:/确认|确定|confirm/i}));
  await waitFor(()=>expect(change.mock.calls[0]?.[0]).toEqual(["b"]));
});

it("retains locked selections when clearing details and displays a rejected commit inside the detail dialog", async () => {
  const change=vi.fn(), guard=vi.fn().mockRejectedValueOnce(new Error("Try again")).mockResolvedValue(true);
  render(<Select multiple clearable defaultOpen defaultValue={["a","b"]} options={["a",{value:"b",disabled:true}]}
    beforeCommit={guard} onChange={change}/>);
  fireEvent.click(screen.getByRole("button",{name:/2/}));
  const details=screen.getByRole("dialog",{name:/2/});
  fireEvent.click(within(details).getByRole("button",{name:/清空|清除|clear/i}));
  const confirm=within(details).getByRole("button",{name:/确认|确定|confirm/i});
  const denied = createEvent.click(confirm);
  fireEvent(confirm, denied);
  expect((await within(details).findByRole("alert")).textContent).toBe("Try again");
  expect(change).not.toHaveBeenCalled();
  const accepted = createEvent.click(confirm);
  fireEvent(confirm, accepted);
  await waitFor(()=>expect(change.mock.calls[0]?.[0]).toEqual(["b"]));
  expect(guard.mock.calls.map(([, , context]) => context.event)).toEqual([denied, accepted]);
  expect(change.mock.calls[0][1]).toBe(accepted);
});

it.each(["direct","popup"] as const)("forwards the original %s list scroll and shows menu content according to filtered results", editMode => {
  const events: [string,Event][] = [];
  const props = {editMode,defaultOpen:true,filterable:true,options:["Harbor"],header:"Routes",footer:"End",
    renderEmpty:() => "No ports",onDropdownReachBottom:(e:Event) => events.push(["bottom",e]),
    onDropdownScroll:(e:Event) => events.push(["scroll",e])};
  const view=render(<Select {...props}/>);
  const viewport=screen.getByRole("listbox").parentElement!;
  Object.defineProperties(viewport,{clientHeight:{value:50},scrollHeight:{value:140}});
  viewport.scrollTop=89.5;
  fireEvent.scroll(viewport);
  expect(events.map(([name])=>name)).toEqual(["scroll"]);
  expect(events[0][1].target).toBe(viewport);
  viewport.scrollTop=90;
  fireEvent.scroll(viewport);
  expect(events.map(([name])=>name)).toEqual(["scroll","bottom","scroll"]);
  expect(events[1][1]).toBe(events[2][1]);
  expect(screen.getByText("Routes")).toBeTruthy();
  expect(screen.getByText("End")).toBeTruthy();
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"unknown"}});
  expect(screen.getByText("No ports")).toBeTruthy();
  expect(screen.queryByText("Routes")).toBeNull();
  expect(screen.queryByText("End")).toBeNull();
  view.rerender(<Select {...props} showHeaderOnEmpty showFooterOnEmpty/>);
  expect(screen.getByText("Routes")).toBeTruthy();
  expect(screen.getByText("End")).toBeTruthy();
});

it("disables popup clear during loading while allowing cancellation", () => {
  const clear=vi.fn();
  render(<Select loading clearable defaultOpen defaultValue="Harbor" onClear={clear}/>);
  const button=screen.getByRole("button",{name:/clear|清空|清除/i}) as HTMLButtonElement;
  expect(button.disabled).toBe(true);
  fireEvent.click(button);
  expect(clear).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("dialog"),{key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
});


it.each(["direct", "popup"] as const)("reveals the replacement keyboard target in a scrolled %s list", async editMode => {
  const oldOptions = Array.from({ length: 100 }, (_, index) => "Old " + index);
  const newOptions = [
    { value: "Closed", disabled: true },
    ...Array.from({ length: 99 }, (_, index) => "New " + index),
  ];
  const change = vi.fn();
  const props = {
    editMode, defaultOpen: true, filterable: true, defaultValue: "Old 99", showExtraOptions: false,
    virtualListProps: { height: 60, estimatedSize: 20, fixedSize: true, buffer: 0 },
    onValueChange: change,
  };
  const view = render(<Select {...props} options={oldOptions} />);
  const input = screen.getByRole("combobox");
  const active = () => document.getElementById(input.getAttribute("aria-activedescendant") ?? "");
  await waitFor(() => expect(active()?.textContent).toContain("Old 99"));
  const viewport = screen.getByRole("listbox").querySelector<HTMLElement>(".mp-virtual-list")!;
  expect(viewport.scrollTop).toBeGreaterThan(1000);
  fireEvent.wheel(viewport);

  view.rerender(<Select {...props} options={newOptions} />);
  await waitFor(() => expect(active()).toBe(screen.getByRole("option", { name: "New 0" })));
  expect(viewport.scrollTop).toBeLessThan(60);
  fireEvent.keyDown(input, {key: "Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("New 0"));
});

it.each(["direct","popup"] as const)("windows %s options and mounts a remote keyboard target before referring to it", async editMode => {
  const options=Array.from({length:200},(_,i)=>"Port "+i), change=vi.fn();
  render(<Select editMode={editMode} defaultOpen filterable options={options} defaultValue="Port 199"
    virtualListProps={{height:60,estimatedSize:20,fixedSize:true,buffer:1}} onValueChange={change}/>);
  const input=screen.getByRole("combobox");
  const active=()=>document.getElementById(input.getAttribute("aria-activedescendant") ?? "");
  await waitFor(()=>expect(active()?.textContent).toContain("Port 199"));
  expect(screen.getAllByRole("option").length).toBeLessThan(10);
  fireEvent.keyDown(input,{key:"ArrowDown"});
  await waitFor(()=>expect(active()?.textContent).toBe("Port 0"));
  fireEvent.keyDown(input,{key:"Enter"});
  await waitFor(()=>expect(change).toHaveBeenCalledWith("Port 0"));
});

it("drops the active descendant while its row is unmounted and forwards virtual bottom events in source order", async () => {
  const events:string[]=[];
  render(<Select editMode="direct" defaultOpen filterable options={Array.from({length:100},(_,i)=>i)}
    virtualListProps={{height:40,estimatedSize:20,buffer:0}} onDropdownScroll={()=>events.push("scroll")}
    onDropdownReachBottom={()=>events.push("bottom")}/>);
  const input=screen.getByRole("combobox"), viewport=screen.getByRole("listbox").querySelector<HTMLElement>(".mp-virtual-list")!;
  await waitFor(()=>expect(input.hasAttribute("aria-activedescendant")).toBe(true));
  Object.defineProperties(viewport,{scrollHeight:{value:2000},clientHeight:{value:40}});
  fireEvent.wheel(viewport);
  viewport.scrollTop=1959.5;
  fireEvent.scroll(viewport);
  await waitFor(()=>expect(input.hasAttribute("aria-activedescendant")).toBe(false));
  expect(events).toEqual(["scroll","bottom"]);
  expect(screen.getByRole("option",{name:"99"})).toBeTruthy();
  fireEvent.keyDown(input,{key:"ArrowDown"});
  await waitFor(()=>expect(document.getElementById(input.getAttribute("aria-activedescendant") ?? "")?.textContent).toBe("1"));
});

it("keeps choice labels independent of selected renderers and formats reading text with the chosen separator", () => {
  const props={multiple:true,value:[1,2],options:[{value:1,label:"One"},{value:2,label:"Two"}],
    formatLabel:(row:{label?:string})=>"["+row.label+"]",separator:" / "};
  const view=render(<Select {...props} readPretty/>);
  expect(screen.getByText("[One] / [Two]")).toBeTruthy();
  view.rerender(<Select {...props} editMode="direct" showTags={false} maxTagCount={1} defaultOpen
    renderLabel={row=><strong>{row.label}</strong>}/>);
  expect(screen.getByRole("option",{name:"One"})).toBeTruthy();
  expect(screen.getByRole("option",{name:"Two"})).toBeTruthy();
  expect(Array.from(document.querySelectorAll(".mp-select strong"),node=>node.textContent)).toEqual(["One","Two"]);
  expect(document.querySelector(".mp-select")?.textContent).toContain("One / Two");
  expect(screen.queryByText("+1")).toBeNull();
});

it("keeps an external popup's controls and active descendant under caller ownership", () => {
  const props={editMode:"direct" as const,defaultOpen:true,options:["Harbor"]};
  const view=render(<Select {...props} aria-haspopup="tree" aria-controls="ports"/>);
  const input=screen.getByRole("combobox");
  expect(input.getAttribute("aria-controls")).toBe("ports");
  expect(input.hasAttribute("aria-activedescendant")).toBe(false);
  view.rerender(<Select {...props} aria-haspopup="tree" aria-activedescendant="port-1"/>);
  expect(input.hasAttribute("aria-controls")).toBe(false);
  expect(input.getAttribute("aria-activedescendant")).toBe("port-1");
});

it("honors configured field defaults and keeps the menu's scroll viewport accessible", async () => {
  const ref=createRef<SelectInstance>(), change=vi.fn(), scroll=vi.fn(), bottom=vi.fn();
  expect(selectProps.defaultValue.default()).toBe("");
  expect(selectProps.defaultValue.default({multiple:true})).not.toBe(selectProps.defaultValue.default({multiple:true}));
  expect(selectProps.searchFields.default()).toEqual(["label"]);
  expect(selectProps.limit.validator(-1)).toBe(false);
  expect(selectProps.filterable.default({multiple:true})).toBe(true);
  Select.setPropsDefaults({editMode:"direct",size:"sm",openTriggerTarget:"icon",scrollbar:{type:"track",outerClass:"dock-menu"}});
  try {
    const props={ref,options:["Dock","Harbor"],defaultValue:"Dock",onValueChange:change,
      onDropdownScroll:scroll,onDropdownReachBottom:bottom,"aria-label":"Port"};
    const view=render(<Select {...props}/>);
    const input=screen.getByRole("combobox",{name:"Port"});
    expect(input.closest(".mp-field-decorator--size-sm")).toBeTruthy();
    ref.current!.focus();
    expect(document.activeElement).toBe(input);
    fireEvent.click(input);
    expect(input.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(screen.getByRole("button",{name:"Port"}));
    const list=await screen.findByRole("listbox");
    expect(list.closest(".dock-menu.mp-scrollbar-type-track")).toBeTruthy();
    fireEvent.scroll(list.closest(".mp-scrollbar-container")!);
    expect(scroll).toHaveBeenCalledOnce();
    expect(bottom).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("option",{name:"Harbor"}));
    expect(change).toHaveBeenLastCalledWith("Harbor");
    fireEvent.click(view.container.querySelector(".mp-select button[aria-label='清空']")!);
    expect(change).toHaveBeenLastCalledWith("");
    view.rerender(<Select {...props} scrollbar={false} clearable={false} open/>);
    expect(screen.getByRole("listbox").closest(".mp-scrollbar")).toBeNull();
  } finally {
    Select.setPropsDefaults({editMode:undefined,size:undefined,openTriggerTarget:undefined,scrollbar:undefined});
  }
});

it("resolves configured group and option props again for retained JSX", async () => {
  const rows = <Select.OptGroup><Select.Option/><Select.Option label="Explicit" value={1}/></Select.OptGroup>;
  const selected = vi.fn();
  const field = () => <Select editMode="direct" defaultOpen onValueChange={selected}>{rows}</Select>;
  Select.OptGroup.setPropsDefaults({label:"Places"});
  Select.Option.setPropsDefaults({label:"Harbor", value:0, disabled:true});
  onTestFinished(() => {
    Select.OptGroup.setPropsDefaults({label:undefined});
    Select.Option.setPropsDefaults({label:undefined, value:undefined, disabled:undefined});
  });
  const view = render(field());
  expect(await view.findByRole("group",{name:"Places"})).toBeTruthy();
  const harbor = view.getByRole("option",{name:"Harbor"});
  fireEvent.click(harbor);
  expect(selected).not.toHaveBeenCalled();
  Select.OptGroup.setPropsDefaults({label:"Ports"});
  Select.Option.setPropsDefaults({label:"Pier", disabled:false});
  view.rerender(field());
  expect(await view.findByRole("group",{name:"Ports"})).toBeTruthy();
  expect(view.getByRole("option",{name:"Explicit"})).toBeTruthy();
  fireEvent.click(view.getByRole("option",{name:"Pier"}));
  expect(selected.mock.calls).toEqual([[0]]);
});

it("preserves committed choices across direct, reading and deferred modes without replaying changes", async () => {
  const update = vi.fn(), change = vi.fn();
  const options = [{value:"h",label:"Harbor"}, {value:"p",label:"Pier"}];
  const field = (editMode: "direct" | "popup", readPretty = false) =>
    <Select aria-label="Stop" options={readPretty ? [] : options} defaultValue="h" editMode={editMode} readPretty={readPretty}
      onValueChange={update} onChange={change}/>;
  const view = render(field("direct"));
  fireEvent.keyDown(screen.getByRole("combobox"), {key:"Enter"});
  fireEvent.click(await screen.findByRole("option", {name:"Pier"}));
  view.rerender(field("direct", true));
  expect(screen.getByRole("group", {name:"Stop"}).textContent).toBe("Pier");
  view.rerender(field("popup"));
  const trigger = screen.getByRole("button", {name:"Stop"});
  expect(trigger.textContent).toBe("Pier");
  fireEvent.click(trigger);
  fireEvent.click(await screen.findByRole("option", {name:"Harbor"}));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  view.rerender(field("direct"));
  fireEvent.keyDown(screen.getByRole("combobox"), {key:"Enter"});
  expect((await screen.findByRole("option", {name:"Harbor"})).getAttribute("aria-selected")).toBe("true");
  expect(update.mock.calls).toEqual([["p"], ["h"]]);
  expect(change.mock.calls.map(([value]) => value)).toEqual(["p","h"]);
});

it("clears from a custom direct-mode button once without opening the menu", () => {
  const change = vi.fn(), clear = vi.fn(), open = vi.fn();
  render(<Select editMode="direct" multiple options={[{value:"locked",disabled:true},"free"]}
    defaultValue={["locked","free"]} clearable onValueChange={change} onClear={clear} onOpenChange={open}
    renderClearIcon={({buttonProps}) => <button {...buttonProps}>Reset stops</button>}/>);
  const button = screen.getByText("Reset stops");
  expect(button.getAttribute("aria-label")).toBeTruthy();
  const click = new MouseEvent("click", {bubbles:true});
  fireEvent(button, click);
  expect(change.mock.calls).toEqual([[["locked"]]]);
  expect(clear.mock.calls).toEqual([[click]]);
  expect(open).not.toHaveBeenCalled();
});

it("switches direct field icons with keyboard navigation and preserves the list association", () => {
  render(<Select editMode="direct" filterable options={["Pier"]} aria-label="Port"
    renderArrowIcon={({focus, menuOpen}) => <span>{[focus,menuOpen].join("/")}</span>}
    renderSearchIcon={() => <span>Search ports</span>}/>);
  const trigger = screen.getByRole("button", {name:"Port"});
  expect(trigger.textContent).toBe("false/false");
  fireEvent.click(trigger);
  expect(trigger.textContent).toBe("Search ports");
  expect(trigger.getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  const input = screen.getByRole("combobox");
  expect(document.activeElement).toBe(input);
  fireEvent.keyDown(input, {key:"Escape"});
  expect(trigger.textContent).toBe("true/false");
  fireEvent.blur(input);
  expect(trigger.textContent).toBe("false/false");
});

it("replaces the selected region while keeping single search and multiple removal available", () => {
  const content = () => <strong>Custom selection</strong>;
  const page = render(<Select editMode="direct" filterable defaultValue="Pier" options={["Pier","Hill"]}
    renderSelected={content} renderLabel={() => "Individual label"}/>);
  const field = screen.getByRole("combobox") as HTMLInputElement;
  expect(screen.getByText("Custom selection")).toBeTruthy();
  expect(screen.queryByText("Individual label")).toBeNull();
  expect(field.value).toBe("");
  fireEvent.change(field, {target:{value:"Hi"}});
  expect(field.value).toBe("Hi");
  expect(screen.queryByText("Custom selection")).toBeNull();
  fireEvent.keyDown(field, {key:"Escape"});
  expect(screen.getByText("Custom selection")).toBeTruthy();
  page.unmount();
  render(<Select editMode="direct" multiple clearable defaultValue={["Pier"]} options={["Pier"]}
    renderSelected={content}/>);
  expect(screen.getByText("Custom selection")).toBeTruthy();
  expect(screen.getByRole("combobox").closest(".mp-select")?.textContent).not.toContain("Pier");
  fireEvent.keyDown(screen.getByRole("combobox"), {key:"Backspace"});
  expect(screen.queryByText("Custom selection")).toBeNull();
});

it("renders the custom loading icon only for the default busy field", () => {
  const draw = (loading: boolean, loadingMode: "line" | "default") => <Select editMode="direct"
    loading={loading} loadingMode={loadingMode} loadingIcon={<span>Loading routes</span>} options={["Pier"]}/>;
  const page = render(draw(true, "default"));
  expect(screen.getByText("Loading routes").closest('[aria-hidden="true"]')).toBeTruthy();
  expect(screen.getByRole("combobox").getAttribute("aria-busy")).toBe("true");
  expect(page.container.querySelector("[data-field-open-trigger]")).toBeNull();
  page.rerender(draw(true, "line"));
  expect(screen.queryByText("Loading routes")).toBeNull();
  expect(page.container.querySelector("[data-field-open-trigger]")).toBeTruthy();
  expect(page.container.querySelector('[class$="__loading-line"]')).toBeTruthy();
  page.rerender(draw(false, "default"));
  expect(screen.queryByText("Loading routes")).toBeNull();
  expect(page.container.querySelector('[class$="__loading-line"]')).toBeNull();
});

it("anchors a custom trigger and supports keyboard selection on that button", () => {
  const changed = vi.fn();
  render(<Select editMode="direct" options={["Pier","Hill"]} aria-label="Delivery stop"
    onValueChange={changed} renderTrigger={({buttonProps,text}) => <button {...buttonProps}>{text || "Choose"}</button>}/>);
  const button = screen.getByRole("combobox", {name:"Delivery stop"});
  expect(button.tagName).toBe("BUTTON");
  button.focus();
  fireEvent.keyDown(button,{key:"ArrowDown"});
  expect(button.getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  expect(document.getElementById(button.getAttribute("aria-activedescendant") ?? "")?.textContent).toBe("Pier");
  fireEvent.keyDown(button,{key:"Enter"});
  expect(changed.mock.calls).toEqual([["Pier"]]);
  expect(button.textContent).toBe("Pier");
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(button);
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(button,{key:"Escape"});
  expect(button.getAttribute("aria-expanded")).toBe("false");
});

it("keeps a query typed with icon-only opening until the user opens the menu", async () => {
  const load = vi.fn(async (query: string) => query ? ["Pier"] : ["Harbor"]);
  const opened = vi.fn(), search = vi.fn();
  render(<Select editMode="direct" openTriggerTarget="icon" filterable placeholder="Find a stop"
    options={load} searchDelay={0} onOpenChange={opened} onSearch={search}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  await waitFor(() => expect(input.getAttribute("aria-busy")).not.toBe("true"));
  fireEvent.change(input,{target:{value:"Pi"}});
  expect(input.value).toBe("Pi");
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(opened).not.toHaveBeenCalled();
  expect(search).not.toHaveBeenCalled();
  expect(load.mock.calls).toEqual([["", expect.anything()]]);
  fireEvent.click(screen.getByRole("button",{name:"Find a stop"}));
  expect(await screen.findByRole("option",{name:"Pier"})).toBeTruthy();
  expect(search.mock.calls).toEqual([["Pi"]]);
  expect(load.mock.calls).toEqual([["", expect.anything()], ["Pi",expect.anything()]]);
});

it.each([false,true])("waits for a controlled menu to close before clearing its query (retain: %s)", retainInputValue => {
  const requested = vi.fn(), queryChanged = vi.fn();
  const draw = (open: boolean) => <Select editMode="direct" open={open} options={["Pier","Harbor"]}
    defaultValue="Harbor" filterable={{retainInputValue}} onOpenChange={requested} onInputValueChange={queryChanged}/>;
  const page = render(draw(true));
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input,{target:{value:"Pi"}});
  fireEvent.keyDown(input,{key:"Escape"});
  expect(requested.mock.calls).toEqual([[false]]);
  expect(input.getAttribute("aria-expanded")).toBe("true");
  expect(input.value).toBe("Pi");
  expect(queryChanged.mock.calls).toEqual([["Pi"]]);
  page.rerender(draw(false));
  expect(input.value).toBe(retainInputValue ? "Pi" : "Harbor");
  expect(queryChanged.mock.calls).toEqual(retainInputValue ? [["Pi"]] : [["Pi"],[""]]);
  page.rerender(draw(true));
  expect(input.value).toBe(retainInputValue ? "Pi" : "");
});

it.each(["uncontrolled", "accepted", "refused"] as const)(
  "invalidates old options on dismissal and preserves the visibility owner (%s)",
  async (visibility) => {
    const changed = vi.fn();
    const requested = vi.fn();
    function Fixture() {
      const [open, setOpen] = useState(true);
      return <Select editMode="direct" unmountOnClose={false} defaultOpen filterable
        open={visibility === "uncontrolled" ? undefined : open}
        options={["Harbor", "West"]} onValueChange={changed}
        onOpenChange={next => {
          requested(next);
          if (visibility === "accepted") setOpen(next);
        }}/>;
    }
    render(<Fixture/>);
    const field = screen.getByRole("combobox");
    const west = await screen.findByRole("option", { name: "West" });

    act(() => {
      fireEvent.keyDown(field, { key: "Escape" });
      fireEvent.keyDown(field, { key: "Enter" });
      fireEvent.click(west);
    });
    expect(changed).not.toHaveBeenCalled();
    expect(requested.mock.calls).toEqual([[false]]);
    await act(async () => {});
    expect(field.getAttribute("aria-expanded")).toBe(visibility === "refused" ? "true" : "false");

    if (visibility !== "refused") {
      fireEvent.click(west);
      fireEvent.keyDown(field, { key: "Enter" });
    }
    expect(changed).not.toHaveBeenCalled();
    fireEvent.click(await screen.findByRole("option", { name: "West" }));
    expect(changed).toHaveBeenCalledExactlyOnceWith("West");
  },
);
