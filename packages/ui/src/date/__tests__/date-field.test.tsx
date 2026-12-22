import { createRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  act, cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Date as DateInput, DatePicker, type DateInstance, type DateInteractiveMode, type DatePopupOptions } from "../index";
import DateRange, { DateRangePicker, type DateRangePickerOptions } from "../../date-range";
import { enUS } from "../../locale";
import { LocaleProvider } from "../../locale-provider";
afterEach(cleanup);

it("applies calendar defaults to the single-date field while keeping explicit props and the standalone panel independent", () => {
  DateInput.setPropsDefaults({defaultPickerValue:"2027-02-01", showNowButton:false});
  try {
    const view = render(<DateInput editMode="direct" defaultOpen popupContainer={false}/>);
    const panel = within(view.getByRole("dialog"));
    expect(panel.getByRole("button",{name:"2027-02-14"})).toBeTruthy();
    expect(panel.queryByRole("button",{name:"此刻"})).toBeNull();

    view.rerender(<DateInput key="override" editMode="direct" defaultOpen popupContainer={false}
      defaultPickerValue="2028-03-01" showNowButton/>);
    const override = within(view.getByRole("dialog"));
    expect(override.getByRole("button",{name:"2028-03-14"})).toBeTruthy();
    expect(override.getByRole("button",{name:"此刻"})).toBeTruthy();

    view.rerender(<DatePicker defaultValue="2029-04-10"/>);
    expect(view.getByRole("button",{name:"2029-04-10"})).toBeTruthy();
    expect(view.getByRole("button",{name:"此刻"})).toBeTruthy();
  } finally {
    DateInput.setPropsDefaults({defaultPickerValue:undefined, showNowButton:undefined});
  }
});


it("displays a month/day range independently of its serialized separator", () => {
  const update = vi.fn();
  render(<DateRange editMode="direct" defaultValue={["09-10", "10-10"]} format="MM/DD" valueFormat="MM-DD"
    placeholder={["Start month and day", "End month and day"]} onValueChange={update} />);
  const first = screen.getByPlaceholderText<HTMLInputElement>("Start month and day");
  const last = screen.getByPlaceholderText<HTMLInputElement>("End month and day");
  expect([first.value, last.value]).toEqual(["09/10", "10/10"]);
  fireEvent.change(last, {target: {value:"11/12"}});
  fireEvent.keyDown(last, {key:"Enter"});
  expect(update).toHaveBeenCalledExactlyOnceWith(["09-10", "11-12"]);
  expect(last.value).toBe("11/12");
});

it("retains the original year when the range wheel hides it", () => {
  const update = vi.fn();
  render(<LocaleProvider locale="en-US" messages={{"en-US":enUS}}>
    <DateRangePicker defaultValue={["2024-02-28", "2024-03-01"]} format="MM-DD" valueFormat="YYYY-MM-DD"
      interactiveMode="picker" rangeGrouping="endpoint" dateFields={["month", "day"]}
      disableConfirm={false} onValueChange={update}/>
  </LocaleProvider>);
  expect(screen.getAllByRole("listbox")).toHaveLength(2);
  fireEvent.keyDown(screen.getByRole("listbox", {name:"D"}), {key:"ArrowDown"});
  expect(update).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name:"Confirm"}));
  expect(update).toHaveBeenCalledExactlyOnceWith(["2024-02-29", "2024-03-01"]);
});

it.each([DateInput, DateRange])("keeps the field reference and lifecycle when given legacy popup props", Field => {
  const onOpenChange = vi.fn();
  const renderReference = vi.fn(() => <button>Replacement</button>);
  const onOpen = vi.fn(), onClose = vi.fn();
  const legacyPopupProps = {
    open: true, defaultOpen: true, renderReference, onOpen, onClose, popupContainer: "#delivery-mount",
    popupClass: [["delivery-popup"], { compact: true, wide: false }],
  };
  const popupProps = legacyPopupProps as unknown as DatePopupOptions;
  const field = (popupContainer?: false) => <>
    <div id="delivery-mount" />
    <Field editMode="direct" popupContainer={popupContainer} popupProps={popupProps} onOpenChange={onOpenChange} />
  </>;
  const view = render(field(false));
  expect(renderReference).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
  const input = screen.getAllByRole("combobox")[0]!;
  fireEvent.keyDown(input, { key: "ArrowDown" });
  const panel = screen.getByRole("dialog");
  const target = view.container.querySelector("#delivery-mount")!;
  expect(panel.closest(".delivery-popup.compact")).toBeTruthy();
  expect(view.container.contains(panel)).toBe(true);
  expect(target.contains(panel)).toBe(false);
  fireEvent.keyDown(input, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  view.rerender(field());
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(target.contains(screen.getByRole("dialog"))).toBe(true);
  expect(onOpen).not.toHaveBeenCalled();
  expect(onClose).not.toHaveBeenCalled();
});

it("applies the nested panel first weekday to a week field's display", () => {
  const view = render(<DateInput type="week" editMode="direct" value="2021-01-03"
    datePickerProps={{ dayStartOfWeek: 0 }} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  expect(input.value).toBe("2021-1周");
  view.rerender(<DateInput type="week" editMode="direct" value="2021-01-03"
    datePickerProps={{ dayStartOfWeek: 1 }} />);
  expect(input.value).toBe("2020-53周");
});
it("keeps the date panel open during IME Escape and reads the final composed text", () => {
  const change = vi.fn();
  render(<DateInput defaultOpen editMode="direct" defaultValue="2025-01-15" onChange={change} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.compositionStart(input);
  fireEvent.keyDown(input, { key: "Escape" });
  expect(input.getAttribute("aria-expanded")).toBe("true");
  fireEvent.compositionEnd(input, { target: { value: "2025-01-18" } });
  fireEvent.keyDown(input, { key: "Escape", keyCode: 229 });
  expect(input.getAttribute("aria-expanded")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Enter" });
  expect(change.mock.lastCall?.[0]).toBe("2025-01-18");
});
it("restores rejected controlled text, emits model and display payloads only once, and ignores IME Enter", () => {
  const onChange = vi.fn();
  const onValueChange = vi.fn();
  const props = { value: "2025-01-15", format: "DD/MM/YYYY", onChange, onValueChange };
  const { rerender } = render(<DateInput {...props} aria-label="Visit" />);
  const input = screen.getByRole<HTMLInputElement>("combobox", {
    name: "Visit",
  });
  fireEvent.compositionStart(input);
  fireEvent.change(input, { target: { value: "18/01/2025" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(onChange.mock.calls).toEqual([
    ["2025-01-18", new Date(2025, 0, 18), "18/01/2025"],
  ]);
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("2025-01-18");
  expect(onValueChange).toHaveBeenCalledBefore(onChange);
  expect(input.value).toBe("15/01/2025");
  fireEvent.blur(input);
  expect(onChange).toHaveBeenCalledTimes(1);
  rerender(<DateInput {...props} value="2025-01-18" />);
  expect(input.value).toBe("18/01/2025");
});
it("rejects nonexistent dates and out-of-bounds dates and discards drafts when editing becomes readonly", () => {
  const onChange = vi.fn(),
    props = {
      defaultValue: "2025-01-15",
      format: "DD/MM/YYYY",
      min: "2025-01-10",
      max: "2025-01-20",
      onChange,
    };
  const { rerender } = render(<DateInput {...props} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  for (const value of ["31/02/2025", "22/01/2025"]) {
    fireEvent.change(input, { target: { value } });
    fireEvent.blur(input);
    expect(input.value).toBe("15/01/2025");
  }
  fireEvent.change(input, { target: { value: "16/01/2025" } });
  rerender(<DateInput {...props} inputEditable={false} />);
  expect(input.readOnly).toBe(true);
  rerender(<DateInput {...props} />);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(onChange).not.toHaveBeenCalled();
});
it("commits text before opening from a field click and leaves an already open panel open", () => {
  const events: string[] = [];
  render(<DateInput defaultValue="2025-01-15" format="DD/MM/YYYY" popupContainer={false}
    onChange={value => events.push("change " + value)} onOpenChange={open => events.push("open " + open)} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.change(input, { target: { value: "18/01/2025" } });
  input.setSelectionRange(input.value.length, input.value.length);
  fireEvent.click(input);
  expect(events).toEqual(["change 2025-01-18", "open true"]);
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.change(input, { target: { value: "19/01/2025" } });
  input.setSelectionRange(input.value.length, input.value.length);
  fireEvent.click(input);
  fireEvent.blur(input);
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(events).toEqual(["change 2025-01-18", "open true", "change 2025-01-19"]);
});

it("edits ranges across input focus and rejects reversed endpoints without touching locked values", () => {
  const onChange = vi.fn(),
    ref = createRef<DateInstance>();
  const props = {
    ref,
    defaultValue: ["2025-01-15", "2025-01-20"],
    onChange,
    placeholder: ["Start", "End"],
  };
  const { rerender } = render(<DateRange {...props} />);
  const first = screen.getByPlaceholderText<HTMLInputElement>("Start");
  const last = screen.getByPlaceholderText<HTMLInputElement>("End");
  fireEvent.change(first, { target: { value: "2025-01-22" } });
  fireEvent.blur(first, { relatedTarget: last });
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.keyDown(last, { key: "Enter" });
  expect(first.value).toBe("2025-01-15");
  rerender(<DateRange {...props} disabled={[true, false]} />);
  ref.current!.focus(0);
  expect(document.activeElement).toBe(last);
  fireEvent.change(last, { target: { value: "2025-01-24" } });
  fireEvent.blur(last);
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2025-01-15", "2025-01-24"]);
});
it("opens a panel-only date with Enter or Space and closes it on native Tab navigation", () => {
  const opened = vi.fn(), changed = vi.fn();
  render(<DateInput inputEditable={false} popupContainer={false} onOpenChange={opened} onChange={changed} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  expect(input.readOnly).toBe(true);
  fireEvent.keyDown(input, { key: "Enter", ctrlKey: true });
  fireEvent.keyDown(input, { key: "Enter", repeat: true });
  expect(opened).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Enter" });
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(fireEvent.keyDown(input, { key: "Tab" })).toBe(true);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(fireEvent.keyDown(input, { key: " " })).toBe(false);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.keyUp(input, { key: " " });
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(opened.mock.calls).toEqual([[true], [false], [true]]);
  expect(changed).not.toHaveBeenCalled();
});

it("opens from the keyboard, cancels unconfirmed selection and commits the next selection from the actual popup", () => {
  const change = vi.fn(),
    open = vi.fn();
  render(
    <DateInput
      defaultValue="2026-07-02"
      onChange={change}
      onOpenChange={open}
      openTriggerTarget="icon"
      popupContainer={false}
    />,
  );
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.click(input);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.keyDown(input, { key: "ArrowDown" });
  let dialog = screen.getByRole("dialog");
  expect(input.getAttribute("aria-controls")).toBe(dialog.id);
  fireEvent.click(within(dialog).getByRole("button", { name: "2026-07-15" }));
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Escape" });
  expect(input.value).toBe("2026-07-02");
  fireEvent.keyDown(input, { key: "ArrowDown" });
  dialog = screen.getByRole("dialog");
  fireEvent.click(within(dialog).getByRole("button", { name: "2026-07-16" }));
  fireEvent.click(within(dialog).getByRole("button", { name: "确认" }));
  expect(input.value).toBe("2026-07-16");
  expect(open.mock.calls.map((call) => call[0])).toEqual([
    true,
    false,
    true,
    false,
  ]);
  expect(DateInput.Picker).toBe(DatePicker);
  expect(DateRange.Picker).toBe(DateRangePicker);
});
it("clears a timestamp to its configured empty sentinel and hides its formatted date", () => {
  const onChange = vi.fn(),
    onClear = vi.fn();
  render(
    <DateInput
      valueFormat="timestamp"
      emptyValue={0}
      emptyValues={[0]}
      defaultValue={Date.UTC(2026, 11, 2)}
      onChange={onChange}
      onClear={onClear}
    />,
  );
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.click(screen.getByRole("button", { name: "清空" }));
  expect(onChange.mock.calls[0]?.[0]).toBe(0);
  expect(onClear).toHaveBeenCalledTimes(1);
  expect(input.value).toBe("");
});
it("prevents the popup editor from committing a partial range and discards it on cancel", () => {
  const change = vi.fn(), update = vi.fn();
  render(
    <DateRange
      editMode="popup"
      defaultOpen
      defaultPickerValue="2026-12-02"
      onValueChange={update}
      onChange={change}
    />,
  );
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.click(dialog.getByRole("button", { name: "2026-12-02" }));
  expect(
    (dialog.getByRole("button", { name: "确认" }) as HTMLButtonElement)
      .disabled,
  ).toBe(true);
  fireEvent.click(dialog.getByRole("button", { name: "关闭" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
});
it("opens at the focused end month and confirms an end-only edit across calendar months", () => {
  const onChange = vi.fn();
  render(
    <DateRange
      rangeGrouping="endpoint"
      defaultValue={["2026-03-01", "2026-08-04"]}
      onChange={onChange}
    />,
  );
  const end = screen.getAllByRole<HTMLInputElement>("combobox")[1]!;
  fireEvent.focus(end);
  fireEvent.keyDown(end, { key: "ArrowDown" });
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.click(dialog.getByRole("button", { name: "2026-08-09" }));
  fireEvent.click(dialog.getByRole("button", { name: "确认" }));
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2026-03-01", "2026-08-09"]);
});

it.each(["direct", "popup"] as const)("combines nested wheel appearance with field overrides in %s mode", editMode => {
  render(<DateRange editMode={editMode} rangeGrouping="endpoint" defaultOpen popupContainer={false} interactiveMode="picker"
    defaultValue={["2026-12-02", "2026-12-09"]} dateFields={["month"]}
    dateRangePickerProps={{ pickerProps: { optionCount: 3, optionHeight: 20, className: "delivery-wheel" } }}
    pickerProps={{ optionHeight: 32 }} />);
  const column = screen.getByRole("listbox");
  expect(column.closest(".delivery-wheel")).toBeTruthy();
  expect(column.style.height).toBe("calc(96px)");
});

it.each(["direct", "popup"] as const)("keeps the %s range field in control of its nested panel", editMode => {
  const update = vi.fn(), nestedSelection = vi.fn();
  const legacyOptions = {
    className: "delivery-panel",
    rangeField: false,
    initialEndpoint: 1,
    hosted: false,
    canInteract: () => false,
    onSelect: nestedSelection,
  } as unknown as DateRangePickerOptions;
  render(<DateRange editMode={editMode} rangeGrouping="endpoint" defaultOpen popupContainer={false}
    defaultValue={["2026-12-02", "2026-12-09"]} dateRangePickerProps={legacyOptions}
    onValueChange={update}/>);
  const dialog = screen.getByRole("dialog");
  expect(dialog.querySelector(".delivery-panel.mp-date-range-picker")).toBeTruthy();
  fireEvent.click(within(dialog).getByRole("button", {name:"2026-12-04"}));
  fireEvent.click(within(dialog).getByRole("button", {name:"确认"}));
  expect(update).toHaveBeenCalledExactlyOnceWith(["2026-12-04", "2026-12-09"]);
  expect(nestedSelection).not.toHaveBeenCalled();
});

it("merges inner calendar appearance and limits touch navigation to eligible horizontal swipes", () => {
  const navigate = vi.fn();
  const field = (touchable: boolean) => <DateRange defaultOpen popupContainer={false} interactiveMode="page" pickerValue={["2026-12-01", "2027-01-01"]}
    dateRangePickerProps={{ datePickerProps: { color: "teal", touchable: false } }}
    datePickerProps={{ touchable }} onPickerValueChange={navigate} />;
  const view = render(field(false));
  const page = screen.getByRole("dialog").querySelector("section[data-mode=page]") as HTMLElement;
  const swipe = (dx: number, dy: number) => {
    fireEvent.touchStart(page, { touches: [{ clientX: 100, clientY: 100 }] });
    fireEvent.touchEnd(page, { touches: [], changedTouches: [{ clientX: 100 + dx, clientY: 100 + dy }] });
  };
  expect(page.style.getPropertyValue("--mp-date-calendar-selected-background-color")).toBe("teal");
  swipe(-60, 0);
  expect(navigate).not.toHaveBeenCalled();
  view.rerender(field(true));
  swipe(-20, 0);
  swipe(-40, 55);
  expect(navigate).not.toHaveBeenCalled();
  swipe(-65, 12);
  expect(navigate.mock.lastCall?.[0]).toEqual(["2027-01-01", "2027-02-01"]);
});

it("keeps the floating field hint separate from the inner calendar title and selected button elevation", () => {
  const field = (endpoint: boolean) => <DateRange defaultOpen popupContainer={false} interactiveMode="page" hint
    placeholder={["From", "Through"]} defaultValue={["2026-12-02", "2026-12-09"]}
    rangeGrouping={endpoint ? "endpoint" : "part"}
    dateRangePickerProps={{ datePickerProps: { hint: "Booking window", titleColor: "beige", buttonElevation: 4 } }}
    datePickerProps={{ titleColor: "teal" }} />;
  const view = render(field(false));
  const dialog = screen.getByRole("dialog");
  expect(within(dialog).getByText("Booking window").closest<HTMLElement>(".mp-date-picker__title")?.style.background).toBe("teal");
  expect(view.container.querySelector('span.mp-field-decorator__placeholder[aria-hidden="true"]')?.textContent).toBe("From");
  expect(within(dialog).getByRole("button", { name: "2026-12-02" }).classList.contains("mp-elevation--4")).toBe(true);
  expect(within(dialog).getByRole("button", { name: "2026-12-03" }).classList.contains("mp-elevation--4")).toBe(false);
  view.rerender(field(true));
  expect(within(dialog).queryByText("Booking window")).toBeNull();
});

it("uses range field defaults for shortcut preview and viewport without saving a cancelled selection", () => {
  const saved = ["2026-03-01", "2026-03-10"];
  const delivery = ["2026-08-01", "2026-08-10"];
  const shortcut = {label: "Delivery window", value: delivery};
  const change = vi.fn(), selected = vi.fn(), navigate = vi.fn();
  DateRange.setPropsDefaults({shortcuts: [shortcut], previewShortcut: true,
    defaultPickerValue: ["2026-04-01", "2026-05-01"], elevation: true});
  try {
    const view = render(<DateRange editMode="popup" defaultOpen defaultValue={saved}
      onChange={change} onSelectShortcut={selected} onPickerValueChange={navigate}/>);
    const day = (name: string) => screen.queryByRole("button", {name});
    expect(day("2026-04-10")).toBeTruthy();
    expect(view.baseElement.querySelector(".mp-date-panel__main.mp-elevation--2")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", {name:"快捷"}));
    fireEvent.mouseEnter(screen.getByRole("button", {name:"Delivery window"}));
    fireEvent.click(screen.getByRole("button", {name:"自定义"}));
    expect(day("2026-04-10")).toBeTruthy();
    expect(navigate).not.toHaveBeenCalled();
    expect(selected).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", {name:"快捷"}));
    fireEvent.click(screen.getByRole("button", {name:"Delivery window"}));
    expect(selected).toHaveBeenCalledExactlyOnceWith(shortcut);
    const mainDialog = screen.getByRole("dialog");
    fireEvent.click(within(mainDialog).getByRole("button", {name:"关闭"}));
    expect(change).not.toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(view.container.textContent).toContain("2026-03-01");
  } finally {
    DateRange.setPropsDefaults({shortcuts: undefined, previewShortcut: undefined, defaultPickerValue: undefined, elevation: undefined});
  }
});

it("keeps the configured viewport during shortcut focus and only saves on confirmation", () => {
  const delivery = ["2026-08-01", "2026-08-10"];
  const change = vi.fn();
  DateRange.setPropsDefaults({pickerValue:["2026-06-01","2026-07-01"], previewShortcut:false});
  try {
    render(<DateRange defaultOpen popupContainer={false} shortcuts={[{label:"Delivery", value:delivery}]}
      defaultPickerValue={["2026-09-01","2026-10-01"]} onChange={change}/>);
    expect(screen.getByRole("button", {name:"2026-06-10"})).toBeTruthy();
    fireEvent.click(screen.getByRole("button", {name:"快捷"}));
    const shortcut = screen.getByRole("button", {name:"Delivery"});
    fireEvent.focus(shortcut);
    fireEvent.click(shortcut);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", {name:"确认"}));
    expect(change.mock.calls.map(call=>call[0])).toEqual([delivery]);
  } finally {
    DateRange.setPropsDefaults({pickerValue:undefined, previewShortcut:undefined});
  }
});

it("stages a factory-produced undefined on editor clear and publishes only after approval", async () => {
  const initial=["2026-10-19","2026-10-22"];
  const factory=vi.fn(()=>undefined);
  const guard=vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const change=vi.fn();
  render(<DateRange value={initial} valueFormat="YYYY-MM-DD" editMode="popup" clearable
    emptyValue={factory} beforeCommit={guard} onChange={change}/>);
  expect(screen.getByRole("button",{name:"清空"})).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:initial[0]}));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button",{name:"清空"}));
  expect(factory).toHaveBeenCalledTimes(1);
  expect(guard).not.toHaveBeenCalled();
  const confirm=within(screen.getByRole("dialog")).getByRole("button",{name:"确认"});
  await act(async()=>fireEvent.click(confirm));
  expect(guard.mock.calls[0][0]).toMatchObject({value:undefined,previousValue:initial});
  expect(change).not.toHaveBeenCalled();
  await act(async()=>fireEvent.click(confirm));
  expect(change.mock.calls.map(call=>call[0])).toEqual([undefined]);
});

it("keeps the committed value after the owner rejects opening the range",()=>{
  const initial=["2026-10-19","2026-10-22"];
  const open=vi.fn(),change=vi.fn(),guard=vi.fn();
  const field=(visible:boolean)=><DateRange value={initial} open={visible} editMode="popup" valueFormat="YYYY-MM-DD"
    emptyValue={null} onOpenChange={open} onChange={change} beforeCommit={guard}/>;
  const view=render(field(false));
  fireEvent.click(screen.getByRole("button",{name:initial[1]}));
  expect(open).toHaveBeenCalledWith(true);
  expect(screen.queryByRole("dialog")).toBeNull();
  view.rerender(field(true));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button",{name:"确认"}));
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it("discards a reference clear when the empty factory locks a popup date endpoint", () => {
  const openChange = vi.fn();
  function Owner() {
    const [locked, setLocked] = useState(false);
    return <DateRange clearable editMode="popup" disabled={[false, locked]} defaultValue={["2026-12-02", "2026-12-09"]}
      onOpenChange={openChange} emptyValue={() => { flushSync(() => setLocked(true)); return undefined; }} />;
  }
  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name: "清空" }));
  expect(openChange).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("copies configured clear arrays and distinguishes omission from a factory returning undefined",()=>{
  const initial=["2026-10-19","2026-10-22"];
  const configured:string[]=[];
  const change=vi.fn();
  const field=(emptyValue?:string[] | (()=>undefined))=><DateRange value={initial} valueFormat="YYYY-MM-DD"
    emptyValue={emptyValue} onChange={change}/>;
  const view=render(field(configured));
  const clear=()=>fireEvent.click(screen.getByRole("button",{name:"清空"}));
  clear();
  expect(change.mock.calls[0][0]).not.toBe(configured);
  view.rerender(field(undefined)); clear();
  view.rerender(field(()=>undefined)); clear();
  expect(change.mock.calls.map(call=>call[0])).toEqual([[],[],undefined]);
});

it("renders field panel extras and keeps custom confirmation inside the active editing session", () => {
  const change = vi.fn();
  const view = render(<DateInput editMode="popup" defaultOpen defaultValue="2026-04-03"
    renderExtra={() => <p>Delivery cutoff</p>} onChange={change}
    renderActions={({ confirm, disabled }) => <button disabled={disabled} onClick={confirm}>Check draft</button>}/>);
  const dialog = screen.getByRole("dialog");
  const extra = within(dialog).getByText("Delivery cutoff");
  const customAction = within(dialog).getByRole("button", {name:"Check draft"});
  expect(extra.closest(".mp-date-panel__layout")).not.toBeNull();
  expect(customAction.closest("footer")?.contains(within(dialog).getByRole("button", {name:"确认"}))).toBe(true);
  fireEvent.click(within(dialog).getByRole("button", {name:"2026-04-04"}));
  fireEvent.click(within(dialog).getByRole("button", {name:"Check draft"}));
  expect(change).not.toHaveBeenCalled();
  expect(view.baseElement.contains(dialog)).toBe(true);
  fireEvent.click(within(dialog).getByRole("button", {name:"确认"}));
  expect(change.mock.lastCall?.[0]).toBe("2026-04-04");
});

it("shows reversed date-only range feedback via Message and clears it after a correction", () => {
  const change = vi.fn();
  render(<DateRange editMode="popup" defaultOpen rangeGrouping="endpoint" defaultValue={["2026-12-04", "2026-12-06"]} onChange={change}/>);
  const dialog = screen.getByRole("dialog");
  const panel = within(dialog);
  const confirm = panel.getByRole<HTMLButtonElement>("button", {name:"确认"});
  fireEvent.click(panel.getByRole("button", {name:"2026-12-09"}));
  const alert = screen.getByRole("alert");
  expect(alert.textContent).toContain("结束日期不能早于开始日期");
  expect(alert.closest(".mp-date-panel__layout")).toBeNull();
  expect(confirm.disabled).toBe(true);
  fireEvent.click(panel.getByRole("button", {name:"2026-12-03"}));
  expect(confirm.disabled).toBe(false);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(confirm);
  expect(change.mock.lastCall?.[0]).toEqual(["2026-12-03", "2026-12-06"]);
});

it("allows standalone custom actions to commit an edited value exactly once", () => {
  const change = vi.fn();
  render(<DatePicker defaultValue="2026-04-03" disableConfirm={false} showNowButton={false} onChange={change}
    renderActions={({ confirm, disabled }) => <button disabled={disabled} onClick={confirm}>Save date</button>}/>);
  fireEvent.click(screen.getByRole("button", {name:"2026-04-04"}));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name:"Save date"}));
  expect(change.mock.calls.map(call => call[0])).toEqual(["2026-04-04"]);
});

it("confirms nullable endpoints together through the public range picker", () => {
  const change = vi.fn();
  const update = vi.fn();
  const view = render(<DateRangePicker rangeGrouping="endpoint" onValueChange={update} value={[null, null]}
    defaultPickerValue="2026-12-01" disableConfirm={false} onChange={change}/>);
  fireEvent.click(view.getByRole("button", { name: "2026-12-02" }));
  const confirm = view.getByRole("button", { name: "确认" }) as HTMLButtonElement;
  expect(confirm.disabled).toBe(true);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.container.querySelectorAll("button.mp-date-panel__endpoint-tab")[1]!);
  fireEvent.click(view.getByRole("button", { name: "2026-12-03" }));
  expect(confirm.disabled).toBe(false);
  fireEvent.click(confirm);
  expect(update).toHaveBeenCalledExactlyOnceWith(["2026-12-02", "2026-12-03"]);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-12-02", "2026-12-03"]]);
});

it.each([DateInput, DateRange])("focuses the popup editor via its public ref and blurs without committing", Field => {
  const ref = createRef<DateInstance>();
  const change = vi.fn(), open = vi.fn();
  render(<Field ref={ref} editMode="popup" onOpenChange={open} onChange={change} />);
  act(() => ref.current!.focus());
  const panel = screen.getByRole("dialog");
  expect(panel.contains(document.activeElement)).toBe(true);
  act(() => ref.current!.blur());
  expect(panel.contains(document.activeElement)).toBe(false);
  expect(screen.getByRole("dialog")).toBe(panel);
  act(() => ref.current!.focus());
  expect(panel.contains(document.activeElement)).toBe(true);
  expect(open.mock.calls).toEqual([[true]]);
  expect(change).not.toHaveBeenCalled();
});

it.each(["click", "keydown"] as const)("opens at either popup endpoint via %s and restores the activating reference", activation => {
  const change = vi.fn();
  render(<DateRange editMode="popup" rangeGrouping="endpoint" value={["2026-09-12", "2026-11-20"]}
    popupContainer={false} onChange={change} />);
  for (const [date, tabLabel] of [["2026-09-12", "开始"], ["2026-11-20", "结束"]] as const) {
    const trigger = screen.getByRole("button", {name:date});
    if (activation === "click") fireEvent.click(trigger);
    else fireEvent.keyDown(trigger, {key:"ArrowDown"});
    const panel = screen.getByRole("dialog");
    expect(panel.querySelector(".mp-date-panel__endpoint-tab[aria-pressed=true]")?.textContent).toBe(tabLabel);
    fireEvent.click(within(panel).getByRole("button", {name:"关闭"}));
    expect(document.activeElement).toBe(trigger);
  }
  expect(change).not.toHaveBeenCalled();
});

it("keeps read-only dates focusable and skips the disabled endpoint", () => {
  const open = vi.fn();
  const tree = (locks: boolean[]) => <DateRange editMode="popup" readOnly disabled={locks}
    value={["2026-09-12", "2026-11-20"]} onOpenChange={open} />;
  const view = render(tree([false,false]));
  const start = screen.getByRole("button", {name:"2026-09-12"});
  const end = screen.getByRole("button", {name:"2026-11-20"});
  for (const node of [start,end]) {
    expect(node.tabIndex).toBe(0);
    node.focus();
    expect(document.activeElement).toBe(node);
    fireEvent.keyDown(node, {key:"Enter"});
    fireEvent.click(node);
  }
  view.rerender(tree([true,false]));
  expect(start.hasAttribute("tabindex")).toBe(false);
  expect(end.tabIndex).toBe(0);
  expect(open).not.toHaveBeenCalled();
});

it("uses custom read content only in reading mode and restores both popup endpoints for editing", () => {
  const read = vi.fn(() => <strong>Reserved</strong>);
  const field = (readPretty: boolean) => <DateRange editMode="popup" readPretty={readPretty}
    value={["2026-09-12", "2026-11-20"]} renderRead={read} />;
  const view = render(field(false));
  expect(read).not.toHaveBeenCalled();
  expect(screen.getByRole("button", {name:"2026-11-20"})).toBeTruthy();
  view.rerender(field(true));
  expect(screen.getByText("Reserved")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
  view.rerender(field(false));
  expect(screen.getByRole("button", {name:"2026-09-12"})).toBeTruthy();
  expect(screen.getByRole("button", {name:"2026-11-20"})).toBeTruthy();
});

it("keeps a nested calendar viewport independent of the field model when choosing a shortcut", () => {
  const onValueChange = vi.fn();
  const onPickerValueUpdate = vi.fn(), onPickerValueChange = vi.fn();
  const onSelectShortcut = vi.fn();
  const shortcut = { label: "Delivery day", value: "2025-03-18" };
  render(<DateInput defaultOpen editMode="direct" interactiveMode="page" value="2025-01-15" disableConfirm={false}
    datePickerProps={{ pickerValue: "2025-03-01", shortcuts: [shortcut] }}
    onPickerValueUpdate={onPickerValueUpdate} onPickerValueChange={onPickerValueChange} onSelectShortcut={onSelectShortcut} onValueChange={onValueChange} />);
  fireEvent.click(screen.getByRole("button", { name: "下一月" }));
  expect(onPickerValueChange.mock.lastCall?.[0]).toMatch(/^2025-04-/);
  expect(onPickerValueUpdate).toHaveBeenCalledExactlyOnceWith(onPickerValueChange.mock.lastCall?.[0]);
  expect(onPickerValueUpdate).toHaveBeenCalledBefore(onPickerValueChange);
  fireEvent.click(screen.getByRole("button", { name: "快捷" }));
  fireEvent.click(screen.getByRole("button", { name: "Delivery day" }));
  expect(onSelectShortcut).toHaveBeenCalledExactlyOnceWith(shortcut);
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "确认" }));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("2025-03-18");
});

it.each([
  ["direct", true], ["direct", false], ["popup", true], ["popup", false],
] as const)("confirms each %s date selection once while open with model echo %s", async (editMode, echo) => {
  const change = vi.fn(), close = vi.fn();
  function Field() {
    const [value, setValue] = useState("2026-07-02");
    return <DateInput value={value} onValueChange={next => { if (echo && typeof next === "string") setValue(next); }}
      onChange={change} open onOpenChange={next => { if (!next) close(); }}
      editMode={editMode} disableConfirm={false} />;
  }
  render(<Field />);
  const press = (name: string) => fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name }));
  for (const date of ["2026-07-15", "2026-07-20"]) {
    press(date);
    await act(async () => { press("确认"); });
    expect(change.mock.lastCall?.[0]).toBe(date);
    const requests = close.mock.calls.length;
    await act(async () => { press("确认"); });
    expect(close).toHaveBeenCalledTimes(requests);
    expect(screen.getByRole("dialog")).toBeTruthy();
  }
  expect(change.mock.calls.map(([value]) => value)).toEqual(["2026-07-15", "2026-07-20"]);
  expect(close).toHaveBeenCalledTimes(2);
});

it.each(["direct", "popup"] as const)("keeps a %s range draft through parent renders and resets after reopening", async editMode => {
  const update = vi.fn(), change = vi.fn(), close = vi.fn();
  function Field({ open }: { open: boolean }) {
    const [range, setRange] = useState(["2026-07-02", "2026-07-06"]);
    const [, setSelections] = useState(0);
    return <DateRange open={open} editMode={editMode} rangeGrouping="part" disableConfirm={false}
      value={[...range]}
      onSelect={() => setSelections(count => count + 1)}
      onValueChange={value => {
        update(value);
        if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setRange(value);
      }}
      onChange={change}
      onOpenChange={visible => { if (!visible) close(); }} />;
  }
  const view = render(<Field open />);
  const press = (name: string) => fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name }));

  const first = ["2026-07-14", "2026-07-16"];
  press(first[0]);
  press(first[1]);
  expect(update).not.toHaveBeenCalled();
  await act(async () => { press("确认"); });
  expect(update).toHaveBeenCalledExactlyOnceWith(first);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change.mock.calls.map(([value]) => value)).toEqual([first]);
  expect(close).toHaveBeenCalledTimes(1);
  await act(async () => { press("确认"); });
  expect(change).toHaveBeenCalledTimes(1);
  expect(close).toHaveBeenCalledTimes(1);

  view.rerender(<Field open={false} />);
  expect(screen.queryByRole("dialog")).toBeNull();
  view.rerender(<Field open />);
  const second = ["2026-07-18", "2026-07-21"];
  press(second[0]);
  press(second[1]);
  await act(async () => { press("确认"); });
  expect(update.mock.calls.map(([value]) => value)).toEqual([first, second]);
  expect(change.mock.calls.map(([value]) => value)).toEqual([first, second]);
  expect(close).toHaveBeenCalledTimes(2);
});


it.each(["direct", "popup"] as const)("renders the public DateRange separator in %s, keeping the text fallback separate", editMode => {
  const onValueChange = vi.fn();
  const props = {
    value: ["2026-12-10", "2026-12-15"],
    valueFormat: "YYYY-MM-DD",
    format: "YYYY-MM-DD",
    separator: " through ",
    placeholder: ["Start", "End"],
    "aria-label": "Stay dates",
    editMode,
    onValueChange,
  };
  const view = render(<DateRange {...props} renderSeparator={() => <em>Custom separator</em>} />);
  expect(screen.getByText("Custom separator").tagName).toBe("EM");
  expect(screen.queryByText("through")).toBeNull();
  expect(onValueChange).not.toHaveBeenCalled();
  view.rerender(<DateRange {...props} />);
  expect(screen.getByText("through")).toBeTruthy();
  view.rerender(<DateRange {...props} readPretty renderSeparator={() => <em>Custom separator</em>} />);
  expect(screen.getByText("2026-12-10 through 2026-12-15")).toBeTruthy();
  expect(screen.queryByText("Custom separator")).toBeNull();
});


it.each([DateInput, DateRange])("passes focus and open state to the date icon and preserves the clear protocol", Field => {
  const events: unknown[] = [];
  const {container} = render(<Field editMode="direct" defaultValue={Field === DateRange ? ["2026-12-10", "2026-12-15"] : "2026-12-10"}
    openTriggerTarget="icon" clearable emptyValue={null}
    renderSuffixIcon={({focus, popupOpen}) => <span>{String(focus)}:{String(popupOpen)}</span>}
    renderClearIcon={({buttonProps}) => <button {...buttonProps} aria-label="Erase dates">Erase</button>}
    onValueChange={value => events.push(["value", value])}
    onChange={value => events.push(["change", value])}
    onClear={() => events.push(["clear"])} />);
  const trigger = container.querySelector(".mp-picker-field__open-trigger") as HTMLButtonElement;
  expect(trigger.textContent).toBe("false:false");
  const field = screen.getAllByRole("combobox")[0];
  fireEvent.focus(field);
  expect(trigger.textContent).toBe("true:false");
  fireEvent.click(trigger);
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(trigger.textContent).toBe("true:true");
  expect(screen.getByRole("dialog")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", {name:"Erase dates"}));
  expect(events).toEqual([["value", null], ["change", null], ["clear"]]);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.queryByRole("button", {name:"Erase dates"})).toBeNull();
});


it("lets a custom DateRange popup clear button stage an empty value and cancel without saving", async () => {
  const change = vi.fn(), onClear = vi.fn();
  render(<DateRange defaultValue={["2026-12-10", "2026-12-15"]} editMode="popup"
    clearable emptyValue={null} onValueChange={change} onClear={onClear}
    renderClearIcon={({clear}) => <button type="button" onClick={clear}>Erase travel dates</button>} />);
  fireEvent.click(screen.getByRole("button", {name:"Erase travel dates"}));
  expect(onClear).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", {name:"关闭"}));
  expect(screen.getByText("2026-12-10")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("button", {name:"Erase travel dates"}));
  await act(async () => { fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", {name:"确认"})); });
  expect(change).toHaveBeenCalledExactlyOnceWith(null);
  expect(screen.queryByRole("button", {name:"Erase travel dates"})).toBeNull();
});


it.each([[false, "结束"], [true, "开始"]] as const)(
  "uses the named date range trigger with a locked end: %s",
  (lockEnd, expected) => {
    const ref = createRef<DateInstance>();
    const note = vi.fn(), change = vi.fn();
    render(<DateRange ref={ref} id="delivery" aria-label="Delivery dates"
      editMode="direct" rangeGrouping="endpoint" openTriggerTarget="icon" popupContainer={false}
      disabled={lockEnd ? [false, true] : false} value={["2026-09-12", "2026-11-20"]} onValueChange={change}
      renderSelected={() => <><strong>Delivery window</strong><button type="button" onClick={note}>Note</button></>} />);
    expect(screen.queryByRole("combobox")).toBeNull();
    fireEvent.click(screen.getByRole("button", {name:"Note"}));
    expect(note).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).toBeNull();
    const trigger = screen.getByRole("button", {name:"Delivery dates"});
    expect(trigger.id).toBe("delivery");
    act(() => ref.current!.focus(1));
    expect(document.activeElement).toBe(trigger);
    fireEvent.click(trigger);
    const panel = screen.getByRole("dialog");
    expect(panel.querySelector(".mp-date-panel__endpoint-tab[aria-pressed=true]")?.textContent).toBe(expected);
    expect(change).not.toHaveBeenCalled();
    act(() => ref.current!.blur());
    expect(screen.queryByRole("dialog")).toBeNull();
  },
);


it("opens a Maple popup from custom selected content and restores focus to the calendar button", () => {
  const note = vi.fn(), change = vi.fn();
  render(<DateRange id="delivery" aria-label="Delivery dates" value={["2026-09-12","2026-11-20"]} editMode="popup"
    popupContainer={false} onValueChange={change}
    renderSelected={() => <><strong>Delivery window</strong><button type="button" onClick={note}>Note</button></>} />);
  fireEvent.click(screen.getByRole("button", {name:"Note"}));
  expect(note).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("dialog")).toBeNull();
  const trigger = screen.getByRole("button", {name:"Delivery dates"});
  fireEvent.click(screen.getByText("Delivery window"));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", {name:"关闭"}));
  expect(document.activeElement).toBe(trigger);
  expect(change).not.toHaveBeenCalled();
});


it("uses the requested popup endpoint and keeps its opener when the controlled parent accepts later", () => {
  const ref = createRef<DateInstance>();
  const onOpenChange = vi.fn(), change = vi.fn();
  const draw = (open: boolean) => <DateRange ref={ref} open={open} onOpenChange={onOpenChange}
    value={["2026-09-12", "2026-11-20"]} editMode="popup" rangeGrouping="endpoint"
    popupContainer={false} onValueChange={change} />;
  const view = render(draw(false));
  const end = screen.getByRole("button", {name:"2026-11-20"});
  fireEvent.keyDown(end, {key:"Enter", isComposing:true});
  expect(onOpenChange).not.toHaveBeenCalled();
  act(() => ref.current!.focus(1));
  expect(onOpenChange.mock.calls).toEqual([[true]]);
  expect(screen.queryByRole("dialog")).toBeNull();

  view.rerender(draw(true));
  const panel = screen.getByRole("dialog");
  expect(panel.querySelector(".mp-date-panel__endpoint-tab[aria-pressed=true]")?.textContent).toBe("结束");
  expect(panel.contains(document.activeElement)).toBe(true);
  fireEvent.click(within(panel).getByRole("button", {name:"关闭"}));
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  view.rerender(draw(false));
  expect(document.activeElement).toBe(end);
  expect(change).not.toHaveBeenCalled();
});

it("keeps the floating date hint decorative while preserving the combobox name", () => {
  const {container} = render(<DateInput editMode="direct" hint placeholder="Pick a date" aria-label="Arrival date" />);
  const input = screen.getByRole("combobox", { name: "Arrival date" });
  const hint = container.querySelector(".mp-field-decorator__placeholder");
  expect(hint?.tagName).toBe("SPAN");
  expect(hint?.getAttribute("aria-hidden")).toBe("true");
  expect(hint?.textContent).toBe("Pick a date");
  expect(input.getAttribute("placeholder")).toBe("Pick a date");
  expect(container.querySelector("label")).toBeNull();
});

it.each([false, true])("ignores a queued date selection after cancellation (controlled open: %s)", async controlled => {
  const onSelect = vi.fn();
  const onChange = vi.fn();
  const onOpenChange = vi.fn();
  const onPickerValueChange = vi.fn();
  render(
    <DateInput aria-label="Arrival" editMode="popup" defaultOpen interactiveMode="page"
      open={controlled ? true : undefined} defaultValue="2026-04-03"
      onSelect={onSelect} onChange={onChange} onOpenChange={onOpenChange}
      onPickerValueChange={onPickerValueChange} />,
  );
  const dialog = within(screen.getByRole("dialog"));
  const cancel = dialog.getByRole("button", { name: "关闭" });
  const staleDay = dialog.getByRole("button", { name: "2026-04-04" });
  const nextMonth = dialog.getByRole("button", { name: "下一月" });
  await act(async () => {
    fireEvent.click(cancel);
    fireEvent.click(staleDay);
    fireEvent.click(nextMonth);
  });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(onSelect).not.toHaveBeenCalled();
  expect(onPickerValueChange).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();

  if (!controlled) fireEvent.click(screen.getByRole("button", { name: "Arrival" }));
  const editor = within(screen.getByRole("dialog"));
  fireEvent.click(editor.getByRole("button", { name: "2026-04-05" }));
  expect(onSelect).toHaveBeenCalledExactlyOnceWith("2026-04-05", expect.any(Date), expect.any(String));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(editor.getByRole("button", { name: "确认" }));
  expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-04-05", expect.any(Date), expect.any(String));
});

it("does not evaluate or report a queued shortcut after cancelling date editing", async () => {
  const value = vi.fn(() => "2026-04-06");
  const onSelectShortcut = vi.fn();
  render(<DateInput editMode="popup" defaultOpen defaultValue="2026-04-03"
    shortcuts={[{ label: "Next delivery", value }]} onSelectShortcut={onSelectShortcut} />);
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.click(dialog.getByRole("button", { name: "快捷" }));
  const shortcut = screen.getByRole("button", { name: "Next delivery" });
  value.mockClear();
  await act(async () => {
    fireEvent.click(dialog.getByRole("button", { name: "关闭" }));
    fireEvent.click(shortcut);
  });
  expect(value).not.toHaveBeenCalled();
  expect(onSelectShortcut).not.toHaveBeenCalled();
});

it("abandons a typed range when onSelect synchronously replaces its controlled value", () => {
  const select = vi.fn(), change = vi.fn(), update = vi.fn();
  function Owner() {
    const [value, setValue] = useState(["2026-12-02", "2026-12-09"]);
    return <DateRange value={value} editMode="direct" inputEditable
      onSelect={next => {
        select(next);
        flushSync(() => setValue(["2026-12-03", "2026-12-12"]));
      }} onValueChange={update} onChange={change} />;
  }
  render(<Owner />);
  const [start, end] = screen.getAllByRole<HTMLInputElement>("combobox");
  fireEvent.change(end!, { target: { value: "2026-12-10" } });
  fireEvent.keyDown(end!, { key: "Enter" });
  expect(select).toHaveBeenCalledExactlyOnceWith(["2026-12-02", "2026-12-10"]);
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect([start!.value, end!.value]).toEqual(["2026-12-03", "2026-12-12"]);
});

it("does not let an onSelect handler mutate a typed range before it commits", () => {
  const update = vi.fn(), change = vi.fn();
  render(<DateRange defaultValue={["2026-12-02", "2026-12-09"]} editMode="direct" inputEditable
    onSelect={next => { if (Array.isArray(next)) next[1] = "2026-12-01"; }}
    onValueChange={update} onChange={change} />);
  const end = screen.getAllByRole<HTMLInputElement>("combobox")[1]!;
  fireEvent.change(end, { target: { value: "2026-12-10" } });
  fireEvent.keyDown(end, { key: "Enter" });
  expect(update).toHaveBeenCalledExactlyOnceWith(["2026-12-02", "2026-12-10"]);
  expect(change.mock.calls[0]?.[0]).toEqual(["2026-12-02", "2026-12-10"]);
  expect(end.value).toBe("2026-12-10");
});

it("ends a typed range edit when onSelect unmounts the field", () => {
  const onChange = vi.fn(), onValueChange = vi.fn();
  function Owner() {
    const [visible, setVisible] = useState(true);
    return visible ? <DateRange editMode="direct" inputEditable
      defaultValue={["2026-12-02", "2026-12-09"]}
      onSelect={() => flushSync(() => setVisible(false))}
      onValueChange={onValueChange} onChange={onChange} /> : <p>Field removed</p>;
  }
  render(<Owner />);
  const end = screen.getAllByRole<HTMLInputElement>("combobox")[1]!;
  fireEvent.change(end, { target: { value: "2026-12-10" } });
  fireEvent.keyDown(end, { key: "Enter" });
  expect(screen.getByText("Field removed")).toBeTruthy();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
});

it.each(["replace", "lock", "unmount"] as const)("cancels direct range clearing when its empty factory asks to %s", kind => {
  const onChange = vi.fn(), onValueChange = vi.fn(), onClear = vi.fn();
  const evaluate = vi.fn(() => null);
  function Owner() {
    const [value, setValue] = useState(["2026-12-02", "2026-12-09"]);
    const [locked, setLocked] = useState(false);
    const [visible, setVisible] = useState(true);
    return visible ? <DateRange value={value} editMode="direct" clearable disabled={[false, locked]}
      emptyValue={() => {
        flushSync(() => {
          if (kind === "replace") setValue(["2026-12-03", "2026-12-12"]);
          if (kind === "lock") setLocked(true);
          if (kind === "unmount") setVisible(false);
        });
        return evaluate();
      }} onValueChange={onValueChange} onChange={onChange} onClear={onClear} /> : <p>Field removed</p>;
  }
  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name: /清空|清除|Clear/i }));
  expect(evaluate).toHaveBeenCalledTimes(1);
  expect(onValueChange).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
  const expectedValues = { replace: ["2026-12-03", "2026-12-12"], lock: ["2026-12-02", "2026-12-09"], unmount: [] };
  const fields = screen.queryAllByRole<HTMLInputElement>("combobox");
  expect(fields.map(input => input.value)).toEqual(expectedValues[kind]);
  expect(fields.some(input => input.disabled)).toBe(kind === "lock");
  expect(Boolean(screen.queryByText("Field removed"))).toBe(kind === "unmount");
});

it.each(["single", "range"] as const)("switches %s field and standalone panel across all four interactiveMode values without mutating the model", kind => {
  const fieldChange = vi.fn(), panelChange = vi.fn();
  const renderPair = (mode?: DateInteractiveMode) => kind === "single" ? (
    <div>
      <DateInput editMode="direct" open popupContainer={false} value="2026-04-08" interactiveMode={mode} onValueChange={fieldChange} />
      <DatePicker value="2026-04-08" interactiveMode={mode} onValueChange={panelChange} />
    </div>
  ) : (
    <div>
      <DateRange editMode="direct" open popupContainer={false} rangeGrouping="endpoint" value={["2026-04-08", "2026-04-12"]} interactiveMode={mode} onValueChange={fieldChange} />
      <DateRangePicker rangeGrouping="endpoint" value={["2026-04-08", "2026-04-12"]} interactiveMode={mode} onValueChange={panelChange} />
    </div>
  );
  const view = render(renderPair());
  expect(view.container.querySelectorAll('[data-mode="scroll"]')).toHaveLength(2);
  expect(view.container.querySelectorAll('[role="listbox"]')).toHaveLength(0);

  view.rerender(renderPair("page"));
  expect(view.container.querySelectorAll('section[data-mode="page"]')).toHaveLength(2);
  expect(view.container.querySelectorAll('[role="listbox"]')).toHaveLength(0);

  view.rerender(renderPair("line"));
  expect(view.container.querySelectorAll('[data-mode="line"]')).toHaveLength(2);
  expect(view.container.querySelectorAll('[role="listbox"]')).toHaveLength(0);

  view.rerender(renderPair("picker"));
  expect(view.container.querySelectorAll('[role="listbox"]').length).toBeGreaterThanOrEqual(6);

  expect(fieldChange).not.toHaveBeenCalled();
  expect(panelChange).not.toHaveBeenCalled();
});

it("keeps popup DateRange trigger borderless under variant='filled' and renders localized placeholder class on empty popup DateInput", () => {
  const rangeView = render(
    <DateRange editMode="popup" variant="filled" defaultValue={["2026-12-02", "2026-12-09"]} />,
  );
  expect(rangeView.container.querySelector(".mp-picker-field--text-reference")).not.toBeNull();
  expect(rangeView.container.querySelector(".mp-field-decorator--variant-filled")).toBeNull();

  const singleView = render(
    <DateInput editMode="popup" emptyText="Read-pretty fallback" />,
  );
  const placeholder = singleView.container.querySelector(".mp-field-presentation__reference-placeholder");
  expect(placeholder?.textContent).toBe("选择日期");
});
