import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Mention,{ type MentionInstance } from "..";
afterEach(cleanup);

it("supports a missing atomic option on Enter and clears to the supplied empty value",async()=>{
  const change=vi.fn(),select=vi.fn();
  render(<Mention atomic options={[]} fallbackOption={id=>id==="contact" ? {label:"Customer support"} : null}
    clearable emptyValue={null} onChange={change} onSelect={select}/>);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  field.focus();
  fireEvent.change(field,{target:{value:"@contact"}});
  fireEvent.keyDown(field,{key:"Enter"});
  expect(field.value).toBe("@Customer support ");
  expect(select.mock.calls).toEqual([["contact"]]);
  expect(change.mock.calls.at(-1)?.[0]).toBe("@[contact] ");
  fireEvent.click(screen.getByRole("button"));
  expect(change.mock.calls.at(-1)?.[0]).toBeNull();
  expect(field.value).toBe("");
});

it("focuses and blurs the native field and retries a failed query through the public ref",async()=>{
  const ref=createRef<MentionInstance>();
  const loader=vi.fn().mockRejectedValueOnce(Error("offline")).mockResolvedValue(["Alice"]);
  const error=vi.fn(),focus=vi.fn(),blur=vi.fn();
  render(<Mention ref={ref} type="textarea" options={loader} onLoadError={error} onFocus={focus} onBlur={blur}/>);
  await waitFor(()=>expect(error).toHaveBeenCalledOnce());
  await act(async()=>ref.current!.refresh());
  expect(loader.mock.calls.map(([query])=>query)).toEqual(["",""]);
  expect(screen.queryByRole("listbox")).toBeNull();
  act(()=>ref.current!.focus());
  expect(document.activeElement).toBe(screen.getByRole("textbox"));
  act(()=>ref.current!.blur());
  expect(focus).toHaveBeenCalledOnce();
  expect(blur).toHaveBeenCalledOnce();
});

it.each(["input","textarea"] as const)("retains a backward selection after an atomic label changes in %s",type=>{
  const props={type, atomic:true, value:"@[a] middle @[b] end"};
  const view=render(<Mention {...props} options={[{value:"a",label:"A"},{value:"b",label:"B"}]}/>);
  const field=screen.getByRole(type==="input" ? "combobox" : "textbox") as HTMLInputElement | HTMLTextAreaElement;
  act(()=>field.focus());
  field.setSelectionRange(3,9,"backward");
  view.rerender(<Mention {...props} options={[{value:"a",label:"Alice"},{value:"b",label:"Bob"}]}/>);
  expect(field.value.slice(field.selectionStart!,field.selectionEnd!)).toBe("middle");
  expect(field.selectionDirection).toBe("backward");
});

it.each(["input","textarea"] as const)("publishes the empty value before notifying the custom clear button in %s",type=>{
  const events:unknown[]=[];
  render(<Mention type={type} defaultValue="Hello" emptyValue={null} clearable
    renderClearIcon={({buttonProps})=><button {...buttonProps}>Erase</button>}
    onChange={value=>events.push(value)} onClear={()=>events.push("clear")}/>);
  fireEvent.click(screen.getByText("Erase"));
  expect(events).toEqual([null,"clear"]);
});

it("starts the current query when the minimum search length is lowered while focused",async()=>{
  const loader=vi.fn(async(_query:string)=>["Alice"]);
  const props={defaultValue:"",options:loader};
  const view=render(<Mention {...props} minSearchLength={2}/>);
  const field=screen.getByRole("combobox");
  act(()=>field.focus());
  fireEvent.change(field,{target:{value:"@a"}});
  expect(loader).not.toHaveBeenCalled();
  view.rerender(<Mention {...props} minSearchLength={1}/>);
  await screen.findByRole("option");
  expect(loader.mock.calls).toHaveLength(1);
  expect(loader.mock.calls[0][0]).toBe("a");
});

it.each(["direct", "popup"] as const)("publishes %s model updates before change", async editMode => {
  const update = vi.fn(), change = vi.fn();
  render(<Mention type="textarea" aria-label="Message" value="Original" editMode={editMode}
    onValueChange={update} onChange={change}/>);
  if (editMode !== "direct") fireEvent.click(screen.getByRole("button",{name:"Message"}));
  const input = await screen.findByRole("textbox");
  fireEvent.change(input, {target:{value:"Draft"}});
  const expectedBefore = editMode === "direct" ? [["Draft"]] : [];
  expect(update.mock.calls).toEqual(expectedBefore);
  expect(change.mock.calls).toEqual(expectedBefore);
  if (editMode !== "direct") {
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button",{name:/确定|确认|ok|confirm/i}));
  }
  await waitFor(() => expect(update.mock.calls).toEqual([["Draft"]]));
  expect(change.mock.calls).toEqual([["Draft"]]);
  expect(update).toHaveBeenCalledBefore(change);
});

it.each(["input", "textarea"] as const)("exposes native form semantics and cancelable candidate selection in %s", type => {
  let preventSelection = true;
  const events: string[] = [];
  render(<>
    <form id="message-form" aria-label="Send message" />
    <p id="message-error">Check the spelling.</p>
    <Mention type={type} name="message" form="message-form" required aria-label="Message"
      aria-invalid="spelling" aria-errormessage="message-error"
      options={[{ value: "alice", label: "Alice" }]}
      onKeyDown={event => {
        if (event.key === "Enter" && preventSelection) event.preventDefault();
      }}
      onSelect={() => events.push("select")}
      onValueChange={() => events.push("value")}
      onChange={() => events.push("change")} />
  </>);
  const form = screen.getByRole<HTMLFormElement>("form", { name: "Send message" });
  const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>(
    type === "input" ? "combobox" : "textbox",
    { name: "Message" },
  );
  expect(field.form).toBe(form);
  expect(form.checkValidity()).toBe(false);
  expect(field.getAttribute("aria-invalid")).toBe("spelling");
  expect(field.getAttribute("aria-errormessage")).toBe("message-error");

  act(() => field.focus());
  fireEvent.change(field, { target: { value: "@alice" } });
  expect(form.checkValidity()).toBe(true);
  expect(field.getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  events.length = 0;
  fireEvent.keyDown(field, { key: "Enter" });
  expect(events).toEqual([]);
  expect(new FormData(form).get("message")).toBe("@alice");

  preventSelection = false;
  fireEvent.keyDown(field, { key: "Enter" });
  expect(events).toEqual(["select", "value", "change"]);
  expect(new FormData(form).get("message")).toBe(field.value);
  expect(screen.queryByRole("listbox")).toBeNull();
});


it.each(["input", "textarea"] as const)("leaves Enter to the IME while composing in %s", type => {
  const select = vi.fn();
  render(<Mention type={type} atomic fallbackOption={id=>({label:String(id)})} onSelect={select}
    options={[{value:"alice",label:"Alice"}]}/>);
  const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>(
    type === "input" ? "combobox" : "textbox",
  );
  act(() => field.focus());
  fireEvent.change(field, {target:{value:"@al"}});
  fireEvent.compositionStart(field);
  expect(fireEvent.keyDown(field, {key:"Enter"})).toBe(true);
  expect(select).not.toHaveBeenCalled();
  expect(field.value).toBe("@al");
  fireEvent.compositionEnd(field, {data:"al"});
  fireEvent.keyDown(field, {key:"Enter"});
  expect(select.mock.calls).toEqual([["alice"]]);
});
