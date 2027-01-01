import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import enUSDefault, { enUS } from "@maple-design/ui-react/locale/en-US";
import enUSLower from "@maple-design/ui-react/locale/en-us";
import faIRDefault, { faIR } from "@maple-design/ui-react/locale/fa-IR";
import faIRLower from "@maple-design/ui-react/locale/fa-ir";
import zhCNDefault, { zhCN } from "@maple-design/ui-react/locale/zh-CN";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { Empty } from "@maple-design/ui-react/empty";
import { DatePicker } from "@maple-design/ui-react/date";

afterEach(cleanup);

it("exposes matching default and named exports on BCP-47 and lowercase locale subpaths", () => {
  expect(enUSDefault).toBe(enUS);
  expect(enUSLower).toBe(enUS);
  expect(faIRDefault).toBe(faIR);
  expect(faIRLower).toBe(faIR);
  expect(zhCNDefault).toBe(zhCN);
});

it("renders Empty and DatePicker with on-demand en-US and fa-IR subpath packs via LocaleProvider", () => {
  const view = render(
    <LocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <Empty />
      <DatePicker defaultPickerValue="2026-11-15" interactiveMode="picker" showTime />
      <DatePicker defaultPickerValue="2026-11" type="month" interactiveMode="page" />
    </LocaleProvider>,
  );
  expect(screen.getByText("No Data")).toBeTruthy();
  expect(screen.getByRole("button", { name: "SELECT DATE" })).toBeTruthy();
  expect(screen.getAllByRole("listbox", { name: "Y" }).length).toBeGreaterThan(0);
  expect(screen.getByText("NOV")).toBeTruthy();

  view.rerender(
    <LocaleProvider locale="fa-IR" dir="rtl" messages={{ "fa-IR": faIR }}>
      <Empty />
      <DatePicker defaultPickerValue="2026-11-15" interactiveMode="picker" showTime />
      <DatePicker defaultPickerValue="2026-11" type="month" interactiveMode="page" />
    </LocaleProvider>,
  );
  expect(screen.getByText("داده‌ای وجود ندارد")).toBeTruthy();
  expect(screen.getByRole("button", { name: "انتخاب تاریخ" })).toBeTruthy();
  expect(screen.getAllByRole("listbox", { name: "سال" }).length).toBeGreaterThan(0);
});
