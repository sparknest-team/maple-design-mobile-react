import { flushSync } from "react-dom";
import { useState } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Mention } from "..";
import { MentionControl } from "../MentionControl";
afterEach(cleanup);

it.each([["input", false], ["textarea", true]] as const)("discards portaled mention candidates when its fieldset is disabled (%s)", async (type, atomic) => {
  const selected = vi.fn(), changed = vi.fn();
  const view = render(<fieldset>
    <Mention editMode="direct" type={type} atomic={atomic} options={["alice"]}
      popupContainer={document.body} onSelect={selected} onValueChange={changed}/>
  </fieldset>);
  const fieldset = view.container.querySelector("fieldset")!;
  const input = screen.getByRole<HTMLInputElement>(type === "input" ? "combobox" : "textbox");
  act(() => input.focus());
  fireEvent.change(input, {target:{value:"@al"}});
  const candidate = await screen.findByRole("option", {name:"alice"});
  expect(fieldset.contains(candidate)).toBe(false);
  changed.mockClear();
  await act(async () => {
    fieldset.disabled = true;
    fireEvent.click(candidate);
    fireEvent.keyDown(input, {key:"Enter"});
  });
  expect(selected).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
  expect(input.value).toBe("@al");
  expect(screen.queryByRole("listbox")).toBeNull();

  await act(async () => { fieldset.disabled = false; });
  expect(screen.queryByRole("listbox")).toBeNull();
  act(() => input.focus());
  fireEvent.change(input, {target:{value:"@ali"}});
  fireEvent.click(await screen.findByRole("option", {name:"alice"}));
  expect(selected).toHaveBeenCalledExactlyOnceWith("alice");
  expect(changed.mock.lastCall?.[0]).toBe(atomic ? "@[alice] " : "@alice ");
});


it.each(["input","textarea"] as const)("chooses an exact value before a partial label match in %s", async type=>{
  const search=vi.fn(),selected=vi.fn();
  function Example() {
    const [value,setValue]=useState<string|null>("");
    return <MentionControl type={type} value={value} options={[{value:"other",label:"Alice S."},{value:"alice",label:"Alice"}]}
      onChange={setValue} onSelect={selected} onSearch={search}/>;
  }
  render(<Example/>);
  const field=screen.getByRole(type==="input"?"combobox":"textbox") as HTMLInputElement;
  field.focus();
  fireEvent.change(field,{target:{value:"Hi@alice later",selectionStart:8,selectionEnd:8}});
  await screen.findByRole("option",{name:"Alice S."});
  expect(search).toHaveBeenCalledWith("alice","@");
  fireEvent.keyDown(field,{key:"Enter"});
  expect(field.value).toBe("Hi @alice later");
  expect(selected).toHaveBeenCalledWith("alice");
  expect(screen.queryByRole("listbox")).toBeNull();
});

it.each([false,true])("consumes a candidate only once during consecutive Enter events (atomic=%s)", async atomic => {
  const selected=vi.fn(), changed=vi.fn();
  function Example() {
    const [value,setValue]=useState<string|null>("");
    return <MentionControl atomic={atomic} value={value} options={["alice"]}
      onSelect={selected} onChange={next=>{changed(next);setValue(next);}}/>;
  }
  render(<Example/>);
  const input=screen.getByRole("combobox");
  act(()=>input.focus());
  fireEvent.change(input,{target:{value:"@al"}});
  await screen.findByRole("option",{name:"alice"});
  changed.mockClear();
  act(()=>{
    expect(fireEvent.keyDown(input,{key:"Enter"})).toBe(false);
    expect(fireEvent.keyDown(input,{key:"Enter"})).toBe(true);
  });
  expect(selected.mock.calls).toEqual([["alice"]]);
  expect(changed.mock.calls).toEqual([[atomic ? "@[alice] " : "@alice "]]);
  fireEvent.change(input,{target:{value:"@alice @al",selectionStart:10,selectionEnd:10}});
  await screen.findByRole("option",{name:"alice"});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(selected).toHaveBeenCalledTimes(2);
});

it("stores a typed atomic ID, shows its label and keeps partial deletion indivisible", async ()=>{
  const change=vi.fn();
  function Example() {
    const [value,setValue]=useState<string|null>("");
    return <MentionControl value={value} atomic prefix="#" options={[{value:42,label:"林岚"}]}
      onChange={v=>{change(v);setValue(v);}}/>;
  }
  render(<Example/>);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  field.focus();
  fireEvent.change(field,{target:{value:"#林"}});
  fireEvent.click(await screen.findByRole("option",{name:"林岚"}));
  expect(change.mock.calls.at(-1)?.[0]).toBe("@[%23|!n:42] ");
  expect(field.value).toBe("#林岚 ");
  expect(field.selectionStart).toBe(4);
  fireEvent.change(field,{target:{value:"#林 "}});
  expect(change.mock.calls.at(-1)?.[0]).toBe(" ");
  expect(field.value).toBe(" ");
});

it("closes a stale query when a parent replaces the model before selection", async ()=>{
  const select=vi.fn(),change=vi.fn();
  const view=render(<MentionControl value="" options={["alice"]} onChange={change} onSelect={select}/>);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  field.focus();
  fireEvent.change(field,{target:{value:"@al"}});
  expect(change).toHaveBeenCalledWith("@al");
  view.rerender(<MentionControl value="@al" options={["alice"]} onChange={change} onSelect={select}/>);
  await screen.findByRole("option");
  view.rerender(<MentionControl value="replacement" options={["alice"]} onChange={change} onSelect={select}/>);
  expect(field.getAttribute("aria-expanded")).toBe("false");
  fireEvent.keyDown(field,{key:"Enter"});
  expect(select).not.toHaveBeenCalled();
  expect(field.value).toBe("replacement");
});

it.each([false, true])("discards a dismissed query before any queued option activation (atomic=%s)", async atomic => {
  const selected = vi.fn();
  const search = vi.fn();
  render(<Mention editMode="direct" atomic={atomic} options={["alice", "bob"]} onSearch={search} onSelect={selected}/>);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  act(() => input.focus());
  fireEvent.change(input, { target: { value: "@al" } });
  const option = await screen.findByRole("option", { name: "alice" });

  act(() => {
    fireEvent.keyDown(input, { key: "Escape" });
    expect(fireEvent.keyDown(input, { key: "Enter" })).toBe(true);
    fireEvent.click(option);
  });
  expect(selected).not.toHaveBeenCalled();
  expect(input.value).toBe("@al");
  expect(screen.queryByRole("listbox")).toBeNull();

  fireEvent.change(input, { target: { value: "@ali" } });
  const oldOption = await screen.findByRole("option", { name: "alice" });
  const queued: boolean[] = [];
  search.mockImplementationOnce(() => {
    queued.push(fireEvent.keyDown(input, { key: "Enter" }));
    fireEvent.click(oldOption);
  });
  fireEvent.change(input, { target: { value: "@bo" } });
  expect(queued).toEqual([true]);
  expect(selected).not.toHaveBeenCalled();
  expect(input.value).toBe("@bo");

  await screen.findByRole("option", { name: "bob" });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(selected).toHaveBeenCalledExactlyOnceWith("bob");
  expect(input.value).toBe("@bob ");
});

it.each([
  ["input", "replace"], ["input", "remove"], ["input", "exact"],
  ["textarea", "replace"], ["textarea", "remove"], ["textarea", "exact"],
  ["input", "native composition"], ["textarea", "tracked composition"], ["input", "legacy composition"],
] as const)("uses the current mention for %s when the candidate update is %s", async (type, mode) => {
  const selected = vi.fn(), committed = vi.fn();
  const initial = { value: "alice", label: "Alice" };
  const updated = { value: "alice", label: "Alice Chen" };
  const backup = { value: "alina", label: "Alina" };
  const exact = { value: "al", label: "Exact" };
  function Owner() {
    const [model, setModel] = useState<string | null>("");
    const [revised, setRevised] = useState(false);
    const options = [initial, backup];
    if (revised) {
      if (mode === "replace") options[0] = updated;
      else if (mode === "exact") options.push(exact);
      else options.shift();
    }
    return <MentionControl atomic type={type} value={model} options={options}
      onSelect={selected} onChange={(value, labels) => {
        setModel(value);
        if (labels?.size) committed(value, [...labels.values()]);
      }}
      onKeyDown={event => {
        if (!revised && event.key === "Enter") flushSync(() => setRevised(true));
      }} />;
  }

  render(<Owner />);
  const field = screen.getByRole(type === "input" ? "combobox" : "textbox");
  act(() => field.focus());
  fireEvent.change(field, { target: { value: "@al" } });
  await screen.findByRole("option", { name: "Alice" });
  const composing = mode.endsWith("composition");
  if (mode === "tracked composition") fireEvent.compositionStart(field);
  const nativeEnter = fireEvent.keyDown(field, {
    key: "Enter",
    isComposing: mode === "native composition",
    keyCode: mode === "legacy composition" ? 229 : undefined,
  });
  expect(nativeEnter).toBe(composing);
  expect(Boolean(screen.queryByRole("option", { name: "Alice" }))).toBe(mode === "exact");
  if (mode === "tracked composition") fireEvent.compositionEnd(field);
  expect(committed.mock.calls).toEqual(mode === "replace" ? [["@[alice] ", ["Alice Chen"]]] : []);

  if (mode !== "replace") fireEvent.keyDown(field, { key: "Enter" });
  const result = mode === "replace" ? updated : mode === "exact" ? exact : backup;
  expect(selected).toHaveBeenCalledExactlyOnceWith(result.value);
  expect(committed).toHaveBeenCalledExactlyOnceWith(`@[${result.value}] `, [result.label]);
});
