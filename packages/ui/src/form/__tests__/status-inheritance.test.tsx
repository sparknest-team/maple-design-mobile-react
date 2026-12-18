import { act, cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, it } from "vitest";
import { AutoComplete } from "../../auto-complete";
import { Cascader } from "../../cascader";
import { Checkbox, CheckboxGroup } from "../../checkbox";
import { Date as DateField } from "../../date";
import { DateRange } from "../../date-range";
import { FieldDecorator } from "../../field-decorator";
import { Input, InputGroup } from "../../input";
import { InputNumber } from "../../input-number";
import { InputTag } from "../../input-tag";
import { Mention } from "../../mention";
import { PeopleSelect } from "../../people-select";
import { Radio, RadioGroup } from "../../radio";
import { Rate } from "../../rate";
import { Search } from "../../search";
import { Select } from "../../select";
import { Signature } from "../../signature";
import { Slider } from "../../slider";
import { Switch } from "../../switch";
import { Textarea } from "../../textarea";
import { Time } from "../../time";
import { TimeRange } from "../../time-range";
import { Upload } from "../../upload";
import { semanticStatuses } from "../../utils/constants";
import { VerificationCode } from "../../verification-code";
import { Form, FormItem, formItemProps, formProps, type FormInstance } from "../index";

afterEach(cleanup);

it("omits theme status props on Form and FormItem while FormItem validateStatus propagates across all mobile form controls", () => {
  expect("status" in formProps).toBe(false);
  expect("status" in formItemProps).toBe(false);

  const { container } = render(
    <Form editMode="direct">
      <FormItem label="Input" validateStatus="warning"><Input /></FormItem>
      <FormItem label="Textarea" validateStatus="warning"><Textarea /></FormItem>
      <FormItem label="InputNumber" validateStatus="warning"><InputNumber /></FormItem>
      <FormItem label="InputTag" validateStatus="warning"><InputTag /></FormItem>
      <FormItem label="Mention" validateStatus="warning"><Mention /></FormItem>
      <FormItem label="Search" validateStatus="warning"><Search /></FormItem>
      <FormItem label="AutoComplete" validateStatus="warning"><AutoComplete /></FormItem>
      <FormItem label="Select" validateStatus="warning"><Select /></FormItem>
      <FormItem label="Cascader" validateStatus="warning"><Cascader /></FormItem>
      <FormItem label="PeopleSelect" validateStatus="warning"><PeopleSelect /></FormItem>
      <FormItem label="Date" validateStatus="warning"><DateField /></FormItem>
      <FormItem label="DateRange" validateStatus="warning"><DateRange /></FormItem>
      <FormItem label="Time" validateStatus="warning"><Time /></FormItem>
      <FormItem label="TimeRange" validateStatus="warning"><TimeRange /></FormItem>
      <FormItem label="RadioGroup" validateStatus="warning"><RadioGroup options={[{ label: "A", value: "a" }]} /></FormItem>
      <FormItem label="CheckboxGroup" validateStatus="warning"><CheckboxGroup options={[{ label: "A", value: "a" }]} /></FormItem>
      <FormItem label="Switch" validateStatus="warning"><Switch /></FormItem>
      <FormItem label="VerificationCode" validateStatus="warning"><VerificationCode length={4} /></FormItem>
      <FormItem label="Slider" validateStatus="warning"><Slider /></FormItem>
      <FormItem label="Rate" validateStatus="warning"><Rate /></FormItem>
      <FormItem label="Upload" validateStatus="warning"><Upload /></FormItem>
      <FormItem label="Signature" validateStatus="warning"><Signature /></FormItem>
    </Form>,
  );

  expect(container.querySelectorAll(".mp-field-decorator--status-warning").length).toBeGreaterThanOrEqual(14);
  expect(container.querySelector(".mp-radio--status-warning")).toBeTruthy();
  expect(container.querySelector(".mp-checkbox--status-warning")).toBeTruthy();
  expect(container.querySelector(".mp-switch--status-warning")).toBeTruthy();
  expect(container.querySelector(".mp-verification-code--status-warning")).toBeTruthy();
  expect(container.querySelector(".mp-slider--status-warning")).toBeTruthy();
  expect(container.querySelector(".mp-rate--status-warning")).toBeTruthy();
  expect(container.querySelector(".mp-upload--status-warning")).toBeTruthy();
  expect(container.querySelector(".mp-signature--status-warning")).toBeTruthy();
});

it("follows status precedence Control > Group > FormItem(validateStatus) and updates dynamically on validation", async () => {
  const formRef = createRef<FormInstance>();
  const renderForm = (username: string) => (
    <Form ref={formRef} model={{ username }} editMode="direct">
      <FormItem field="username" label="Username" required feedback>
        <Input aria-label="dynamic-username" />
      </FormItem>
      <FormItem label="ValidateWarning" validateStatus="warning">
        <Input aria-label="validate-warning" />
        <Input aria-label="control-override" status="info" />
        <Input aria-label="control-reset" status="default" />
      </FormItem>
      <FormItem label="FromGroup" validateStatus="warning">
        <InputGroup status="tertiary">
          <Input aria-label="group-inherited" />
          <Input aria-label="group-override" status="danger" />
        </InputGroup>
      </FormItem>
      <FormItem label="ValidateSuccess" validateStatus="success">
        <Input aria-label="validate-success" />
      </FormItem>
      <FormItem field="explicitSuccess" label="SetFieldsSuccess">
        <Input aria-label="setfields-success" />
      </FormItem>
      <FormItem label="ValidateDanger" validateStatus="danger">
        <Input aria-label="validate-danger" />
        <Input aria-label="danger-reset" status="default" />
        <Radio value="a">A</Radio>
        <Checkbox value="a">A</Checkbox>
      </FormItem>
    </Form>
  );

  const view = render(renderForm(""));
  const dynamicInput = screen.getByLabelText("dynamic-username");
  expect(dynamicInput.closest(".mp-field-decorator--status-danger")).toBeNull();

  await act(async () => {
    await formRef.current?.validate();
  });
  expect(dynamicInput.closest(".mp-field-decorator--status-danger")).toBeTruthy();

  view.rerender(renderForm("Lin"));
  await act(async () => {
    await formRef.current?.validate();
  });
  expect(dynamicInput.closest(".mp-field-decorator--status-danger")).toBeNull();
  expect(dynamicInput.closest(".mp-field-decorator--status-success")).toBeNull();
  expect(dynamicInput.closest(".mp-field-decorator")?.querySelector(".mp-input-feedback--success")).toBeTruthy();

  act(() => {
    formRef.current?.clearValidate("username");
  });
  expect(dynamicInput.closest(".mp-field-decorator--status-success")).toBeNull();
  expect(dynamicInput.closest(".mp-field-decorator")?.querySelector(".mp-input-feedback")).toBeNull();

  act(() => {
    formRef.current?.setFields({ explicitSuccess: { status: "success" } });
  });
  expect(screen.getByLabelText("setfields-success").closest(".mp-field-decorator--status-success")).toBeTruthy();

  const warnInput = screen.getByLabelText("validate-warning");
  expect(warnInput.closest(".mp-field-decorator--status-warning")).toBeTruthy();
  expect(warnInput.getAttribute("aria-invalid")).toBeNull();
  expect(screen.getByLabelText("control-override").closest(".mp-field-decorator--status-info")).toBeTruthy();
  expect(screen.getByLabelText("control-reset").closest(".mp-field-decorator--status-default")).toBeTruthy();
  expect(screen.getByLabelText("group-inherited").closest(".mp-field-decorator--status-tertiary")).toBeTruthy();
  expect(screen.getByLabelText("group-override").closest(".mp-field-decorator--status-danger")).toBeTruthy();
  expect(screen.getByLabelText("validate-success").closest(".mp-field-decorator--status-success")).toBeTruthy();

  const dangerInput = screen.getByLabelText("validate-danger");
  expect(dangerInput.closest(".mp-field-decorator--status-danger")).toBeTruthy();
  expect(dangerInput.getAttribute("aria-invalid")).toBe("true");
  const dangerResetInput = screen.getByLabelText("danger-reset");
  expect(dangerResetInput.closest(".mp-field-decorator--status-default")).toBeTruthy();
  expect(dangerResetInput.closest(".mp-field-decorator--status-danger")).toBeNull();
  expect(dangerResetInput.getAttribute("aria-invalid")).toBeNull();
  expect(view.container.querySelector(".mp-radio--status-danger")).toBeTruthy();
  expect(view.container.querySelector(".mp-checkbox--status-danger")).toBeTruthy();
});

it("omits status modifier on FieldDecorator when unset and applies all SemanticStatus modifiers", () => {
  const plain = render(<FieldDecorator><input aria-label="plain" /></FieldDecorator>);
  expect(plain.container.firstElementChild?.className).not.toContain("--status-");
  plain.unmount();

  for (const status of semanticStatuses) {
    const view = render(<FieldDecorator status={status}><input aria-label={status} /></FieldDecorator>);
    expect(view.container.firstElementChild?.classList.contains(`mp-field-decorator--status-${status}`)).toBe(true);
    view.unmount();
  }
});

it("applies direct status prop on standalone wrapper controls outside Form", () => {
  const { container } = render(
    <div>
      <Search status="warning" />
      <AutoComplete status="warning" editMode="direct" />
      <PeopleSelect status="warning" editMode="direct" />
      <DateRange status="warning" editMode="direct" />
      <TimeRange status="warning" editMode="direct" />
    </div>,
  );
  expect(container.querySelectorAll(".mp-field-decorator--status-warning").length).toBeGreaterThanOrEqual(5);
});

it("propagates InputGroup variant, status, size, disabled, and readOnly to Cascader and temporal fields", () => {
  const { container } = render(
    <InputGroup variant="filled" status="warning" size="sm" disabled>
      <Cascader editMode="direct" aria-label="group-cascader" options={[{ label: "East", value: "east" }]} />
      <DateField editMode="direct" aria-label="group-date" />
      <DateRange editMode="direct" aria-label="group-date-range" />
      <Time editMode="direct" aria-label="group-time" />
      <TimeRange editMode="direct" aria-label="group-time-range" />
    </InputGroup>,
  );

  expect(container.querySelectorAll(".mp-field-decorator--variant-filled").length).toBe(5);
  expect(container.querySelectorAll(".mp-field-decorator--status-warning").length).toBe(5);
  expect(container.querySelectorAll(".mp-field-decorator--size-sm").length).toBe(5);
  expect(container.querySelectorAll(".mp-field-decorator--disabled").length).toBe(5);
});

it("isolates outer FormItem status, error, and feedback from popup draft editors", () => {
  const host = document.createElement("div");
  document.body.appendChild(host);
  try {
    render(
      <Form editMode="popup">
        <FormItem label="Input" validateStatus="danger" feedback><Input defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Textarea" validateStatus="warning" feedback><Textarea defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="InputNumber" validateStatus="danger"><InputNumber defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="InputTag" validateStatus="warning"><InputTag defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Mention" validateStatus="warning"><Mention defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="AutoComplete" validateStatus="warning"><AutoComplete defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Select" validateStatus="danger"><Select defaultOpen popupContainer={host} options={[{ label: "A", value: "a" }]} /></FormItem>
        <FormItem label="RadioGroup" validateStatus="danger"><RadioGroup defaultOpen popupContainer={host} options={[{ label: "A", value: "a" }]} /></FormItem>
        <FormItem label="Slider" validateStatus="warning"><Slider defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Rate" validateStatus="warning"><Rate defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="VerificationCode" validateStatus="danger"><VerificationCode length={4} defaultOpen popupContainer={host} /></FormItem>
      </Form>,
    );

    expect(host.querySelector("[class*='--status-warning'], [class*='--status-danger']")).toBeNull();
    expect(host.querySelector("[class*='--error'], [class*='-error']")).toBeNull();
    expect(host.querySelector("[aria-invalid='true']")).toBeNull();
    expect(host.querySelector(".mp-input-feedback")).toBeNull();
  } finally {
    host.remove();
  }
});

it("clears danger/warning border during validating without triggering Select/Cascader loading and blocks outer status on auto-pass", async () => {
  const formRef = createRef<FormInstance>();
  let resolveAsync!: (result: boolean) => void;
  const view = render(
    <Form ref={formRef} model={{ asyncField: "", autoField: "ok" }} editMode="direct">
      <FormItem validateStatus="warning">
        <FormItem field="autoField" label="Auto" required feedback>
          <Input aria-label="blocked-auto" />
        </FormItem>
      </FormItem>
      <FormItem field="asyncField" label="Async" feedback rules={() => new Promise<boolean>(r => { resolveAsync = r; })}>
        <Input aria-label="async-input" />
      </FormItem>
      <FormItem label="StaticValidating" validateStatus="validating" feedback>
        <Select aria-label="validating-select" options={[{ label: "A", value: "a" }]} />
        <Cascader aria-label="validating-cascader" options={[{ label: "East", value: "east" }]} />
      </FormItem>
    </Form>,
  );

  // Auto-validation pass clears neutral border and blocks outer FormItem warning
  await act(async () => {
    await formRef.current?.validateField("autoField");
  });
  const blockedAuto = screen.getByLabelText("blocked-auto");
  expect(blockedAuto.closest(".mp-field-decorator--status-warning")).toBeNull();
  expect(blockedAuto.closest(".mp-field-decorator--status-success")).toBeNull();
  expect(blockedAuto.closest(".mp-field-decorator")?.querySelector(".mp-input-feedback--success")).toBeTruthy();

  // Explicit validating status never enables Select / Cascader loading state
  const validatingSelect = screen.getByRole("combobox", { name: "validating-select" }).closest(".mp-field-decorator")!;
  const validatingCascader = screen.getByRole("combobox", { name: "validating-cascader" }).closest(".mp-field-decorator")!;
  expect(validatingSelect.classList.contains("mp-field-decorator--loading")).toBe(false);
  expect(validatingCascader.classList.contains("mp-field-decorator--loading")).toBe(false);
  expect(validatingSelect.querySelector(".mp-input-feedback--validating")).toBeTruthy();
  expect(validatingCascader.querySelector(".mp-input-feedback--validating")).toBeTruthy();

  // Start from danger, enter async validating -> danger border cleared & feedback shows validating
  act(() => {
    formRef.current?.setFields({ asyncField: { status: "danger", message: "Taken" } });
  });
  const asyncDecorator = screen.getByLabelText("async-input").closest(".mp-field-decorator")!;
  expect(asyncDecorator.classList.contains("mp-field-decorator--status-danger")).toBe(true);
  expect(view.getByText("Taken")).toBeTruthy();

  let pendingPromise!: ReturnType<FormInstance["validateField"]>;
  act(() => {
    pendingPromise = formRef.current!.validateField("asyncField");
  });
  expect(asyncDecorator.classList.contains("mp-field-decorator--status-danger")).toBe(false);
  expect(view.queryByText("Taken")).toBeNull();
  expect(asyncDecorator.querySelector(".mp-input-feedback--validating")).toBeTruthy();

  await act(async () => {
    resolveAsync(true);
    await pendingPromise;
  });
  expect(asyncDecorator.classList.contains("mp-field-decorator--status-success")).toBe(false);
  expect(asyncDecorator.querySelector(".mp-input-feedback--success")).toBeTruthy();
});

it("renders InputFeedback across Input, Textarea, InputNumber, InputTag, Select, Cascader, Date, Time, and TimeRange when feedback is enabled", () => {
  const { container } = render(
    <Form editMode="direct">
      <FormItem label="Input" validateStatus="warning" feedback><Input /></FormItem>
      <FormItem label="Textarea" validateStatus="warning" feedback><Textarea /></FormItem>
      <FormItem label="InputNumber" validateStatus="warning" feedback><InputNumber /></FormItem>
      <FormItem label="InputTag" validateStatus="warning" feedback><InputTag /></FormItem>
      <FormItem label="Select" validateStatus="warning" feedback><Select /></FormItem>
      <FormItem label="Cascader" validateStatus="warning" feedback><Cascader /></FormItem>
      <FormItem label="Date" validateStatus="warning" feedback><DateField /></FormItem>
      <FormItem label="DateRange" validateStatus="warning" feedback><DateRange /></FormItem>
      <FormItem label="Time" validateStatus="warning" feedback><Time /></FormItem>
      <FormItem label="TimeRange" validateStatus="warning" feedback><TimeRange /></FormItem>
      <FormItem label="VerificationCode" validateStatus="danger" feedback><VerificationCode length={4} /></FormItem>
    </Form>,
  );

  // All 10 field controls render one .mp-input-feedback--warning; VerificationCode cells remain isolated
  expect(container.querySelectorAll(".mp-input-feedback--warning")).toHaveLength(10);
  expect(container.querySelectorAll(".mp-input-feedback--danger")).toHaveLength(0);
});
