import { afterEach, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import Locale, { add, enUS, merge, use as selectLocale } from "../index";
import { Alert, LocaleProvider, Input, Tag } from "../../index";
afterEach(() => { cleanup(); selectLocale("zh-CN"); });

it("updates mounted components on global use and merge", () => {
  render(<Alert closable>Notice</Alert>);
  const close = screen.getByRole("button", {name:"关闭"});
  act(() => { add("en-US", enUS); selectLocale("en-US"); });
  expect(screen.getByRole("button", {name:"Close"})).toBe(close);
  act(() => merge("en-US", { "common.close": "Dismiss" }));
  expect(screen.getByRole("button", {name:"Dismiss"})).toBe(close);
  expect(Locale.currentMessage["common.close"]).toBe("Dismiss");
  act(() => { add("partial", {}); selectLocale("partial"); });
  expect(screen.getByRole("button", {name:"Close"})).toBe(close);
  act(() => merge("partial", { "common.close": "" }));
  expect(close.getAttribute("aria-label")).toBe("");
});
it("resolves nested partial dictionaries one key at a time", () => {
  render(<LocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <LocaleProvider locale="custom" messages={{ custom: { "common.close": "Dismiss" } }}>
      <Tag closable>Draft</Tag><Input defaultValue="A" clearable />
    </LocaleProvider>
    <Alert closable>Notice</Alert>
  </LocaleProvider>);
  for (const name of ["Clear", "Close", "Dismiss"]) expect(screen.getByRole("button", {name})).toBeTruthy();
});
