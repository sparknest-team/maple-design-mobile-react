import { createRef } from "react";
import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { TimeRange } from "../index";
import { Time, type TimeInstance } from "../../time";
import { Form } from "../../form";
import DeliveryWindowForm from "../example/demos/DeliveryWindowForm.en-US";
afterEach(cleanup);

it("commits the range when ArrowDown opens the panel and retains typed edits across Tab", () => {
  const events: string[] = [];
  const view = render(<TimeRange editMode="direct" inputEditable format="HH:mm" defaultValue={["09:00", "10:00"]}
    popupContainer={false} onChange={value => events.push("change " + value?.join("-"))}
    onOpenChange={open => events.push("open " + open)} />);
  const [start, end] = view.getAllByRole("combobox") as HTMLInputElement[];
  fireEvent.change(end, { target: { value: "10:15" } });
  fireEvent.keyDown(end, { key: "ArrowDown" });
  expect(events).toEqual(["change 09:00-10:15", "open true"]);
  fireEvent.change(start, { target: { value: "09:30" } });
  fireEvent.keyDown(start, { key: "Tab" });
  fireEvent.blur(start, { relatedTarget: end });
  expect(start.value).toBe("09:30");
  expect(events).toEqual(["change 09:00-10:15", "open true", "open false"]);
  fireEvent.blur(end);
  expect(events).toEqual(["change 09:00-10:15", "open true", "open false", "change 09:30-10:15"]);
});

it("keeps the custom separator and committed form range when a cleared draft fails validation", async () => {
  const view = render(<DeliveryWindowForm />);
  const reference = view.getByRole("button", { name: "Delivery window" });
  expect(reference.textContent).toContain("09:00 to 18:00");
  fireEvent.click(reference);
  fireEvent.click(view.getByRole("button", { name: "清空" }));
  await act(async () => { fireEvent.click(view.getByRole("button", { name: "确认" })); });
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(view.getByRole("dialog").textContent).toContain("Select a complete delivery window.");
  expect(reference.textContent).toContain("09:00 to 18:00");
  await act(async () => { fireEvent.click(view.getByRole("button", { name: "关闭" })); });
  expect(view.queryByRole("dialog")).toBeNull();
  await act(async () => { fireEvent.click(view.getByRole("button", { name: "Save window" })); });
  expect(view.getByRole("status").textContent).toBe("09:00 to 18:00");
});

it("cancels both endpoints together and submits one range after a rejected guard is retried", async () => {
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const update = vi.fn();
  const change = vi.fn();
  const view = render(<TimeRange defaultValue={["09:00","10:00"]} format="HH:mm" step={{minute:15}}
    onChange={change} onValueChange={update} beforeCommit={guard} showNowButton={false}/>);
  const reference = view.getByRole("button");
  fireEvent.click(reference);
  fireEvent.keyDown(view.getAllByRole("listbox")[1],{key:"ArrowDown"});
  fireEvent.keyDown(view.getAllByRole("listbox")[3],{key:"ArrowDown"});
  fireEvent.keyDown(view.getByRole("dialog"),{key:"Escape"});
  expect(reference.textContent).toBe("09:00 ~ 10:00");
  fireEvent.click(reference);
  fireEvent.keyDown(view.getAllByRole("listbox")[3],{key:"ArrowDown"});
  const confirm = view.getByRole("button",{name:"确认"});
  await act(async()=>{fireEvent.click(confirm);});
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  await act(async()=>{fireEvent.click(confirm);});
  expect(change.mock.calls).toEqual([[["09:00","10:15"],[expect.any(Date),expect.any(Date)]]]);
  expect(document.activeElement).toBe(reference);
  expect(update).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledBefore(change);
});

it("retains an incomplete text draft when focus moves between endpoints and submits once on leaving the range",()=>{
  const change=vi.fn();
  const view=render(<form aria-label="Schedule"><TimeRange editMode="direct" format="HH:mm" inputEditable
    placeholder={["Start","End"]} onChange={change}/></form>);
  const [start,end]=view.getAllByRole("combobox") as HTMLInputElement[];
  fireEvent.change(start,{target:{value:"09:00"}});
  fireEvent.blur(start,{relatedTarget:end});
  expect(start.value).toBe("09:00");
  expect(change).not.toHaveBeenCalled();
  fireEvent.change(end,{target:{value:"10:45"}});
  fireEvent.blur(end);
  expect(change.mock.calls).toEqual([[["09:00","10:45"],[expect.any(Date),expect.any(Date)]]]);
  expect([start.value,end.value]).toEqual(["09:00","10:45"]);
});

it("restores invalid and parent-rejected typed ranges and discards drafts when editing is disabled",()=>{
  const change=vi.fn();
  const props={format:"HH:mm",value:["09:00","10:00"],onChange:change,editMode:"direct" as const};
  const view=render(<TimeRange {...props} inputEditable/>);
  const end=view.getAllByRole("combobox")[1] as HTMLInputElement;
  fireEvent.change(end,{target:{value:"08:00"}});
  fireEvent.keyDown(end,{key:"Enter"});
  expect(change).not.toHaveBeenCalled();
  expect(end.value).toBe("10:00");
  fireEvent.change(end,{target:{value:"11:00"}});
  fireEvent.keyDown(end,{key:"Enter"});
  fireEvent.blur(end);
  expect(change).toHaveBeenCalledTimes(1);
  expect(end.value).toBe("10:00");
  fireEvent.change(end,{target:{value:"12:00"}});
  view.rerender(<TimeRange {...props} inputEditable={false}/>);
  view.rerender(<TimeRange {...props} inputEditable/>);
  expect(end.value).toBe("10:00");
});

it("opens from the end input, applies Now only to the end and restores focus after confirmation",()=>{
  vi.useFakeTimers({toFake:["Date"]});
  try {
    vi.setSystemTime(new Date(2026,11,2,17,24));
    const change=vi.fn();
    const view=render(<TimeRange editMode="direct" defaultValue={["09:00","10:00"]} format="HH:mm" onChange={change}/>);
    const end=view.getAllByRole("combobox")[1];
    fireEvent.keyDown(end,{key:"ArrowDown"});
    expect(view.getByText("10:00", {selector:"dd"}).parentElement?.getAttribute("aria-current")).toBe("true");
    fireEvent.click(view.getByRole("button", {name: "结束时间此刻"}));
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(view.getByRole("button", {name: "确认"}));
    expect(change.mock.calls[0][0]).toEqual(["09:00","17:24"]);
    expect(document.activeElement).toBe(end);
  } finally {vi.useRealTimers();}
});

it("honors icon-only opening and a shared description and distinct endpoint placeholders",()=>{
  const view=render(<TimeRange editMode="direct" placeholder={["First"]} openTriggerTarget="icon" showNowButton={false}
    aria-describedby="common"/>);
  const [start,end]=view.getAllByRole("combobox") as HTMLInputElement[];
  expect([start.placeholder,end.placeholder]).toEqual(["First",""]);
  expect([start,end].map(input=>input.getAttribute("aria-describedby"))).toEqual(["common","common"]);
  fireEvent.click(end);
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.click(view.getByRole("button"));
  expect(view.getByRole("dialog")).toBeTruthy();
});

it("opens the direct field on the focused endpoint and switches grouping without publishing",()=>{
  const props={editMode:"direct" as const,defaultValue:["08:30","17:30"],format:"HH:mm",onChange:vi.fn()};
  const view=render(<TimeRange {...props} rangeGrouping="endpoint"/>);
  fireEvent.keyDown(view.getAllByRole("combobox")[1],{key:"ArrowDown"});
  expect(view.getAllByRole("listbox")).toHaveLength(2);
  expect(view.getByRole("dialog").querySelectorAll("[aria-pressed]")[1].getAttribute("aria-pressed")).toBe("true");
  view.rerender(<TimeRange {...props} rangeGrouping="part"/>);
  expect(view.getAllByRole("listbox")).toHaveLength(4);
  expect(props.onChange).not.toHaveBeenCalled();
});

it("inherits the form editing mode for single and range time fields and respects field overrides", () => {
  const draw = (mode: "direct" | "popup", rangeMode?: "direct" | "popup") => <Form editMode={mode}>
    <Time aria-label="Pickup" format="HH:mm" defaultValue="08:00"/>
    <TimeRange format="HH:mm" defaultValue={["09:00", "10:00"]} editMode={rangeMode}/>
  </Form>;
  const view = render(draw("direct"));
  expect(view.getAllByRole("combobox")).toHaveLength(3);
  view.rerender(draw("popup"));
  expect(view.queryAllByRole("combobox")).toHaveLength(0);
  expect(view.getAllByRole("button")).toHaveLength(2);
  view.rerender(draw("popup", "direct"));
  expect(view.getAllByRole("combobox")).toHaveLength(2);
  expect(view.getByRole("button", {name: "Pickup"}).getAttribute("aria-haspopup")).toBe("dialog");
});

it.each(["part", "endpoint"] as const)("targets the chosen %s popup header and resets to start on reopening", async rangeGrouping => {
  vi.useFakeTimers({toFake: ["Date"]});
  try {
    vi.setSystemTime(new Date(2026, 11, 2, 17, 24));
    const change = vi.fn();
    const view = render(<TimeRange defaultOpen format="HH:mm" rangeGrouping={rangeGrouping}
      defaultValue={["09:00", "10:00"]} onChange={change}/>);
    expect(view.getByRole("button", {name: "开始时间此刻"})).toBeTruthy();
    if (rangeGrouping === "endpoint") fireEvent.click(view.getByRole("button", {name: "10:00"}));
    else fireEvent.focus(view.getAllByRole("listbox")[2]);
    fireEvent.click(view.getByRole("button", {name: "结束时间此刻"}));
    expect(change).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(view.getByRole("button", {name: "确认"})); });
    expect(change.mock.lastCall?.[0]).toEqual(["09:00", "17:24"]);
    fireEvent.click(view.getByRole("button", {name: "09:00 ~ 17:24"}));
    expect(view.getByRole("button", {name: "开始时间此刻"})).toBeTruthy();
  } finally { vi.useRealTimers(); }
});

it.each(["part", "endpoint"] as const)("keeps %s popup range validation in footer and Now beside the wheel", async rangeGrouping => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 11, 2, 17, 24));
    const change = vi.fn();
    const view = render(<TimeRange defaultOpen format="HH:mm" rangeGrouping={rangeGrouping}
      defaultValue={["09:00", "10:00"]} onChange={change} />);
    const dialog = view.getByRole("dialog");
    const startNow = within(dialog).getByRole("button", { name: "开始时间此刻" });
    const confirm = within(dialog).getByRole<HTMLButtonElement>("button", { name: "确认" });
    const footer = confirm.closest("footer");
    expect(footer).not.toBeNull();
    expect(startNow.closest(".mp-temporal-wheel-now")).not.toBeNull();
    expect(startNow.closest("footer")).toBeNull();

    fireEvent.click(startNow);
    const error = within(dialog).getByRole("alert");
    expect(error.closest(".mp-field-presentation__body")).toBeNull();
    expect(error.closest(".mp-field-presentation__error")?.nextElementSibling).toBe(footer);
    expect(confirm.disabled).toBe(true);
    expect(change).not.toHaveBeenCalled();

    if (rangeGrouping === "endpoint") fireEvent.click(within(dialog).getByRole("button", { name: "10:00" }));
    else fireEvent.focus(within(dialog).getAllByRole("listbox")[2]);
    const endNow = within(dialog).getByRole("button", { name: "结束时间此刻" });
    expect(endNow.closest(".mp-temporal-wheel-now")).not.toBeNull();
    fireEvent.click(endNow);
    expect(within(dialog).queryByRole("alert")).toBeNull();
    expect(confirm.disabled).toBe(false);
    expect(change).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(confirm); });
    expect(change.mock.calls.map(([value]) => value)).toEqual([["17:24", "17:24"]]);
  } finally { vi.useRealTimers(); }
});

it("applies validation and popup relationships to both direct time inputs", () => {
  const tree = (invalid: boolean, open: boolean, status?: "danger" | "default") => (
    <Form.Item label="Delivery" validateStatus={invalid ? "danger" : "success"}>
      <TimeRange editMode="direct" status={status} open={open} aria-invalid="grammar" aria-controls="help" />
    </Form.Item>
  );
  const view = render(tree(false, false));
  const inputs = view.getAllByRole("combobox");
  const root = view.container.querySelector(".mp-time-range")!;
  expect(root.getAttribute("aria-invalid")).toBeNull();
  expect(root.getAttribute("aria-controls")).toBeNull();
  const check = (invalid: string, controls: string) => {
    for (const input of inputs) {
      expect(input.getAttribute("aria-invalid")).toBe(invalid);
      expect(input.getAttribute("aria-controls")).toBe(controls);
    }
  };
  check("grammar", "help");
  view.rerender(tree(false, true, "danger"));
  check("true", view.getByRole("dialog").id);
  view.rerender(tree(true, false));
  check("true", "help");
  view.rerender(tree(true, false, "default"));
  check("grammar", "help");
});

it("routes native attributes and editing events to the active endpoint", () => {
  const seen: EventTarget[] = [];
  const record = (event: { currentTarget: EventTarget }) => seen.push(event.currentTarget);
  const view = render(<TimeRange editMode="direct" inputEditable inputMode="numeric" enterKeyHint="done"
    data-field="delivery" onPaste={record} onCompositionStart={record} onCompositionEnd={record}
    onKeyDown={event => { record(event); event.preventDefault(); }} />);
  const inputs = view.getAllByRole("combobox");
  expect(Array.from(view.container.querySelectorAll('[data-field="delivery"]'))).toEqual(inputs);
  for (const input of inputs) {
    expect(input.getAttribute("inputmode")).toBe("numeric");
    expect(input.getAttribute("enterkeyhint")).toBe("done");
    fireEvent.paste(input);
    fireEvent.compositionStart(input);
    fireEvent.compositionEnd(input);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(seen.splice(0)).toEqual([input, input, input, input]);
    expect(view.queryByRole("dialog")).toBeNull();
  }
});

it("uses a single popup reference and omits missing endpoints from its summary", () => {
  const view = render(<TimeRange placeholder={["Start", "End"]} />);
  expect(view.getByRole("button").textContent).toBe("—");
  view.rerender(<TimeRange placeholder="Choose hours" />);
  expect(view.getByRole("button", {name: "Choose hours"}).textContent).toBe("Choose hours");
  view.rerender(<TimeRange readOnly value={[undefined, "10:00"]} format="HH:mm" />);
  const button = view.getByRole("button", {name: "10:00"});
  expect(button.getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(button);
  expect(view.queryByRole("dialog")).toBeNull();
});

it("evaluates the time range empty factory per clear and copies its result before confirmation", async () => {
  const sentinel = ["06:00", "07:00"];
  const factory = vi.fn(() => sentinel);
  const changed = vi.fn();
  const view = render(<TimeRange format="HH:mm" defaultValue={["09:00", "10:00"]}
    emptyValue={factory} clearable onChange={changed} />);
  expect(factory).not.toHaveBeenCalled();
  function openAndClear() {
    fireEvent.click(view.getByRole("button"));
    fireEvent.click(view.getByRole("button", {name: "清空"}));
  }
  openAndClear();
  await act(async () => { fireEvent.click(view.getByRole("button", {name: "关闭"})); });
  expect(changed).not.toHaveBeenCalled();
  openAndClear();
  sentinel[1] = "08:00";
  await act(async () => { fireEvent.click(view.getByRole("button", {name: "确认"})); });
  expect(factory).toHaveBeenCalledTimes(2);
  expect(changed.mock.calls[0][0]).toEqual(["06:00", "07:00"]);
});

it("resets the active endpoint only after the direct field's controlled popup closes", () => {
  const request = vi.fn();
  const draw = (open: boolean) => <TimeRange editMode="direct" rangeGrouping="endpoint" open={open}
    onOpenChange={request} defaultValue={["09:00","18:00"]} format="HH:mm"/>;
  const view = render(draw(true));
  const endpoint = (time: string) => view.getByRole("button", {name:time});
  const trigger = view.container.querySelector(".mp-picker-field__open-trigger")!;
  fireEvent.click(endpoint("18:00"));
  expect(endpoint("18:00").getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(trigger);
  expect(request.mock.calls).toEqual([[false]]);
  expect(endpoint("18:00").getAttribute("aria-pressed")).toBe("true");
  view.rerender(draw(false));
  expect(view.queryByRole("dialog")).toBeNull();
  view.rerender(draw(true));
  expect(endpoint("09:00").getAttribute("aria-pressed")).toBe("true");
});

it.each(["focus", "click"] as const)("keeps a read-only endpoint %s from changing the next panel's active side", action => {
  const draw = (readOnly: boolean) => <TimeRange editMode="direct" rangeGrouping="endpoint" readOnly={readOnly}
    defaultValue={["09:00","18:00"]} format="HH:mm" popupContainer={false} />;
  const view = render(draw(true));
  const end = view.getAllByRole("combobox")[1];
  const trigger = view.container.querySelector<HTMLButtonElement>(".mp-picker-field__open-trigger")!;
  const isActive = (time: string) => view.getByRole("button", {name:time}).getAttribute("aria-pressed");

  const before = document.activeElement;
  if (action === "focus") {
    act(() => end.focus());
  } else {
    fireEvent.click(end);
  }
  expect(document.activeElement).toBe(action === "focus" ? end : before);
  expect(view.queryByRole("dialog")).toBeNull();
  expect(trigger.disabled).toBe(true);

  view.rerender(draw(false));
  fireEvent.click(trigger);
  expect(isActive("09:00")).toBe("true");
  fireEvent.keyDown(end, {key:"Escape"});
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.keyDown(end, {key:"ArrowDown"});
  expect(isActive("18:00")).toBe("true");
});

it("describes only the end input when the committed range crosses midnight", () => {
  const field = (value: [string, string], showNextDay = true) => <TimeRange id="overnight-range"
    editMode="direct" format="hh:mm A" value={value} showNextDay={showNextDay} aria-describedby="schedule-hint" />;
  const view = render(field(["11:30 PM", "12:00 AM"]));
  const [start, end] = view.getAllByRole("combobox");
  expect(start.getAttribute("aria-describedby")).toBe("schedule-hint");
  expect(end.getAttribute("aria-describedby")).toBe("schedule-hint overnight-range-next-day");
  expect(view.getByText("次日").id).toBe("overnight-range-next-day");

  view.rerender(field(["08:30 AM", "12:00 PM"]));
  expect(end.getAttribute("aria-describedby")).toBe("schedule-hint");
  expect(view.queryByText("次日")).toBeNull();

  view.rerender(field(["11:30 PM", "12:00 AM"], false));
  expect(end.getAttribute("aria-describedby")).toBe("schedule-hint");
  expect(view.queryByText("次日")).toBeNull();
});

it.each(["part", "endpoint"] as const)("focuses the requested time wheel in %s mode and resets after saving", async rangeGrouping => {
  const ref = createRef<TimeInstance>();
  const change = vi.fn();
  vi.useFakeTimers({toFake:["Date"]});
  try {
    vi.setSystemTime(new Date(2026, 11, 2, 17, 24));
    const view = render(<TimeRange ref={ref} editMode="popup" rangeGrouping={rangeGrouping}
      defaultValue={["09:00","10:00"]} format="HH:mm" popupContainer={false} onValueChange={change} />);
    act(() => ref.current!.focus(1));
    expect(document.activeElement?.getAttribute("aria-label")).toMatch(/结束时间/);
    expect(change).not.toHaveBeenCalled();
    act(() => ref.current!.focus(0));
    expect(document.activeElement?.getAttribute("aria-label")).toMatch(/开始时间/);
    act(() => ref.current!.focus(1));
    fireEvent.click(view.getByRole("button", {name:"结束时间此刻"}));
    expect(change).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(view.getByRole("button", {name:"确认"})); });
    expect(change).toHaveBeenCalledExactlyOnceWith(["09:00","17:24"]);
    expect(document.activeElement).toBe(view.getByRole("button", {name:"09:00 ~ 17:24"}));
    fireEvent.click(view.getByRole("button", {name:"09:00 ~ 17:24"}));
    expect(view.getByRole("button", {name:"开始时间此刻"})).toBeTruthy();
  } finally { vi.useRealTimers(); }
});

it("retains the requested end wheel until the controlled popup actually closes", () => {
  const ref = createRef<TimeInstance>();
  const requested = vi.fn();
  const draw = (open:boolean) => <TimeRange ref={ref} editMode="popup" rangeGrouping="part"
    value={["09:00", "10:00"]} format="HH:mm" open={open} onOpenChange={requested} popupContainer={false} />;
  const view = render(draw(false));
  act(() => ref.current!.focus(1));
  expect(requested.mock.calls).toEqual([[true]]);
  view.rerender(draw(true));
  expect(document.activeElement?.getAttribute("aria-label")).toMatch(/结束时间/);
  fireEvent.click(view.getByRole("button", {name:"关闭"}));
  expect(requested.mock.calls).toEqual([[true], [false]]);
  expect(view.getByRole("button", {name:"结束时间此刻"})).toBeTruthy();
  view.rerender(draw(false));
  view.rerender(draw(true));
  expect(view.getByRole("button", {name:"开始时间此刻"})).toBeTruthy();
});
