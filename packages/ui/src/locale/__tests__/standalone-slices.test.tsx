import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { add, isDefaultLocaleReady, use as selectLocale } from "../runtime";
import { enUS } from "../en-US";
import { LocaleProvider } from "../../locale-provider";
import { Empty } from "../../empty";
import { Alert } from "../../alert";
import { DatePicker } from "../../date";
import { Upload } from "../../upload";
import { Search } from "../../search";

afterEach(() => {
  cleanup();
  selectLocale("zh-CN");
});

it("renders standalone zh-CN component default slices before locale/index loads", () => {
  expect(isDefaultLocaleReady()).toBe(false);

  render(
    <div>
      <Empty />
      <Alert closable>Notice</Alert>
      <DatePicker defaultPickerValue="2026-11-15" interactiveMode="picker" showTime />
      <DatePicker defaultPickerValue="2026-11" type="month" interactiveMode="page" />
      <Upload draggable />
      <Search showAction />
    </div>,
  );

  expect(isDefaultLocaleReady()).toBe(false);
  expect(screen.getByText("暂无数据")).toBeTruthy();
  expect(screen.getByRole("button", { name: "关闭" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "选择日期" })).toBeTruthy();
  expect(screen.getAllByRole("listbox", { name: "年" }).length).toBeGreaterThan(0);
  expect(screen.getByText("十一月")).toBeTruthy();
  expect(screen.getByText("将文件拖拽到此处")).toBeTruthy();
  expect(screen.getByRole("button", { name: "取消" })).toBeTruthy();
});

it("preserves empty string overrides and falls through undefined overrides in LocaleProvider", () => {
  const view = render(
    <LocaleProvider locale="custom" messages={{ custom: { "common.close": "" } }}>
      <Alert closable>Empty label</Alert>
    </LocaleProvider>,
  );
  const btn = view.container.querySelector(".mp-alert__close-btn")!;
  expect(btn.getAttribute("aria-label")).toBe("");

  view.rerender(
    <LocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <LocaleProvider locale="custom" messages={{ custom: { "common.close": undefined } }}>
        <Alert closable>Inherited label</Alert>
      </LocaleProvider>
    </LocaleProvider>,
  );
  const nextBtn = view.container.querySelector(".mp-alert__close-btn")!;
  expect(nextBtn.getAttribute("aria-label")).toBe("Close");
});

it("resets standalone global state cleanly when use('zh-CN') is called without locale/index", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  try {
    render(<Empty />);
    expect(screen.getByText("暂无数据")).toBeTruthy();

    act(() => {
      add("en-US", enUS);
      selectLocale("en-US");
    });
    expect(isDefaultLocaleReady()).toBe(true);
    expect(screen.getByText("No Data")).toBeTruthy();

    act(() => {
      selectLocale("zh-CN");
    });
    expect(warn).not.toHaveBeenCalled();
    expect(isDefaultLocaleReady()).toBe(false);
    expect(screen.getByText("暂无数据")).toBeTruthy();
  } finally {
    warn.mockRestore();
  }
});
