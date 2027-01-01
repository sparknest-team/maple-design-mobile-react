import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Checkbox, CheckboxGroup, checkboxProps } from "../index";
import { Radio, RadioGroup, radioProps } from "../../radio";
import { Switch } from "../../switch";
import { switchProps } from "../../switch/props";
import { semanticStatuses } from "../../utils/constants";

afterEach(cleanup);

it("validates capsule/enclosed variants and semantic statuses across Radio, Checkbox and Switch", () => {
  expect(radioProps.variant.validator("default")).toBe(true);
  expect(radioProps.variant.validator("capsule")).toBe(true);
  expect(radioProps.variant.validator("enclosed")).toBe(true);
  expect(radioProps.variant.validator("outline")).toBe(true);
  expect(radioProps.variant.validator("radio")).toBe(false);
  expect(radioProps.variant.validator("button")).toBe(false);

  expect(checkboxProps.variant.validator("default")).toBe(true);
  expect(checkboxProps.variant.validator("capsule")).toBe(true);
  expect(checkboxProps.variant.validator("enclosed")).toBe(true);
  expect(checkboxProps.variant.validator("outline")).toBe(true);
  expect(checkboxProps.variant.validator("checkbox")).toBe(false);
  expect(checkboxProps.variant.validator("button")).toBe(false);

  for (const status of semanticStatuses) {
    expect(radioProps.status.validator(status)).toBe(true);
    expect(checkboxProps.status.validator(status)).toBe(true);
    expect(switchProps.status.validator(status)).toBe(true);
  }
});

it("propagates variant, size and status in RadioGroup and CheckboxGroup with item override", () => {
  const onCheckboxChange = vi.fn();
  const view = render(
    <div>
      <RadioGroup aria-label="周期单选" defaultValue="day" variant="capsule" size="lg" status="success">
        <Radio value="day">日</Radio>
        <Radio value="week" status="danger">周</Radio>
      </RadioGroup>
      <CheckboxGroup
        aria-label="周期多选"
        defaultValue={["day"]}
        variant="enclosed"
        size="sm"
        status="warning"
        onChange={onCheckboxChange}
      >
        <Checkbox value="day">日</Checkbox>
        <Checkbox value="week" status="info">周</Checkbox>
      </CheckboxGroup>
      <Switch aria-label="语义开关" defaultValue variant="tonal" status="tertiary" />
    </div>,
  );

  const radioGroup = view.getByRole("radiogroup", { name: "周期单选" });
  expect(radioGroup.className).toContain("mp-radio-group--segment");
  expect(radioGroup.className).toContain("mp-radio-group--variant-capsule");
  expect(radioGroup.className).toContain("mp-radio-group--size-lg");
  const radios = radioGroup.querySelectorAll("label");
  expect(radios[0].className).toContain("mp-radio--status-success");
  expect(radios[1].className).toContain("mp-radio--status-danger");

  const checkboxGroup = view.getByRole("group", { name: "周期多选" });
  expect(checkboxGroup.className).toContain("mp-checkbox-group--segment");
  expect(checkboxGroup.className).toContain("mp-checkbox-group--variant-enclosed");
  expect(checkboxGroup.className).toContain("mp-checkbox-group--size-sm");
  const checkboxes = checkboxGroup.querySelectorAll("label");
  expect(checkboxes[0].className).toContain("mp-checkbox--status-warning");
  expect(checkboxes[0].querySelector(".mp-checkbox__button-label")?.textContent).toBe("日");
  expect(checkboxes[1].className).toContain("mp-checkbox--status-info");

  fireEvent.click(checkboxes[1].querySelector("input")!);
  expect(onCheckboxChange.mock.calls.map(([v]) => v)).toContainEqual(["day", "week"]);

  const sw = view.getByRole("switch", { name: "语义开关" });
  expect(sw.className).toContain("mp-switch--status-tertiary");
});

it("applies block modifier on RadioGroup and CheckboxGroup when block is true", () => {
  const view = render(
    <div>
      <RadioGroup aria-label="块级单选" variant="enclosed" block options={["day", "week", "month"]} />
      <CheckboxGroup aria-label="块级多选" variant="capsule" block options={["day", "week", "month"]} />
    </div>,
  );
  expect(view.getByRole("radiogroup", { name: "块级单选" }).className).toContain("mp-radio-group--block");
  expect(view.getByRole("group", { name: "块级多选" }).className).toContain("mp-checkbox-group--block");
});

it("renders dual-layer border overlays without segment track classes when variant is outline", () => {
  const view = render(
    <div>
      <RadioGroup aria-label="线框单选" variant="outline" defaultValue="day" options={["day", "week"]} />
      <CheckboxGroup aria-label="线框多选" variant="outline" defaultValue={["day"]} options={["day", "week"]} />
    </div>,
  );
  const radioGroup = view.getByRole("radiogroup", { name: "线框单选" });
  expect(radioGroup.className).toContain("mp-radio-group--variant-outline");
  expect(radioGroup.className).not.toContain("mp-radio-group--segment");
  const radioItem = radioGroup.querySelector("label")!;
  expect(radioItem.className).toContain("mp-radio--variant-outline");
  expect(radioItem.className).not.toContain("mp-radio--segment");
  expect(radioItem.querySelector(".mp-radio__border")).toBeTruthy();
  expect(radioItem.querySelector(".mp-radio__border-state")).toBeTruthy();

  const checkboxGroup = view.getByRole("group", { name: "线框多选" });
  expect(checkboxGroup.className).toContain("mp-checkbox-group--variant-outline");
  expect(checkboxGroup.className).not.toContain("mp-checkbox-group--segment");
  const checkboxItem = checkboxGroup.querySelector("label")!;
  expect(checkboxItem.className).toContain("mp-checkbox--variant-outline");
  expect(checkboxItem.className).not.toContain("mp-checkbox--segment");
  expect(checkboxItem.querySelector(".mp-checkbox__border")).toBeTruthy();
  expect(checkboxItem.querySelector(".mp-checkbox__border-state")).toBeTruthy();
});
