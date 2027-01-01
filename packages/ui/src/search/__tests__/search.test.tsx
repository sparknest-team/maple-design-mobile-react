import { flushSync } from "react-dom";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Activity, StrictMode, createRef, useState } from "react";
import { Form } from "../../form";
import { InputGroup } from "../../input";
import userEvent from "@testing-library/user-event";
import { FormFieldContext } from "../../form/context";
import Search, { searchProps, type SearchInstance } from "..";

afterEach(cleanup);

it("discards queued searches after a committed disable and accepts a new search after re-enable", async () => {
  const search = vi.fn();
  function Example() {
    const [disabled, setDisabled] = useState(false);
    return <Search label="Keyword" defaultValue="Dispatch" disabled={disabled} onSearch={result => {
      search(result.modelValue);
      if (search.mock.calls.length === 1) {
        flushSync(() => setDisabled(true));
        flushSync(() => setDisabled(false));
      }
    }} />;
  }
  render(<Example />);
  const input = screen.getByRole("textbox", { name: "Keyword" });
  const enter = () => fireEvent.keyDown(input, { key: "Enter" });
  await act(async () => {
    enter();
    enter();
  });
  expect(search.mock.calls).toEqual([["Dispatch"]]);

  fireEvent.change(input, { target: { value: "Confirmed" } });
  await act(async () => { enter(); });
  expect(search.mock.calls).toEqual([["Dispatch"], ["Confirmed"]]);
});

it("submits a typed keyword on Enter and preserves the accepted value when history changes are refused", async () => {
  const submit = vi.fn(), propose = vi.fn();
  const view = render(<Search label="Keyword" defaultValue="Old" recentSearches={["Saved"]}
    onSearch={submit} onChange={propose}/>);
  const input = screen.getByRole("textbox", {name:"Keyword"});
  fireEvent.change(input, {target:{value:"New"}});
  fireEvent.keyDown(input, {key:"Enter"});
  await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
  expect(submit.mock.calls[0][0].modelValue).toBe("New");
  view.rerender(<Search label="Keyword" value="Accepted" recentSearches={["Saved"]} onChange={propose} onSearch={submit}/>);
  fireEvent.focus(input);
  fireEvent.click(await screen.findByText("Saved"));
  await waitFor(() => expect(submit).toHaveBeenCalledTimes(2));
  expect(propose.mock.lastCall?.[0]).toBe("Saved");
  expect(submit.mock.calls[1][0]).toMatchObject({modelValue:"Accepted", recentSearches:["Accepted","Saved"]});
});

it("keeps history closed when the search icon click bubbles through the input", async () => {
  const submitted = vi.fn(), clicked = vi.fn();
  const view = render(<Search editMode="direct" label="Keyword" defaultValue="Pier" recentSearches={["Saved"]}
    onSearch={submitted} onClick={clicked} />);
  fireEvent.click(screen.getByRole("textbox", { name: "Keyword" }));
  expect(screen.getByText("Saved")).toBeTruthy();
  const icon = view.container.querySelector(".mp-search__icon-button svg")!;
  fireEvent.click(icon);
  await waitFor(() => expect(submitted).toHaveBeenCalledTimes(1));
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  expect(clicked).toHaveBeenCalledTimes(2);
});

it("keeps one named form value when the popup opens and submits a history choice", async () => {
  const submit = vi.fn();
  const view = render(<form><Search label="Keyword" name="query" editMode="popup" defaultValue="Before"
    recentSearches={["Saved"]} onSearch={submit}/></form>);
  fireEvent.focus(screen.getByRole("textbox", {name:"Keyword"}));
  const dialog = await screen.findByRole("dialog");
  expect(within(dialog).getByRole("textbox", {name:"Keyword"})).toBeTruthy();
  expect(new FormData(view.container.querySelector("form")!).getAll("query")).toEqual(["Before"]);
  fireEvent.click(within(dialog).getByRole("button", {name:"Saved"}));
  await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
  expect(submit.mock.calls[0][0].modelValue).toBe("Saved");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(new FormData(view.container.querySelector("form")!).getAll("query")).toEqual(["Saved"]);
});

it("changes the search criterion from the Maple option list and returns editing focus to the keyword", async () => {
  const model = vi.fn();
  render(<Search model={{name:"Harbor",unrelated:1}} recentSearches={["River"]}
    fields={[{value:"name",label:"Name"},{value:"code",label:"Code",placeholder:"Station code"}]} onModelChange={model}/>);
  const field = screen.getByRole("combobox",{name:"Name"});
  fireEvent.keyDown(field,{key:"Enter"});
  fireEvent.click(await screen.findByRole("option",{name:"Code"}));
  expect(model.mock.calls[0][0]).toEqual({name:undefined,code:"",unrelated:1});
  expect(screen.getByRole("combobox",{name:"Code"})).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByPlaceholderText("Station code"));
});

it.each([false,true])("assigns same-batch typing to the active criterion (controlled=%s)", async controlled => {
  const proposals=vi.fn(), search=vi.fn();
  const fields = [{value:"name",label:"Name"},{value:"code",label:"Code"}];
  function Example() {
    const [model,setModel] = useState<Record<string,unknown>>({name:"Harbor",code:"",unrelated:1});
    return <Search fields={fields} model={model} field={controlled ? "name" : undefined}
      onModelChange={next=>{proposals(next);setModel(next);}} onSearch={search}/>;
  }
  render(<Example/>);
  const input=screen.getByRole("textbox");
  fireEvent.keyDown(screen.getByRole("combobox"), {key:"Enter"});
  const code=await screen.findByRole("option",{name:"Code"});
  act(()=>{
    fireEvent.click(code);
    fireEvent.change(input,{target:{value:"42"}});
    fireEvent.keyDown(input,{key:"Enter"});
  });
  const modelField=controlled ? "name" : "code";
  const model={name:undefined,code:undefined,unrelated:1,[modelField]:"42"};
  expect(proposals.mock.calls).toEqual([
    [{name:undefined,code:"",unrelated:1}],
    [model],
  ]);
  await waitFor(()=>expect(search).toHaveBeenCalledOnce());
  expect(search.mock.calls[0][0]).toMatchObject({modelField,modelValue:"42",model});
});

it("does not focus the keyword when a field change switches Search to reading mode", async () => {
  const focused = vi.fn();
  function Example() {
    const [reading, setReading] = useState(false);
    return <Search fields={[{value:"name",label:"Name"},{value:"code",label:"Code"}]}
      onFieldChange={() => setReading(true)} readPretty={reading} onFocus={focused}/>;
  }
  render(<Example/>);
  fireEvent.keyDown(screen.getByRole("combobox", {name:"Name"}), {key:"Enter"});
  fireEvent.click(await screen.findByRole("option", {name:"Code"}));
  expect(screen.queryByRole("textbox")).toBeNull();
  expect(focused).not.toHaveBeenCalled();
});

it("applies configured defaults, explicit overrides and the public focus handle", () => {
  expect(searchProps.fields.default()).not.toBe(searchProps.fields.default());
  expect(searchProps.recentSearches.default()).not.toBe(searchProps.recentSearches.default());
  expect(searchProps.editMode.validator("popup")).toBe(true);
  expect(searchProps.editMode.validator("dialog")).toBe(false);
  const ref = createRef<SearchInstance>();
  Search.setPropsDefaults({ shape:"rounded", defaultValue:"Station", showAction:true, actionText:"Stop" });
  try {
    const view = render(<Search ref={ref}/>);
    const input = screen.getByRole("textbox");
    expect((input as HTMLInputElement).value).toBe("Station");
    expect(view.container.querySelector(".mp-search--shape-rounded")).toBeTruthy();
    expect(screen.getByRole("button",{name:"Stop"})).toBeTruthy();
    ref.current!.focus();
    expect(document.activeElement).toBe(input);
    ref.current!.blur();
    expect(document.activeElement).not.toBe(input);
    view.rerender(<Search shape="pill" showAction={false}/>);
    expect(view.container.querySelector(".mp-search--shape-pill")).toBeTruthy();
    expect(screen.queryByRole("button",{name:"Stop"})).toBeNull();
  } finally {
    Search.setPropsDefaults({ shape:undefined, defaultValue:undefined, showAction:undefined, actionText:undefined });
  }
});

it("notifies the form once per keyword commit, cancellation, criterion change and history selection", async () => {
  const notify = vi.fn(), commit = vi.fn();
  render(<FormFieldContext.Provider value={{notify, descriptionId:"form-error", status:"danger"}}>
    <Search fields={[{value:"name",label:"Name"},{value:"code",label:"Code"}]} showAction actionText="Cancel"
      onCommit={commit} recentSearches={["Saved"]} aria-describedby="help"/>
  </FormFieldContext.Provider>);
  const input = screen.getByRole("textbox");
  expect(input.getAttribute("aria-describedby")).toBe("help form-error");
  expect(input.getAttribute("aria-invalid")).toBe("true");
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"Pier"}});
  fireEvent.blur(input);
  fireEvent.click(screen.getByRole("button",{name:"Cancel"}));
  fireEvent.keyDown(screen.getByRole("combobox",{name:"Name"}),{key:"Enter"});
  fireEvent.click(await screen.findByRole("option",{name:"Code"}));
  fireEvent.focus(input);
  fireEvent.click(await screen.findByText("Saved"));
  expect(commit.mock.calls.map(([value])=>value)).toEqual(["Pier","","","Saved"]);
  expect(notify.mock.calls.filter(([trigger])=>trigger==="change")).toHaveLength(4);
});

it("renders line loading on the decorated keyword field once", () => {
  const page = render(<Search loading loadingMode="line" size="sm" variant="outline"/>);
  const field = page.container.querySelector(".mp-search__field")!;
  expect(field.classList.contains("mp-field-decorator--size-sm")).toBe(true);
  expect(field.querySelectorAll(".mp-field-decorator__loading-line")).toHaveLength(1);
});

it("submits the displayed keyword for both error-only and truncating text limits", async () => {
  const submit = vi.fn();
  const draw = (errorOnly: boolean) => <Search label="Keyword" onSearch={submit}
    maxLength={{length: 2, errorOnly}} wordLength={text => Array.from(text).length}
    wordSlice={(text, limit) => Array.from(text).slice(0, limit).join("")}/>;
  const view = render(draw(true));
  const field = screen.getByRole("textbox", {name: "Keyword"}) as HTMLInputElement;
  fireEvent.change(field, {target: {value: "🌲ab"}});
  expect(field.value).toBe("🌲ab");
  expect(field.getAttribute("aria-invalid")).toBe("true");
  fireEvent.keyDown(field, {key: "Enter"});
  await waitFor(() => expect(submit.mock.lastCall?.[0].modelValue).toBe("🌲ab"));
  view.rerender(draw(false));
  fireEvent.change(field, {target: {value: "🌲abc"}});
  expect(field.value).toBe("🌲a");
  expect(field.getAttribute("aria-invalid")).not.toBe("true");
  fireEvent.keyDown(field, {key: "Enter"});
  await waitFor(() => expect(submit.mock.lastCall?.[0].modelValue).toBe("🌲a"));
});

it("delivers every Enter in the same React batch with its original event", async () => {
  const search = vi.fn();
  render(<Search value="accepted" onSearch={search} />);
  const input = screen.getByRole("textbox");
  const events = Array.from({length: 2}, () => new KeyboardEvent("keydown", {key: "Enter", bubbles: true}));
  act(() => { for (const event of events) input.dispatchEvent(event); });
  await waitFor(() => expect(search).toHaveBeenCalledTimes(2));
  events.forEach((event, index) => {
    expect(search.mock.calls[index][0].modelValue).toBe("accepted");
    expect(search.mock.calls[index][1]).toBe(event);
  });
});

it.each(["replace", "disable", "unmount"] as const)("respects an owner that changes Search via %s during the first callback", async action => {
  const received = vi.fn();
  function Owner() {
    const [value, setValue] = useState("before");
    const [disabled, setDisabled] = useState(false);
    const [visible, setVisible] = useState(true);
    return visible && <Search value={value} disabled={disabled} onSearch={(result, event) => {
      received(result.modelValue, event);
      if (received.mock.calls.length !== 1) return;
      flushSync(() => {
        if (action === "replace") setValue("after");
        if (action === "disable") setDisabled(true);
        if (action === "unmount") setVisible(false);
      });
    }}/>;
  }
  render(<Owner/>);
  const input = screen.getByRole("textbox");
  const first = new KeyboardEvent("keydown", {key:"Enter", bubbles:true});
  const second = new KeyboardEvent("keydown", {key:"Enter", bubbles:true});
  act(() => {
    input.dispatchEvent(first);
    input.dispatchEvent(second);
  });
  expect(received).not.toHaveBeenCalled();
  await act(async () => {});
  expect(received.mock.calls).toEqual(action === "replace" ? [["before", first], ["after", second]] : [["before", first]]);
});

it("closes an open history menu when the number of suggestions changes", async () => {
  const view = render(<Search recentSearches={["Saved"]} />);
  const input = screen.getByRole("textbox");
  fireEvent.focus(input);
  expect(await screen.findByText("Saved")).toBeTruthy();
  view.rerender(<Search recentSearches={["Saved", "New"]} />);
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  fireEvent.blur(input);
  fireEvent.focus(input);
  expect(await screen.findByText("New")).toBeTruthy();
});

it("waits for popup history to finish closing after its list changes before reopening", async () => {
  const history = (items: string[]) => <Search label="Station" editMode="popup" recentSearches={items} />;
  const view = render(history(["River"]));
  const keyword = screen.getByRole("textbox", {name:"Station"});
  fireEvent.focus(keyword);
  expect(await screen.findByRole("button", {name:"River"})).toBeTruthy();
  view.rerender(history(["Marina"]));
  expect(screen.getByRole("button", {name:"Marina"})).toBeTruthy();
  view.rerender(history(["Marina", "Pier"]));
  fireEvent.focus(keyword);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  fireEvent.focus(keyword);
  expect(await screen.findByRole("button", {name:"Pier"})).toBeTruthy();
});

it("associates a custom label with the current keyword input when opening history", async () => {
  const view = render(<Search id="keyword" editMode="popup" label="Fallback" recentSearches={["Saved"]}
    renderLabel={() => <strong>Ticket number</strong>} />);
  const input = view.getByRole("textbox", {name:"Ticket number"});
  const label = view.container.querySelector("label")!;
  expect(label.control).toBe(input);
  fireEvent.focus(input);
  const dialog = await screen.findByRole("dialog");
  const active = within(dialog).getByRole("textbox", {name:"Ticket number"});
  expect(dialog.querySelector("label")?.control).toBe(active);
  expect(active.id).toBe("keyword");
});

it.each(["default", "line"] as const)("keeps keyword edits and clear while %s loading blocks searches", async loadingMode => {
  const propose = vi.fn(), submit = vi.fn();
  const field = (loading: boolean) => <Search loading={loading} loadingMode={loadingMode} clearable
    defaultValue="Pier" emptyValue={null} recentSearches={["Saved"]}
    onChange={propose} onSearch={submit}/>;
  const view = render(field(true));
  const input = screen.getByRole<HTMLInputElement>("textbox");
  fireEvent.focus(input);
  fireEvent.change(input, {target:{value:"Harbor"}});
  expect(propose.mock.calls.map(([v]) => v)).toEqual(["Harbor"]);
  expect(input.value).toBe("Harbor");
  fireEvent.keyDown(input, {key:"Enter"});
  expect(submit).not.toHaveBeenCalled();
  expect(screen.queryByRole("menu")).toBeNull();
  fireEvent.click(screen.getByRole("button", {name:/清空|清除|Clear/i}));
  expect(propose.mock.calls.map(([v]) => v)).toEqual(["Harbor", null]);
  expect(input.value).toBe("");
  view.rerender(field(false));
  fireEvent.keyDown(input, {key:"Enter"});
  await waitFor(() => expect(submit).toHaveBeenCalledOnce());
  expect(submit.mock.calls[0][0].modelValue).toBeNull();
});

it("restores the editor inside a reading form and keeps its keyword across presentation changes", async () => {
  const draw = (readPretty?: boolean, custom = false) => <Form readPretty emptyValues={["unset"]} emptyText="No stop">
    <Search label="Station" editMode="popup" recentSearches={["Marina"]} defaultValue="unset"
      className="station-query" style={{color:"teal"}} readPretty={readPretty}
      renderRead={custom ? ({ text }) => <strong>Station: {text}</strong> : undefined}/>
  </Form>;
  const view = render(draw());
  const display = screen.getByText("No stop");
  expect(screen.queryByRole("textbox")).toBeNull();
  expect(display.closest<HTMLElement>(".station-query")?.style.color).toBe("teal");
  view.rerender(draw(false));
  fireEvent.focus(screen.getByRole("textbox", {name:"Station"}));
  const dialog = await screen.findByRole("dialog");
  const editor = within(dialog).getByRole("textbox", {name:"Station"});
  fireEvent.change(editor, {target:{value:"Harbor"}});
  view.rerender(draw(undefined, true));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByText("Station: Harbor").closest(".station-query")).toBeTruthy();
  view.rerender(draw(false));
  expect(screen.getByRole<HTMLInputElement>("textbox", {name:"Station"}).value).toBe("Harbor");
});

it("discards pending and hidden search submissions when a cached search is shown again", async () => {
  const search = vi.fn();
  const tree = (mode: "hidden" | "visible") => <StrictMode><Activity mode={mode}>
    <Search label="Keyword" value="accepted" recentSearches={["Saved"]} onSearch={search} />
  </Activity></StrictMode>;
  const view = render(tree("visible"));
  const icon = view.container.querySelector<HTMLButtonElement>(".mp-search__icon-button")!;
  act(() => {
    fireEvent.click(icon);
    view.rerender(tree("hidden"));
  });
  fireEvent.click(icon);
  view.rerender(tree("visible"));
  expect(search).not.toHaveBeenCalled();
  fireEvent.click(icon);
  await waitFor(() => expect(search).toHaveBeenCalledTimes(1));
  expect(search.mock.calls[0][0]).toMatchObject({modelValue: "accepted", recentSearches: ["accepted", "Saved"]});
});

it.each(["direct", "popup"] as const)("restores the keyword with %s history closed when a cached search reappears", async editMode => {
  const tree = (mode: "hidden" | "visible") => <Activity mode={mode}>
    <Search editMode={editMode} label="Keyword" defaultValue="draft" recentSearches={["Earlier query"]} />
  </Activity>;
  const view = render(tree("visible"));
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.focus(input);
  expect(await screen.findByRole(editMode === "direct" ? "menuitem" : "button", {name: "Earlier query"})).toBeTruthy();
  view.rerender(tree("hidden"));
  view.rerender(tree("visible"));
  await waitFor(() => expect(screen.queryByRole(editMode === "direct" ? "menu" : "dialog")).toBeNull());
  expect(input.value).toBe("draft");
  fireEvent.focus(input);
  expect(await screen.findByRole(editMode === "direct" ? "menuitem" : "button", {name: "Earlier query"})).toBeTruthy();
});

it("keeps the localized search and cancel names when their display text is empty", () => {
  const view = render(<Search showAction />);
  const actions = () => screen.getAllByRole("button").map(button => button.getAttribute("aria-label"));
  const defaults = actions();
  expect(defaults).toHaveLength(2);
  expect(defaults.every(Boolean)).toBe(true);
  view.rerender(<Search showAction buttonText="" actionText="" />);
  expect(actions()).toEqual(defaults);
  view.rerender(<Search searchButton />);
  const search = actions();
  view.rerender(<Search searchButton buttonText="" />);
  expect(actions()).toEqual(search);
});

it("submits an associated external form with the search button as the native submitter", async () => {
  const submit = vi.fn();
  const search = vi.fn();
  render(<><form id="results" onSubmit={event => {
    event.preventDefault();
    submit((event.nativeEvent as SubmitEvent).submitter);
  }} />
    <Search defaultValue="station" searchButton buttonText="Find" prefix={<span>⌕</span>} onSearch={search}
      buttonProps={{htmlType: "submit", form: "results"}} /></>);
  const button = screen.getByRole("button", {name: "Find"});
  fireEvent.click(button);
  expect(submit).toHaveBeenCalledExactlyOnceWith(button);
  await waitFor(() => expect(search.mock.calls[0][0].modelValue).toBe("station"));
});

it("cancels a focused keyword with one commit and no search", async () => {
  const notify = vi.fn(), commit = vi.fn(), search = vi.fn(), cancel = vi.fn();
  const user = userEvent.setup();
  const inputChange = vi.fn(), change = vi.fn();
  render(<FormFieldContext.Provider value={{ notify }}>
    <Search label="Keyword" showAction actionText="Cancel"
      onInput={inputChange} onChange={change} onCommit={commit} onSearch={search} onCancel={cancel} />
  </FormFieldContext.Provider>);
  const input = screen.getByRole("textbox", { name: "Keyword" });
  await user.type(input, "Draft");
  expect(change.mock.calls.map(([value]) => value)).toEqual(["D", "Dr", "Dra", "Draf", "Draft"]);
  expect(commit).not.toHaveBeenCalled();
  expect(inputChange).toHaveBeenLastCalledWith("Draft", expect.any(Event));
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect((input as HTMLInputElement).value).toBe("");
  expect(commit.mock.calls.map(([value]) => value)).toEqual([""]);
  expect(change.mock.calls.map(([value]) => value)).toEqual(["D", "Dr", "Dra", "Draf", "Draft", ""]);
  expect(notify.mock.calls.filter(([event]) => event === "change")).toHaveLength(1);
  expect(cancel).toHaveBeenCalledOnce();
  expect(search).not.toHaveBeenCalled();
});

it("updates a controlled Search live on every keystroke via onChange", async () => {
  const user = userEvent.setup();
  const commits: Array<string | null> = [];
  function ControlledSearch() {
    const [kw, setKw] = useState<string | null>("");
    return <Search label="LiveKeyword" value={kw} onChange={setKw} onCommit={(v) => commits.push(v)} />;
  }
  render(<ControlledSearch />);
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "LiveKeyword" });
  await user.type(input, "abc");
  expect(input.value).toBe("abc");
  expect(commits).toEqual([]);
});

it("respects InputGroup restrictions on the keyword and search actions", async () => {
  const submit = vi.fn();
  render(<InputGroup disabled>
    <Search label="Keyword" defaultValue="Draft" searchButton buttonText="Find" onSearch={submit} />
  </InputGroup>);
  expect((screen.getByRole("textbox") as HTMLInputElement).disabled).toBe(true);
  const buttons = screen.getAllByRole("button", { name: "Find" }) as HTMLButtonElement[];
  expect(buttons.every(button => button.disabled)).toBe(true);
  await userEvent.setup().click(buttons[0]);
  expect(submit).not.toHaveBeenCalled();
});

it("passes the accepted value and its text to the reading renderer", () => {
  const read = vi.fn();
  const view = render(<Search id="ticket-keyword" ariaLabel="Ticket keyword" readPretty value={null}
    renderRead={read} />);
  expect(read).toHaveBeenLastCalledWith({ value: null, text: "" });
  expect(view.container.querySelector("#ticket-keyword")?.getAttribute("aria-label")).toBe("Ticket keyword");
  view.rerender(<Search readPretty value="Harbor" renderRead={read} />);
  expect(read).toHaveBeenLastCalledWith({ value: "Harbor", text: "Harbor" });
});

it("cancels a queued search and ignores an obsolete history item", async () => {
  const onSearch = vi.fn();
  const onChange = vi.fn();
  const onCancel = vi.fn();
  render(<Search label="Keyword" defaultValue="Dock" recentSearches={["Saved"]} showAction
    onSearch={onSearch} onChange={onChange} onCancel={onCancel} />);
  const input = screen.getByRole("textbox", { name: "Keyword" });
  fireEvent.focus(input);
  const stale = await screen.findByText("Saved");
  const cancel = screen.getByRole("button", { name: "取消" });
  await act(async () => {
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.click(cancel);
    fireEvent.click(stale);
  });
  expect(onChange.mock.calls.map(([value]) => value)).toEqual([""]);
  expect(onCancel).toHaveBeenCalledOnce();
  expect(onSearch).not.toHaveBeenCalled();
  fireEvent.focus(input);
  fireEvent.click(await screen.findByText("Saved"));
  await waitFor(() => expect(onSearch).toHaveBeenCalledOnce());
  expect(onSearch.mock.calls[0][0].modelValue).toBe("Saved");
});

it("routes a retained ref to the current editor when Search switches to and from a history popup", async () => {
  const ref = createRef<SearchInstance>();
  const direct = <Search ref={ref} label="Keyword" />;
  const view = render(direct);
  const api = ref.current!;
  const reference = screen.getByRole("textbox", { name:"Keyword" });

  view.rerender(<Search ref={ref} label="Keyword" editMode="popup" recentSearches={["Saved"]} />);
  act(() => api.focus());
  const editor = within(await screen.findByRole("dialog")).getByRole("textbox", { name:"Keyword" });
  await waitFor(() => expect(document.activeElement).toBe(editor));

  act(() => api.blur());
  expect(document.activeElement).not.toBe(editor);
  act(() => api.focus());
  expect(document.activeElement).toBe(editor);
  expect(ref.current).toBe(api);

  view.rerender(direct);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  act(() => api.focus());
  expect(document.activeElement).toBe(reference);
  act(() => api.blur());
  expect(document.activeElement).not.toBe(reference);
});

it("stops pending input and history choices when the full-screen search is cancelled", async () => {
  const onSearch = vi.fn();
  const onChange = vi.fn();
  const onInput = vi.fn();
  render(<Search label="Keyword" editMode="popup" defaultValue="Dock" recentSearches={["Saved"]}
    onSearch={onSearch} onChange={onChange} onInput={onInput} />);
  const reference = screen.getByRole("textbox", { name: "Keyword" });
  fireEvent.focus(reference);
  const dialog = within(await screen.findByRole("dialog"));
  const oldInput = dialog.getByRole("textbox", { name: "Keyword" });
  const stale = dialog.getByRole("button", { name: "Saved" });
  await act(async () => {
    fireEvent.click(dialog.getByRole("button", { name: "取消" }));
    fireEvent.input(oldInput, { target: { value: "Obsolete" } });
    fireEvent.keyDown(oldInput, { key: "Enter" });
    fireEvent.click(stale);
  });
  expect(onChange.mock.calls.map(([value]) => value)).toEqual([""]);
  expect(onInput).not.toHaveBeenCalled();
  expect(onSearch).not.toHaveBeenCalled();
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  fireEvent.focus(reference);
  const next = within(await screen.findByRole("dialog"));
  fireEvent.click(next.getByRole("button", { name: "Saved" }));
  await waitFor(() => expect(onSearch).toHaveBeenCalledOnce());
  expect(onSearch.mock.calls[0][0].modelValue).toBe("Saved");
});

it("retires rendered history options before switching to a new search field", async () => {
  const onSearch = vi.fn();
  const onModelChange = vi.fn();
  const fields = [{ label: "Dock name", value: "name" }, { label: "Dock code", value: "code" }];
  render(<Search label="Keyword" fields={fields} model={{ name: "Harbor", keep: true }}
    recentSearches={["Saved"]} onSearch={onSearch} onModelChange={onModelChange} />);
  const input = screen.getByRole("textbox");
  fireEvent.focus(input);
  const historyItem = await screen.findByText("Saved");
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
  const code = await screen.findByRole("option", { name: "Dock code" });
  expect(historyItem.isConnected).toBe(true);
  await act(async () => {
    fireEvent.click(code);
    fireEvent.click(historyItem);
  });
  expect(onModelChange.mock.calls).toEqual([[{ name: undefined, code: "", keep: true }]]);
  expect(onSearch).not.toHaveBeenCalled();
});
