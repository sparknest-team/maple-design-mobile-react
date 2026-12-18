import { createRef } from "react";
import { flushSync } from "react-dom";
import { Form, type FormInstance } from "../../form";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader, CascaderPanel, cascaderProps, cascaderPanelProps, type CascaderInstance } from "../index";

afterEach(cleanup);

it("blocks portaled choices and lazy expansion when the native fieldset is disabled", async () => {
  const change = vi.fn(), open = vi.fn();
  const load = vi.fn<import("../use-lazy-options").CascaderLoader>();
  const view = render(<fieldset>
    <Cascader editMode="direct" aria-label="Delivery" defaultOpen popupContainer={document.body}
      options={[{value:"north",label:"North",isLeaf:true}, {value:"east",label:"East",isLeaf:false}]}
      loadMore={load} onValueChange={change} onOpenChange={open}/>
  </fieldset>);
  const fieldset = view.container.querySelector("fieldset")!;
  const field = view.getByRole("combobox", {name:"Delivery"});
  const north = view.getByRole("menuitemradio", {name:"North"});
  const branch = view.getByRole("menuitem", {name:"East"});
  expect(fieldset.contains(north)).toBe(false);
  await act(async () => {
    fieldset.disabled = true;
    fireEvent.click(branch);
    fireEvent.click(north);
  });
  expect(load).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(open.mock.calls).toEqual([[false]]);
  expect(field.getAttribute("aria-expanded")).toBe("false");
  await act(async () => { fieldset.disabled = false; });
  expect(field.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(field);
  fireEvent.click(view.getByRole("menuitem", {name:"East"}));
  expect(load).toHaveBeenCalledOnce();
  await act(async () => {
    fieldset.disabled = true;
    load.mock.calls[0][1]([{value:"port",label:"Port",isLeaf:true}]);
  });
  expect(view.queryByRole("menuitemradio", {name:"Port"})).toBeNull();
  expect(change).not.toHaveBeenCalled();
  await act(async () => { fieldset.disabled = false; });
  fireEvent.click(field);
  fireEvent.click(view.getByRole("menuitem", {name:"East"}));
  expect(load).toHaveBeenCalledTimes(2);
  expect(view.queryByRole("menuitemradio", {name:"Port"})).toBeNull();
  fireEvent.click(view.getByRole("menuitemradio", {name:"North"}));
  expect(change).toHaveBeenCalledExactlyOnceWith("north");
});

const options = [{value:"east", label:"East", children:[{value:"port", label:"Port"}]}];

it.each(["click", "hover"] as const)("uses Enter on the open combobox to load the active branch with %s expansion", async expandTrigger => {
  const loadMore = vi.fn<import("../use-lazy-options").CascaderLoader>();
  const change = vi.fn();
  const onKeyDown = vi.fn((event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" && onKeyDown.mock.calls.length === 1) event.preventDefault();
  });
  render(<Cascader editMode="direct" filterable defaultOpen aria-label="Destination"
    options={[{value: "east", label: "East", isLeaf: false}]} pathMode expandTrigger={expandTrigger}
    loadMore={loadMore} onValueChange={change} onKeyDown={onKeyDown}/>);
  const field = screen.getByRole("combobox", {name: "Destination"});
  const branch = screen.getByRole("menuitem", {name: "East"});
  act(() => field.focus());
  fireEvent.keyDown(field, {key: "Enter"});
  expect(loadMore).not.toHaveBeenCalled();

  expect(fireEvent.keyDown(field, {key: "Enter"})).toBe(false);
  expect(onKeyDown).toHaveBeenCalledTimes(2);
  expect(loadMore).toHaveBeenCalledTimes(1);
  expect(branch.getAttribute("aria-busy")).toBe("true");
  expect(change).not.toHaveBeenCalled();

  await act(async () => loadMore.mock.calls[0][1]([{value: "port", label: "Port", isLeaf: true}]));
  expect(branch.hasAttribute("aria-busy")).toBe(false);
  expect(document.activeElement).toBe(field);
  fireEvent.click(screen.getByRole("menuitemradio", {name: "Port"}));
  expect(change).toHaveBeenCalledExactlyOnceWith(["east", "port"]);
});

it.each([
  ["open", "normal"], ["closed", "normal"], ["closed", "controlled"],
  ["closed", "prevented"], ["closed", "moved"], ["closed", "no-close"], ["closed", "no-restore"],
] as const)("preserves Escape focus ownership in a %s shadow root (%s)", async (mode, scenario) => {
  const host = document.body.appendChild(document.createElement("div"));
  const shadow = host.attachShadow({mode});
  const mount = shadow.appendChild(document.createElement("div"));
  const outside = document.body.appendChild(document.createElement("button"));
  const onOpenChange = vi.fn((open: boolean) => {
    if (!open && scenario === "moved") outside.focus();
  });
  const view = render(<Cascader editMode="direct" aria-label="Regions" popupContainer={false}
    options={[{value:"east", label:"East"}]}
    {...(scenario === "controlled" ? {open:true} : {defaultOpen:true})}
    triggerProps={scenario === "no-close" ? {escToClose:false} : scenario === "no-restore" ? {restoreFocus:false} : undefined}
    onKeyDown={event => { if (scenario === "prevented" && event.key === "Escape") event.preventDefault(); }}
    onOpenChange={onOpenChange} />, {container:mount});
  try {
    const field = mount.querySelector<HTMLElement>('[role="combobox"]')!;
    const option = mount.querySelector<HTMLElement>('[data-cascader-key]')!;
    act(() => option.focus());
    expect(shadow.activeElement).toBe(option);
    await act(async () => fireEvent.keyDown(option, {key:"Escape", composed:true}));

    const staysOpen = scenario === "controlled" || scenario === "prevented" || scenario === "no-close";
    expect(field.getAttribute("aria-expanded")).toBe(String(staysOpen));
    expect(onOpenChange.mock.calls).toEqual(scenario === "prevented" || scenario === "no-close" ? [] : [[false]]);
    expect(document.activeElement === outside).toBe(scenario === "moved");
    expect(shadow.activeElement === field).toBe(!staysOpen && scenario !== "no-restore" && scenario !== "moved");
    expect(!staysOpen || shadow.activeElement === option).toBe(true);
  } finally {
    view.unmount();
    host.remove();
    outside.remove();
  }
});

it.each([
  ["panel", false], ["panel", true], ["direct", false], ["direct", true],
] as const)("keeps consecutive path choices in %s mode (controlled=%s)", async (mode, controlled) => {
  const picked = vi.fn((_value: unknown) => {
    if (picked.mock.calls.length === 1) fireEvent.click(screen.getByRole("menuitemcheckbox", { name: /Beta/ }));
  });
  const props = {
    multiple: true, pathMode: true, options: [{ value: "a", label: "Alpha" }, { value: "b", label: "Beta" }],
    onValueChange: picked,
    ...(controlled ? { value: [] } : {}),
  };
  render(mode === "panel" ? <CascaderPanel {...props} /> : <Cascader {...props} editMode="direct" defaultOpen />);
  fireEvent.click(await screen.findByRole("menuitemcheckbox", { name: /Alpha/ }));
  expect(picked.mock.calls.map(([value]) => value)).toEqual(controlled ? [[["a"]], [["b"]]] : [[["a"]], [["a"], ["b"]]]);
  const expected = controlled ? "false" : "true";
  expect(screen.getByRole("menuitemcheckbox", { name: /Alpha/ }).getAttribute("aria-checked")).toBe(expected);
  expect(screen.getByRole("menuitemcheckbox", { name: /Beta/ }).getAttribute("aria-checked")).toBe(expected);
});

it.each([true, false])("Backspace removes the last removable choice with filterable=%s", filterable => {
  const onValueChange = vi.fn(), onChange = vi.fn(), onOpenChange = vi.fn();
  render(<Cascader editMode="direct" aria-label="Regions" multiple pathMode showTags={false} filterable={filterable}
    defaultValue={[["east","port"],["east","hill"],["east","closed"]]}
    options={[{value:"east", label:"East", children:[
      {value:"port", label:"Port"}, {value:"hill", label:"Hill"}, {value:"closed", label:"Closed", disabled:true},
    ]}]} onValueChange={onValueChange} onChange={onChange} onOpenChange={onOpenChange}/>);
  const field = screen.getByRole("combobox", {name:"Regions"});
  expect(fireEvent.keyDown(field, {key:"Backspace"})).toBe(false);
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith([["east","port"],["east","closed"]]);
  expect(onChange).toHaveBeenCalledExactlyOnceWith([["east","port"],["east","closed"]]);
  expect(onOpenChange).not.toHaveBeenCalled();
  fireEvent.keyDown(field, {key:"Backspace"});
  expect(onValueChange).toHaveBeenLastCalledWith([["east","closed"]]);
  expect(fireEvent.keyDown(field, {key:"Backspace"})).toBe(true);
  expect(onValueChange).toHaveBeenCalledTimes(2);
});

it("keeps the selection during search, loading, read-only, composition and cancelled key handling", () => {
  const onValueChange = vi.fn();
  const field = (props = {}) => <Cascader editMode="direct" multiple filterable aria-label="Regions"
    defaultValue={["port"]} options={[{value:"port",label:"Port"}]} onValueChange={onValueChange} {...props}/>;
  const view = render(field({inputValue:"query"}));
  const control = screen.getByRole("combobox", {name:"Regions"});
  fireEvent.keyDown(control, {key:"Backspace"});
  view.rerender(field({inputValue:"",loading:true}));
  fireEvent.keyDown(control, {key:"Backspace"});
  view.rerender(field({inputValue:"",readOnly:true}));
  fireEvent.keyDown(control, {key:"Backspace"});
  view.rerender(field({inputValue:"",onKeyDown:(event:React.KeyboardEvent<HTMLElement>) => event.preventDefault()}));
  fireEvent.keyDown(control, {key:"Backspace"});
  view.rerender(field({inputValue:""}));
  fireEvent.compositionStart(control);
  fireEvent.keyDown(control, {key:"Backspace"});
  fireEvent.compositionEnd(control);
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.keyDown(control, {key:"Backspace"});
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith([]);
});

it("focuses the direct field without opening and commits a single path from its anchored menu", () => {
  const ref = createRef<CascaderInstance>(), events: unknown[] = [];
  render(<Cascader ref={ref} editMode="direct" options={options} pathMode aria-label="Region"
    onChange={value => events.push(value)} onOpenChange={open => events.push(open)} />);
  const field = screen.getByRole("combobox", {name:"Region"});
  act(() => ref.current!.focus());
  expect(document.activeElement).toBe(field);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(field);
  fireEvent.click(screen.getByRole("menuitem", {name:"East"}));
  fireEvent.click(screen.getByRole("menuitemradio", {name:"Port"}));
  expect(events).toEqual([true, ["east","port"], false]);
  expect(field.parentElement?.querySelector(".mp-selection-field__label")?.textContent).toBe("East / Port");
  expect(field.getAttribute("aria-expanded")).toBe("false");
});

it("publishes multiple direct selections immediately, keeping the menu open until dismissal", () => {
  const change = vi.fn();
  render(<Cascader editMode="direct" multiple options={options} defaultOpen onChange={change} />);
  fireEvent.click(screen.getByRole("checkbox", {name:"East"}));
  expect(change).toHaveBeenCalledExactlyOnceWith(["port"]);
  const field = screen.getByRole("combobox");
  expect(field.getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(document.body);
  expect(field.getAttribute("aria-expanded")).toBe("false");
  expect(field.closest(".mp-field-decorator")?.textContent).toContain("East / Port");
});

it("keeps controlled values with the owner and prevents edits when read-only", () => {
  const change = vi.fn();
  const fieldProps = {editMode:"direct" as const, options, clearable:true, value:"port", onChange:change};
  const view = render(<Cascader {...fieldProps} />);
  fireEvent.click(screen.getByRole("button", {name:/清空|Clear/}));
  expect(change).toHaveBeenCalledExactlyOnceWith("");
  expect(screen.getByRole("combobox").parentElement?.querySelector(".mp-selection-field__label")?.textContent).toBe("East / Port");
  view.rerender(<Cascader {...fieldProps} readOnly />);
  fireEvent.click(screen.getByRole("combobox"));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.queryByRole("button", {name:/清空|Clear/})).toBeNull();
});

it("applies panel and field defaults independently and preserves explicit overrides", () => {
  expect(cascaderPanelProps.defaultValue.default()).toBe("");
  expect(cascaderProps.defaultValue.default({pathMode:true})).toBeUndefined();
  expect(cascaderProps.defaultValue.default({multiple:true})).not.toBe(cascaderProps.defaultValue.default({multiple:true}));
  expect(cascaderPanelProps.options.default()).not.toBe(cascaderPanelProps.options.default());
  expect(cascaderProps.options.default).toBeUndefined();
  const root=createRef<HTMLDivElement>(), changed=vi.fn();
  Cascader.CascaderPanel.setPropsDefaults({options,pathMode:true});
  Cascader.setPropsDefaults({editMode:"direct",size:"sm",status:"danger",textAlign:"right"});
  try {
    const view=render(<><CascaderPanel ref={root} onChange={changed}/><Cascader aria-label="Region"/></>);
    fireEvent.click(screen.getByRole("menuitem",{name:"East"}));
    fireEvent.click(screen.getByRole("menuitemradio",{name:"Port"}));
    expect(changed).toHaveBeenCalledExactlyOnceWith(["east","port"]);
    expect(root.current?.contains(screen.getByRole("menuitemradio",{name:"Port"}))).toBe(true);
    const field=screen.getByRole("combobox",{name:"Region"});
    expect(field.closest(".mp-field-decorator--size-sm")).toBeTruthy();
    expect(field.style.textAlign).toBe("right");
    expect(field.getAttribute("aria-invalid")).toBe("true");
    view.rerender(<Cascader status="default" size="lg"/>);
    expect(screen.getByRole("combobox").hasAttribute("aria-invalid")).toBe(false);
    expect(screen.getByRole("combobox").closest(".mp-field-decorator--size-lg")).toBeTruthy();
  } finally {
    CascaderPanel.setPropsDefaults({options:undefined,pathMode:undefined});
    Cascader.setPropsDefaults({editMode:undefined,size:undefined,status:undefined,textAlign:undefined});
  }
});

it("moves keyboard focus across virtual windows and commits the last enabled option", () => {
  const change=vi.fn();
  const ports=Array.from({length:120},(_,index)=>({label:"Port "+index,value:index,disabled:index===119}));
  render(<Cascader editMode="direct" defaultOpen options={ports} onChange={change}
    virtualListProps={{height:90,estimatedSize:30,buffer:1,fixedSize:true}}/>);
  const first=screen.getByRole("menuitemradio",{name:"Port 0"});
  expect(screen.queryByRole("menuitemradio",{name:"Port 118"})).toBeNull();
  act(()=>first.focus());
  fireEvent.keyDown(first,{key:"ArrowUp"});
  const last=screen.getByRole("menuitemradio",{name:"Port 118"});
  expect(document.activeElement).toBe(last);
  expect(screen.queryByRole("menuitemradio",{name:"Port 0"})).toBeNull();
  fireEvent.keyDown(last,{key:"Enter"});
  expect(change).toHaveBeenCalledExactlyOnceWith(118);
});

it("renders field adornments and clears a selection once through a custom button", () => {
  const change = vi.fn(), clear = vi.fn();
  render(<Cascader editMode="direct" defaultValue="port" options={options} clearable
    prefix={<span>From</span>} suffix={<span>Zone</span>}
    renderClearIcon={({buttonProps}) => <button {...buttonProps} aria-label="Reset region">×</button>}
    onChange={change} onClear={clear} />);
  expect(screen.getByText("From")).toBeTruthy();
  expect(screen.getByText("Zone")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name:"Reset region"}));
  expect(change).toHaveBeenCalledTimes(1);
  expect(clear).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("button", {name:"Reset region"})).toBeNull();
  expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe("false");
});

it("renders committed labels and gives the whole selection priority over individual tags", () => {
  const label = vi.fn((item: {label:string; value:unknown; closable:boolean}) => <b>{item.label}</b>);
  const view = render(<Cascader editMode="direct" multiple filterable={false} options={options}
    defaultValue={["port"]} renderLabel={label} />);
  expect(label.mock.lastCall?.[0]).toMatchObject({value:"port", label:"East / Port", closable:true});
  expect(view.container.querySelector("b")?.textContent).toBe("East / Port");
  view.rerender(<Cascader editMode="direct" multiple filterable={false} options={options}
    defaultValue={["port"]} renderSelected={() => <strong>One stop</strong>} renderLabel={label} />);
  expect(screen.getByText("One stop").closest("button")).toBeNull();
  expect(view.container.querySelector("b")).toBeNull();
  expect(view.container.querySelector(".mp-selection-field__tag")).toBeNull();
});

it("switches the focused arrow to a search icon and hides a selected label while filtering", () => {
  render(<Cascader editMode="direct" filterable options={options} defaultValue="port"
    renderLabel={item => <b>{item.label}</b>}
    renderArrowIcon={({focus, menuOpen}) => <i>{[focus,menuOpen].join("/")}</i>}
    renderSearchIcon={() => <i>Search icon</i>} />);
  const input = screen.getByRole("combobox");
  expect(screen.getByText("false/false")).toBeTruthy();
  act(() => input.focus());
  expect(screen.getByText("true/false")).toBeTruthy();
  fireEvent.keyDown(input, {key:"ArrowDown"});
  expect(screen.getByText("Search icon")).toBeTruthy();
  fireEvent.change(input, {target:{value:"P"}});
  expect(document.querySelector(".mp-cascader b")).toBeNull();
  expect(document.activeElement).toBe(input);
});

it("prevents a dismissed column from loading children while its DOM is retained", async () => {
  const loadMore = vi.fn();
  render(<Cascader editMode="direct" defaultOpen unmountOnClose={false}
    options={[{ value: "east", label: "East" }]} loadMore={loadMore}/>);
  const field = screen.getByRole("combobox");
  const branch = screen.getByRole("menuitem", { name: "East" });
  act(() => {
    fireEvent.keyDown(field, { key: "Escape" });
    fireEvent.keyDown(branch, { key: "ArrowRight" });
    fireEvent.click(branch);
  });
  expect(field.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(branch);
  expect(loadMore).not.toHaveBeenCalled();

  fireEvent.keyDown(field, { key: "ArrowDown" });
  fireEvent.click(await screen.findByRole("menuitem", { name: "East" }));
  expect(loadMore).toHaveBeenCalledOnce();
});

it("keeps direct form feedback on the Cascader reference when its candidates cross DOM roots", () => {
  const host = document.body.appendChild(document.createElement("div"));
  const root = host.attachShadow({ mode: "closed" });
  const container = root.appendChild(document.createElement("div"));
  const popup = document.body.appendChild(document.createElement("div"));
  const hint = popup.appendChild(document.createElement("p"));
  hint.id = "destination-advice";
  const view = render(<Form>
    <Form.Item label="Destination" help="Select a delivery zone">
      <Cascader editMode="direct" defaultOpen popupContainer={popup} options={options}
        aria-label="Destination" aria-describedby={hint.id} />
    </Form.Item>
  </Form>, { container });
  try {
    const field = within(container).getByRole("combobox", { name: "Destination" });
    const menu = within(popup).getByRole("dialog", { name: "Destination" });
    const description = field.getAttribute("aria-describedby")!;
    const formId = description.split(" ")[1];
    expect(root.getElementById(formId)?.textContent).toBe("Select a delivery zone");
    expect(menu.getAttribute("aria-describedby")).toBe(hint.id);
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});

it("places cross-root feedback on the intended Cascader editor surfaces", async () => {
  const form = createRef<FormInstance>();
  const host = document.body.appendChild(document.createElement("div"));
  const root = host.attachShadow({ mode: "closed" });
  const container = root.appendChild(document.createElement("div"));
  const popup = document.body.appendChild(document.createElement("div"));
  const hint = popup.appendChild(document.createElement("p"));
  hint.id = "destination-editor-advice";
  const model = { destination: [] };
  const field = (help?: string) => <Form ref={form} model={model}>
    <Form.Item field="destination" label="Destination" help={help}>
      <Cascader editMode="popup" open popupContainer={popup} options={options} multiple filterable
        aria-label="Destination" aria-describedby={hint.id} />
    </Form.Item>
  </Form>;
  const view = render(field("Select a delivery zone"), { container });
  try {
    const dialog = within(popup).getByRole("dialog", { name: "Destination" });
    const search = within(dialog).getByRole("searchbox");
    const option = within(dialog).getByRole("checkbox", { name: "East" });
    const description = dialog.getAttribute("aria-describedby")!;
    const feedbackId = description.split(" ")[1];
    expect(document.getElementById(feedbackId)?.textContent).toBe("Select a delivery zone");
    expect(search.getAttribute("aria-describedby")).toBe(null);
    expect(option.getAttribute("aria-describedby")).toBeNull();

    await act(async () => { form.current!.setFields({ destination: { message: "Delivery is unavailable" } }); });
    expect(search.getAttribute("aria-describedby")).toBe(null);
    expect(document.getElementById(feedbackId)?.textContent).toBe("Delivery is unavailable");
    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(search.getAttribute("aria-describedby")).toBeNull();
    expect(dialog.getAttribute("aria-describedby")).toBe(hint.id);
    expect(document.getElementById(feedbackId)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});

it.each(["replace", "lock", "fieldset", "unmount", "unchanged"] as const)(
  "keeps Cascader's current path when its clear callback causes %s",
  action => {
    const updated = vi.fn(), cleared = vi.fn();
    const emptyValue = vi.fn(() => {
      if (action === "fieldset") view.container.querySelector("fieldset")!.disabled = true;
      else flushSync(() => view.rerender(draw(true)));
      return null;
    });
    const options = [{ value: "site", label: "Site", children: [
      { value: "north", label: "North" }, { value: "south", label: "South" },
    ] }];
    const draw = (revised: boolean) => <fieldset>
      {(!revised || action !== "unmount") && <Cascader editMode="direct" options={options} pathMode clearable
        value={["site", revised && action === "replace" ? "south" : "north"]}
        readOnly={revised && action === "lock"} emptyValue={emptyValue} onValueChange={updated} onClear={cleared} />}
    </fieldset>;
    const view = render(draw(false));
    fireEvent.click(view.getByRole("button", { name: /^(清空|Clear)$/i }));
    expect(emptyValue).toHaveBeenCalledOnce();
    expect(updated.mock.calls).toEqual(action === "unchanged" ? [[null]] : []);
    expect(cleared).toHaveBeenCalledTimes(action === "unchanged" ? 1 : 0);
  },
);
