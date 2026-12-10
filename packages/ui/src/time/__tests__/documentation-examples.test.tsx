import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { LocaleProvider } from "../../locale-provider";
import { enUS, zhCN } from "../../locale";
import EnglishWheels from "../example/demos/VisibleTimeWheels.en-US";
import ChineseWheels from "../example/demos/VisibleTimeWheels.zh-CN";
import EnglishFormats from "../example/demos/TimeModelFormats.en-US";
import ChineseFormats from "../example/demos/TimeModelFormats.zh-CN";
import EnglishFields from "../example/demos/IndependentTimeFields.en-US";
import ChineseFields from "../example/demos/IndependentTimeFields.zh-CN";

afterEach(cleanup);

function renderLocale(locale: "en-US" | "zh-CN", content: ReactNode) {
  return render(<LocaleProvider locale={locale} messages={{"en-US": enUS, "zh-CN": zhCN}}>
    {content}
  </LocaleProvider>);
}

const saved = (name: string) => screen.getByRole("status", {name}).textContent;
const open = (name: string) => fireEvent.keyDown(screen.getByRole("combobox", {name}), {key:"ArrowDown"});

it.each([
  ["en-US", EnglishWheels, enUS, "Visible wheel fields", "Pickup time", "Saved time"],
  ["zh-CN", ChineseWheels, zhCN, "显示的滚轮列", "取件时间", "已保存时间"],
] as const)("keeps hidden wheel units in the %s example", (locale, Demo, messages, order, field, output) => {
  renderLocale(locale, <Demo />);
  const settings = screen.getByRole("combobox", {name:order});
  const columns = () => within(screen.getByRole("dialog")).getAllByRole("listbox")
    .map(column => column.getAttribute("aria-label"));

  fireEvent.change(settings, {target:{value:"minutes-first"}});
  open(field);
  expect(columns()).toEqual([messages.datePickerColumnMinute, messages.datePickerColumnHour]);

  const panel = within(screen.getByRole("dialog"));
  fireEvent.keyDown(panel.getByRole("listbox", {name:messages.datePickerColumnMinute}), {key:"ArrowDown"});
  expect(saved(output)).toBe("09:30:17");
  fireEvent.click(panel.getByRole("button", {name:messages.pickerConfirmButtonText}));
  expect(saved(output)).toBe("09:31:17");

  fireEvent.change(settings, {target:{value:"seconds"}});
  open(field);
  expect(columns()).toEqual([messages.datePickerColumnSecond]);
  const secondsPanel = within(screen.getByRole("dialog"));
  fireEvent.keyDown(secondsPanel.getByRole("listbox", {name:messages.datePickerColumnSecond}), {key:"ArrowDown"});
  expect(saved(output)).toBe("09:31:17");
  fireEvent.click(secondsPanel.getByRole("button", {name:messages.pickerConfirmButtonText}));
  expect(saved(output)).toBe("09:31:18");
});

it.each([
  ["en-US", EnglishFormats, "Local Date", "Date model", "Millisecond timestamp", "Timestamp model", "Time with literal text", "Literal format model", "Time 10:20"],
  ["zh-CN", ChineseFormats, "本地 Date 对象", "Date 模型", "毫秒时间戳", "时间戳模型", "带固定文字的时间", "固定文字格式的模型", "时间 10:20"],
] as const)("accepts all three model formats in the %s example", (locale, Demo, date, dateOutput, timestamp, timestampOutput, literal, literalOutput, literalValue) => {
  renderLocale(locale, <Demo />);
  expect(saved(timestampOutput)).toBe(String(new Date(2026, 8, 23, 13, 5, 9).getTime()));
  const cases = [
    [date, dateOutput, "02:14 PM"],
    [timestamp, timestampOutput, "14:10:22"],
    [literal, literalOutput, literalValue],
  ];
  for (const [field, output, value] of cases) {
    const input = screen.getByRole("combobox", {name:field});
    fireEvent.change(input, {target:{value}});
    fireEvent.keyDown(input, {key:"Enter"});
    expect(saved(output)).toBe(value);
  }
});

it.each([
  ["en-US", EnglishFields, enUS, "Order note", "Shift start", "Shift end", "Saved start", "Saved end", "Saved delivery window"],
  ["zh-CN", ChineseFields, zhCN, "订单备注", "班次开始时间", "班次结束时间", "已保存开始时间", "已保存结束时间", "已保存配送时间段"],
] as const)("isolates saved values and drafts in the %s example", (locale, Demo, messages, note, start, end, savedStart, savedEnd, savedRange) => {
  renderLocale(locale, <Demo />);
  fireEvent.keyDown(screen.getByRole("textbox", {name:note}), {key:"Enter"});
  expect(screen.queryByRole("dialog")).toBeNull();

  open(start);
  fireEvent.keyDown(within(screen.getByRole("dialog")).getByRole("listbox", {name:messages.datePickerColumnMinute}), {key:"ArrowDown"});
  fireEvent.keyDown(screen.getByRole("combobox", {name:start}), {key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(saved(savedStart)).toBe("09:00:00");

  open(end);
  const panel = within(screen.getByRole("dialog"));
  fireEvent.keyDown(panel.getByRole("listbox", {name:messages.datePickerColumnMinute}), {key:"ArrowDown"});
  fireEvent.click(panel.getByRole("button", {name:messages.pickerConfirmButtonText}));
  expect(saved(savedEnd)).toBe("18:01:00");
  expect(saved(savedStart)).toBe("09:00:00");
  expect(saved(savedRange)).toBe("09:00:00 – 18:00:00");
});
