import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader } from "../../cascader";
import { Select } from "../index";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it.each([
  { name: "Select", component: <Select editMode="direct" maxTagCount={1.5} searchDelay={Infinity} limit={-1} />,
    invalid: ["maxTagCount", "searchDelay", "limit"] },
  { name: "Cascader", component: <Cascader editMode="direct" maxTagCount={1.5} searchDelay={Infinity} />,
    invalid: ["maxTagCount", "searchDelay"] },
])("reports invalid $name options", ({ name, component, invalid }) => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  render(component);
  expect(warn.mock.calls.map(([message]) => message)).toEqual(invalid.map(key =>
    expect.stringContaining(`[${name}] Invalid ${key}`)));
});

it.each([
  { contract: "invalid scalar", emptyValue: "invalid", expected: [], warning: "multiple emptyValue must" },
  { contract: "invalid factory result", emptyValue: () => "invalid", expected: [], warning: "multiple emptyValue factory must" },
  { contract: "recognized scalar", emptyValue: 0, expected: 0, warning: undefined },
  { contract: "null factory result", emptyValue: () => null, expected: null, warning: undefined },
  { contract: "undefined factory result", emptyValue: () => undefined, expected: undefined, warning: undefined },
])("preserves the multiple clear result for $contract", ({ emptyValue, expected, warning }) => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const publish = vi.fn();
  render(<Select editMode="direct" multiple clearable emptyValues={[0]} emptyValue={emptyValue}
    defaultValue={["a"]} options={["a"]} onChange={publish} />);
  fireEvent.click(screen.getByRole("button", { name: /^(清空|Clear)$/i }));
  expect(publish.mock.calls.map(([v]) => v)).toEqual([expected]);
  expect(warn.mock.calls).toHaveLength(warning ? 1 : 0);
  expect(warn.mock.calls.flat().join(" ")).toContain(warning ?? "");
});
