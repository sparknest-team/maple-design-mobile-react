import { act,cleanup,fireEvent,render,screen,waitFor,within } from "@testing-library/react";
import { afterEach,expect,it,vi } from "vitest";
import { createRef,useState } from "react";
import { FormFieldContext } from "../../form/context";
import Mention,{type MentionInstance} from "..";
afterEach(cleanup);
const mode="popup" as const;
const options=[{value:"alice",label:"艾丽丝"},{value:"bob",label:"鲍勃"}];
function confirm() { return within(screen.getByRole("dialog")).getByRole("button",{name:/确定|确认|confirm/i}); }

it.each(["input","textarea"] as const)("keeps a %s draft private through rejection and publishes one encoded value on confirm",async type=>{
  const change=vi.fn(),notify=vi.fn(),guard=vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  function Example() {
    const [value,setValue]=useState<string|null>("@[alice] ");
    return <FormFieldContext.Provider value={{editMode:mode,notify}}>
      <Mention type={type} atomic aria-label="Recipients" options={options} value={value}
        beforeCommit={guard} onChange={next=>{change(next);setValue(next);}}/>
    </FormFieldContext.Provider>;
  }
  render(<Example/>);
  const ref=screen.getByRole("button",{name:"Recipients"});
  expect(ref.textContent).toContain("@艾丽丝");
  fireEvent.click(ref);
  const field=screen.getByRole(type==="textarea"?"textbox":"combobox") as HTMLInputElement;
  expect(document.activeElement).toBe(field);
  fireEvent.change(field,{target:{value:"@艾丽丝 @bo"}});
  const bob=await screen.findByRole("option",{name:"鲍勃"});
  fireEvent.pointerDown(bob);fireEvent.click(bob);
  expect(field.value).toBe("@艾丽丝 @鲍勃 ");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(confirm());
  await waitFor(()=>expect((confirm() as HTMLButtonElement).disabled).toBe(false));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(confirm());
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(change.mock.calls).toEqual([["@[alice] @[bob] "]]);
  expect(notify.mock.calls.filter(([event])=>event==="change")).toHaveLength(1);
  expect(ref.textContent).toContain("@鲍勃");
});

it("retains the committed label after cancel and prunes it when the external value is removed",()=>{
  const change=vi.fn();
  const props={atomic:true,editMode:mode,"aria-label":"Recipients",onChange:change};
  const view=render(<Mention {...props} value="@[alice]" options={options}/>);
  view.rerender(<Mention {...props} value="@[alice]" options={[]}/>);
  const ref=screen.getByRole("button",{name:"Recipients"});
  fireEvent.click(ref);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  expect(field.value).toBe("@艾丽丝");
  field.focus();field.setSelectionRange(field.value.length,field.value.length);
  fireEvent.keyDown(field,{key:"Backspace"});
  expect(field.value).toBe("");
  fireEvent.keyDown(field,{key:"Escape"});
  expect(ref.textContent).toContain("@艾丽丝");
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Mention {...props} readPretty value={null} emptyText="Nobody" options={[]}/>);
  expect(screen.getByText("Nobody")).toBeTruthy();
  view.rerender(<Mention {...props} readPretty value="@[alice]" options={[]}/>);
  expect(screen.getByText("@alice")).toBeTruthy();
});

it("shares the remote loader with the editor and preserves a selected label in the reading view",async()=>{
  const ref=createRef<MentionInstance>();
  const options=vi.fn(async(q:string)=>q==="bo" ? [{value:"id",label:"鲍勃"}] : []);
  const props={atomic:true,editMode:mode,"aria-label":"Recipients",ref,options};
  const view=render(<Mention {...props}/>);
  await waitFor(()=>expect(options.mock.calls).toHaveLength(1));
  await act(async()=>ref.current!.focus());
  expect(options.mock.calls).toHaveLength(1);
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"@bo"}});
  fireEvent.click(await screen.findByRole("option",{name:"鲍勃"}));
  fireEvent.click(confirm());
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  view.rerender(<Mention {...props} readPretty/>);
  expect(screen.getByText("@鲍勃")).toBeTruthy();
  expect(screen.queryByRole("combobox")).toBeNull();
});

it.each([false, true])("restores the initial remote query after reopening (external close: %s)", async externalClose => {
  const requests: {query:string;signal:AbortSignal;complete:(items:string[])=>void}[] = [];
  const options = vi.fn((query:string,{signal}:{signal:AbortSignal}) => new Promise<string[]>(complete => {
    requests.push({query,signal,complete});
  }));
  const onSearch = vi.fn();
  const draw = (open:boolean) => <Mention editMode={mode} aria-label="Recipients" open={open}
    options={options} onSearch={onSearch} />;
  const view = render(draw(true));
  expect(requests.map(request=>request.query)).toEqual([""]);
  await act(async () => requests[0].complete(["Initial"]));
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"@bo"}});
  expect(requests.map(request=>request.query)).toEqual(["","bo"]);
  if (!externalClose) fireEvent.click(within(screen.getByRole("dialog")).getByRole("button",{name:/^(close|关闭)$/i}));
  view.rerender(draw(false));
  expect(requests[1].signal.aborted).toBe(true);
  view.rerender(draw(true));
  expect(requests.map(request=>request.query)).toEqual(["","bo",""]);
  await act(async () => {
    requests[1].complete(["Obsolete"]);
    requests[2].complete(["Initial"]);
  });
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"@"}});
  expect(await screen.findByRole("option",{name:"Initial"})).toBeTruthy();
  expect(screen.queryByRole("option",{name:"Obsolete"})).toBeNull();
  expect(requests).toHaveLength(3);
  expect(onSearch.mock.calls).toEqual([["bo","@"],["","@"]]);
});

it("refreshes the reopened editor only after a query meets the minimum length", async () => {
  const ref=createRef<MentionInstance>();
  const options=vi.fn(async (_query:string)=>["Bob"]);
  const draw=(open:boolean)=><Mention ref={ref} editMode={mode} aria-label="Recipients" open={open}
    options={options} minSearchLength={2}/>;
  const view=render(draw(true));
  expect(options).not.toHaveBeenCalled();
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"@bo"}});
  await screen.findByRole("option",{name:"Bob"});
  view.rerender(draw(false));
  view.rerender(draw(true));
  await act(async () => {await ref.current!.refresh();});
  expect(options.mock.calls.map(([query])=>query)).toEqual(["bo"]);
});

it.each([["Escape", false], ["Cancel", false], ["Escape", true]] as const)(
  "rejects queued mention activation on editor %s (controlled open: %s)",
  async (action, controlled) => {
    const selected = vi.fn(), changed = vi.fn(), requested = vi.fn();
    render(<Mention editMode={mode} atomic aria-label="Recipients" defaultOpen open={controlled ? true : undefined}
      options={["alice"]} onSelect={selected} onValueChange={changed} onOpenChange={requested}/>);
    const dialog = screen.getByRole("dialog");
    const input = within(dialog).getByRole<HTMLInputElement>("combobox");
    fireEvent.change(input, {target:{value:"@al"}});
    const option = await screen.findByRole("option", {name:"alice"});
    const cancel = within(dialog).getByRole("button", {name:/^(close|关闭)$/i});

    await act(async () => {
      if (action === "Escape") fireEvent.keyDown(dialog, {key:"Escape"});
      else fireEvent.click(cancel);
      fireEvent.keyDown(input, {key:"Enter"});
      fireEvent.click(option);
    });
    expect(requested.mock.calls).toEqual([[false]]);
    expect(selected).not.toHaveBeenCalled();
    expect(changed).not.toHaveBeenCalled();
    expect(!!screen.queryByRole("dialog")).toBe(controlled);

    if (!controlled) {
      fireEvent.click(screen.getByRole("button", {name:"Recipients"}));
      fireEvent.change(screen.getByRole("combobox"), {target:{value:"@al"}});
    }
    fireEvent.click(await screen.findByRole("option", {name:"alice"}));
    expect(selected).toHaveBeenCalledExactlyOnceWith("alice");
    expect(changed).not.toHaveBeenCalled();
    fireEvent.click(confirm());
    expect(changed).toHaveBeenCalledExactlyOnceWith("@[alice] ");
  },
);

it.each(["input","textarea"] as const)("ignores native edits after the controlled %s mention editor cancels", async type => {
  const searched = vi.fn(), keyed = vi.fn(), updated = vi.fn(), opened = vi.fn();
  render(<Mention editMode={mode} aria-label="Recipients" open type={type} atomic defaultValue="@[alice] "
    options={options} onSearch={searched} onKeyDown={keyed} onValueChange={updated} onOpenChange={opened} />);
  const dialog = within(screen.getByRole("dialog"));
  const role = type === "input" ? "combobox" : "textbox";
  const field = dialog.getByRole<HTMLInputElement | HTMLTextAreaElement>(role);
  const previous = field.value;
  let nativeEditAllowed = true;

  await act(async () => {
    fireEvent.click(dialog.getByRole("button", {name:/^(close|关闭)$/i}));
    field.setSelectionRange(0, previous.length);
    nativeEditAllowed = fireEvent(field, new InputEvent("beforeinput", {
      bubbles:true, cancelable:true, inputType:"insertText", data:"@bo",
    }));
    fireEvent.paste(field, {clipboardData:{getData:(format:string) => format === "text/plain" ? "@bo" : ""}});
    fireEvent.input(field, {target:{value:"@bo", selectionStart:3, selectionEnd:3}});
    fireEvent.keyDown(field, {key:"Enter"});
  });

  expect(nativeEditAllowed).toBe(false);
  expect(opened).toHaveBeenCalledExactlyOnceWith(false);
  expect(searched).not.toHaveBeenCalled();
  expect(keyed).not.toHaveBeenCalled();
  expect(updated).not.toHaveBeenCalled();
  const current = dialog.getByRole<HTMLInputElement | HTMLTextAreaElement>(role);
  expect(current.value).toBe(previous);
  fireEvent.input(current, {target:{value:previous+"@bo", selectionStart:previous.length+3, selectionEnd:previous.length+3}});
  expect(searched).toHaveBeenCalledExactlyOnceWith("bo", "@");
  fireEvent.click(confirm());
  expect(updated).toHaveBeenCalledExactlyOnceWith("@[alice] @bo");
});

it.each(["input", "textarea"] as const)("keeps %s candidates in the editor above the confirm action", async type => {
  const selected = vi.fn(), changed = vi.fn();
  render(<Mention editMode={mode} aria-label="Recipients" defaultOpen type={type} atomic
    options={options} onSelect={selected} onValueChange={changed}/>);
  const dialog = screen.getByRole("dialog");
  const role = type === "input" ? "combobox" : "textbox";
  const input = within(dialog).getByRole(role);
  fireEvent.change(input, {target:{value:"@bo",selectionStart:3,selectionEnd:3}});
  const list = await within(dialog).findByRole("listbox");
  expect(list.closest(".mp-trigger__popup")).toBeNull();
  const action = confirm();
  expect(list.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(input.getAttribute("aria-controls")).toBe(list.id);
  fireEvent.keyDown(input,{key:"ArrowDown"});
  expect(input.getAttribute("aria-activedescendant")).toBe(within(list).getByRole("option",{name:"鲍勃"}).id);

  fireEvent.click(action);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(selected).not.toHaveBeenCalled();
  expect(changed).toHaveBeenCalledExactlyOnceWith("@bo");
});
