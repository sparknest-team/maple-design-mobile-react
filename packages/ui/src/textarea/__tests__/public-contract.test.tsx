import {cleanup,fireEvent,render} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {Textarea,type TextareaProps} from "..";

afterEach(cleanup);

it("restores native rows and sizing after an active policy becomes invalid",()=>{
  const draw=(rows:TextareaProps["rows"],autoSize:TextareaProps["autoSize"])=>
    <><style>{"textarea {line-height:20px;box-sizing:content-box;padding:0;border:0}"}</style>
      <Textarea rows={rows} resize autoSize={autoSize} style={{height:"72px",lineHeight:"20px"}}/></>;
  const view=render(draw("3",{minRows:2,maxRows:4}));
  const field=view.getByRole("textbox") as HTMLTextAreaElement;
  expect(field.rows).toBe(3);
  expect(field.style.resize).toBe("none");
  expect(field.previousElementSibling?.getAttribute("aria-hidden")).toBe("true");
  view.rerender(draw(1.5,{minRows:4,maxRows:2}));
  expect(field.rows).toBe(2);
  expect(field.hasAttribute("rows")).toBe(false);
  expect(field.style.height).toBe("");
  expect(view.container.querySelector<HTMLElement>("[style]")?.style.height).toBe("72px");
  expect(field.style.resize).toBe("vertical");
  expect(field.previousElementSibling).toBeNull();
  view.rerender(draw("5",{minRows:1.5,maxRows:3.5}));
  expect(field.rows).toBe(5);
  expect(field.style.height).toBe("30px");
  expect(field.style.resize).toBe("none");
});

it.each([false,true])("clears using the latest empty-value policy (factory: %s)",factory=>{
  const report=vi.fn(),old=vi.fn(()=>null),current=vi.fn(()=>"CLEARED");
  const draw=(emptyValue:TextareaProps["emptyValue"])=>
    <Textarea defaultValue="Saved" clearable emptyValue={emptyValue} onChange={report}/>;
  const view=render(draw(factory ? old : null));
  view.rerender(draw(factory ? current : "CLEARED"));
  const field=view.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.focus(field);
  fireEvent.click(view.getByRole("button"));
  expect(report.mock.calls.map(([v]) => v)).toEqual(["CLEARED"]);
  expect(field.value).toBe("CLEARED");
  expect(old).not.toHaveBeenCalled();
  expect(current).toHaveBeenCalledTimes(factory ? 1 : 0);
});

it("reformats the unchanged model as its empty-values policy changes",()=>{
  const report=vi.fn();
  const draw=(emptyValues:string[])=><Textarea value="N/A" emptyValues={emptyValues} onChange={report}/>;
  const view=render(draw(["N/A"]));
  const field=view.getByRole("textbox") as HTMLTextAreaElement;
  expect(field.value).toBe("");
  view.rerender(draw([]));
  expect(field.value).toBe("N/A");
  view.rerender(draw(["N/A"]));
  expect(field.value).toBe("");
  expect(report).not.toHaveBeenCalled();
});

it("keeps a cleared popup draft private and commits the current policy once",()=>{
  const report=vi.fn(),commit=vi.fn();
  const draw=(emptyValue:TextareaProps["emptyValue"])=><Textarea editMode="popup" defaultOpen popupContainer={false}
    value="Saved" clearable emptyValue={emptyValue} onChange={report} onCommit={commit}/>;
  const view=render(draw(null));
  view.rerender(draw(()=>"CLEARED"));
  const field=view.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.focus(field);
  fireEvent.click(view.container.querySelector("button[class*='field-decorator__clear-btn']")!);
  expect(field.value).toBe("CLEARED");
  expect(report).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button",{name:/^(确定|确认)$/}));
  expect(report.mock.calls.map(([v]) => v)).toEqual(["CLEARED"]);
  expect(commit).toHaveBeenCalledTimes(1);
  expect(commit.mock.calls[0]?.[0]).toBe("CLEARED");
});

it("supplies the nullable model and formatted empty text to the read renderer",()=>{
  const read=vi.fn((value:string|null,text:string)=><span>{value===null ? "null" : value}: {text}</span>);
  const view=render(<Textarea value={null} readPretty emptyText="No notes" renderRead={read}/>);
  expect(view.getByText("null: No notes")).toBeTruthy();
  expect(read).toHaveBeenLastCalledWith(null,"No notes");
  expect(view.queryByRole("textbox")).toBeNull();
});

it("commits the latest uncontrolled text when its update callback immediately blurs the field", () => {
  const commit = vi.fn();
  const update = vi.fn((_v?: unknown) => fireEvent.blur(field));
  const view = render(<Textarea defaultValue="saved" modelModifiers={{trim: true}}
    onChange={update} onCommit={commit} />);
  const field = view.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.focus(field);
  fireEvent.change(field, {target: {value: "  first line\nsecond line  "}});

  const expected = "first line\nsecond line";
  expect(update.mock.calls.map(([v]) => v)).toEqual([expected]);
  expect(commit.mock.calls.map(([value]) => value)).toEqual([expected]);
  expect(field.value).toBe(expected);
  fireEvent.blur(field);
  expect(commit).toHaveBeenCalledTimes(1);
});

it("restores text when a native fieldset is disabled during composition", () => {
  const changed = vi.fn(), commit = vi.fn(), legendChanged = vi.fn();
  const view = render(<fieldset>
    <legend><Textarea aria-label="Legend note" onChange={legendChanged} /></legend>
    <Textarea aria-label="Delivery note" defaultValue="Saved" onChange={changed} onCommit={commit} />
  </fieldset>);
  const fieldset = view.container.querySelector("fieldset")!;
  const field = view.getByRole("textbox", {name: "Delivery note"}) as HTMLTextAreaElement;
  fireEvent.focus(field);
  fireEvent.compositionStart(field);
  fireEvent.input(field, {target: {value: "Draft"}, inputType: "insertCompositionText", isComposing: true});
  fieldset.disabled = true;
  fireEvent.compositionEnd(field, {target: {value: "Stale draft"}, data: "Stale draft"});
  fireEvent.blur(field);
  expect(field.value).toBe("Saved");
  expect(changed).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();

  const legend = view.getByRole("textbox", {name: "Legend note"});
  fireEvent.input(legend, {target: {value: "Still editable"}});
  expect(legendChanged.mock.calls.map(([v]) => v)).toEqual(["Still editable"]);

  fieldset.disabled = false;
  fireEvent.input(field, {target: {value: "Fresh"}});
  expect(changed.mock.calls.map(([v]) => v)).toEqual(["Fresh"]);
  expect(field.value).toBe("Fresh");
});
