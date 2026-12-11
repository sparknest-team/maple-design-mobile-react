import {act,cleanup,fireEvent,render,waitFor,within} from "@testing-library/react";
import {afterEach,expect,it,onTestFinished,vi} from "vitest";
import {createRef} from "react";
import {Form, type FormInstance} from "../../form";
import {Mention,type MentionProps} from "..";

afterEach(cleanup);
const cases=(["open","closed"] as const).flatMap(mode=>(["input","textarea"] as const).map(type=>({mode,type})));
function mountInShadow(props:MentionProps,mode:ShadowRootMode) {
  const host=document.body.appendChild(document.createElement("div")),root=host.attachShadow({mode});
  const container=root.appendChild(document.createElement("div"));
  const view=render(<Mention {...props}/>,{container});
  onTestFinished(()=>{view.unmount();host.remove();});
  const field=view.getByRole(props.type==="textarea" ? "textbox" : "combobox") as HTMLInputElement|HTMLTextAreaElement;
  act(()=>field.focus());
  return {view,field,root};
}

it.each(cases)("auto-commits a sole remote candidate in $mode shadow $type",async({mode,type})=>{
  const loader=vi.fn(async(_query:string)=>[{value:"alice",label:"Alice"}]),select=vi.fn();
  const {field,root}=mountInShadow({type,options:loader,minSearchLength:2,autoCommitSingle:true,onSelect:select},mode);
  fireEvent.change(field,{target:{value:"@al"}});
  await waitFor(()=>expect(field.value).toBe("@alice "));
  expect(select).toHaveBeenCalledExactlyOnceWith("alice");
  expect(root.activeElement).toBe(field);
});

it.each(cases)("refreshes a shortened search threshold in $mode shadow $type",async({mode,type})=>{
  const loader=vi.fn(async(_query:string)=>["Alice"]);
  const {view,field}=mountInShadow({type,options:loader,minSearchLength:2},mode);
  fireEvent.change(field,{target:{value:"@a"}});
  expect(loader).not.toHaveBeenCalled();
  view.rerender(<Mention type={type} options={loader} minSearchLength={1}/>);
  await waitFor(()=>expect(loader).toHaveBeenCalledOnce());
  expect(loader.mock.calls[0]?.[0]).toBe("a");
});

it.each(cases)("inserts at the native caret before trailing text in $mode shadow $type",({mode,type})=>{
  const {field}=mountInShadow({type,options:["alice","allen"]},mode);
  fireEvent.change(field,{target:{value:"@a tail",selectionStart:2,selectionEnd:2}});
  fireEvent.keyDown(field,{key:"Enter"});
  expect(field.value).toBe("@alice tail");
  expect(field.selectionStart).toBe(7);
  expect(field.selectionEnd).toBe(7);
});

it.each(cases)("preserves backward selection after an atomic label update in $mode shadow $type",({mode,type})=>{
  const props={type,atomic:true,value:"@[a] middle @[b] end"};
  const {view,field}=mountInShadow({...props,options:[{value:"a",label:"A"},{value:"b",label:"B"}]},mode);
  field.setSelectionRange(3,9,"backward");
  view.rerender(<Mention {...props} options={[{value:"a",label:"Alice"},{value:"b",label:"Bob"}]}/>);
  expect(field.value.slice(field.selectionStart!,field.selectionEnd!)).toBe("middle");
  expect(field.selectionDirection).toBe("backward");
});

it.each(["input", "textarea"] as const)("describes the editable %s when opening outside the form root", async (type) => {
  const form = createRef<FormInstance>();
  const host = document.body.appendChild(document.createElement("div"));
  const root = host.attachShadow({ mode: "closed" });
  const container = root.appendChild(document.createElement("div"));
  const popup = document.body.appendChild(document.createElement("div"));
  const hint = popup.appendChild(document.createElement("p"));
  hint.id = "mention-hint";
  const model = { reviewer: "" };
  const field = (help?: string) => <Form ref={form} model={model}>
    <Form.Item field="reviewer" label="Reviewer" help={help}>
      <Mention type={type} editMode="popup" open popupContainer={popup}
        options={["alice", "bob"]} aria-label="Reviewer" aria-describedby={hint.id} />
    </Form.Item>
  </Form>;
  const view = render(field("Add a reviewer"), { container });
  onTestFinished(() => { view.unmount(); host.remove(); popup.remove(); });
  const dialog = within(popup).getByRole("dialog", { name: "Reviewer" });
  const input = within(dialog).getByRole(type === "input" ? "combobox" : "textbox", { name: "Reviewer" });
  const description = dialog.getAttribute("aria-describedby")!;
  const feedbackId = description.split(" ")[1];
  expect(document.getElementById(feedbackId)?.textContent).toBe("Add a reviewer");
  expect(input.getAttribute("aria-describedby")).toBe(description);

  await act(async () => { form.current!.setFields({ reviewer: { message: "Choose a different reviewer" } }); });
  expect(input.getAttribute("aria-describedby")).toBe(description);
  expect(document.getElementById(feedbackId)?.textContent).toBe("Choose a different reviewer");
  await act(async () => { form.current!.clearValidate(); });
  view.rerender(field());
  expect(input.getAttribute("aria-describedby")).toBe(hint.id);
  expect(document.getElementById(feedbackId)).toBeNull();
});
