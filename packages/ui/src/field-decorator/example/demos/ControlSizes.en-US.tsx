import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["outline", "filled", "standard"] as const;
const options = [
  { value: "beijing", label: "Beijing" },
  { value: "shanghai", label: "Shanghai" },
];
const cascaderOptions = [{ value: "china", label: "China", children: options }];

const selectedOptions = [
  ...options,
  {
    value: "long",
    label:
      "A very long selected option label for overflow comparison — full text preview keeps the selected value unchanged.",
  },
];
const selectedCascaderOptions = [
  { value: "china", label: "China", children: selectedOptions },
];
export default function ControlSizes() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("outline");
  const [revision, setRevision] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [error, setError] = useState(false);
  return (
    <section
      aria-label="Form control size comparison"
      style={{ display: "grid", gap: 24 }}
    >
      <MpSpace wrap size={12}>
        <MpRadioGroup
          value={size}
          onValueChange={(next) => {
            const selection = sizes.find((item) => item === next);
            if (selection) setSize(selection);
          }}
          editMode="direct"
          aria-label="Comparison size"
        >
          {sizes.map((item) => (
            <MpRadio key={item} editMode="direct" value={item}>
              {item}
            </MpRadio>
          ))}
        </MpRadioGroup>
        <MpRadioGroup
          value={variant}
          onValueChange={(next) => {
            const selection = variants.find((item) => item === next);
            if (selection) setVariant(selection);
          }}
          editMode="direct"
          aria-label="Comparison variant"
        >
          {variants.map((item) => (
            <MpRadio key={item} editMode="direct" value={item}>
              {item}
            </MpRadio>
          ))}
        </MpRadioGroup>
      </MpSpace>
      <MpSpace wrap>
        <MpCheckbox
          checked={disabled}
          onValueChange={(next) => setDisabled(next === true)}
          editMode="direct"
        >
          Disabled / Disabled comparison
        </MpCheckbox>
        <MpCheckbox
          checked={readonly}
          onValueChange={(next) => setReadonly(next === true)}
          editMode="direct"
        >
          Readonly / Read-only comparison
        </MpCheckbox>
        <MpCheckbox
          checked={error}
          onValueChange={(next) => setError(next === true)}
          editMode="direct"
        >
          Error / Error comparison
        </MpCheckbox>
      </MpSpace>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          alignItems: "start",
          gap: "24px 16px",
        }}
      >
        <div data-control="Input" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Input
          </p>
          <MpInput
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            placeholder="Input"
          />
        </div>
        <div data-control="Textarea" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Textarea
          </p>
          <MpTextarea
            defaultValue={"Textarea value"}
            editMode="direct"
            size={size}
            variant={variant}
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            placeholder="Textarea"
            rows={2}
          />
        </div>
        <div data-control="Button" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Button
          </p>
          <MpButton size={size} variant="outline">
            Button
          </MpButton>
        </div>
        <div data-control="Select" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Select
          </p>
          <MpSelect
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            options={options}
            placeholder="Select"
          />
        </div>
        <div data-control="Date" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Date
          </p>
          <MpDate
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            placeholder="Date"
          />
        </div>
        <div data-control="Time" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Time
          </p>
          <MpTime
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            placeholder="Time"
          />
        </div>
        <div data-control="InputNumber" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            InputNumber
          </p>
          <MpInputNumber
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            placeholder="Number"
            style={{ width: "100%" }}
          />
        </div>
        <div data-control="AutoComplete" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            AutoComplete
          </p>
          <MpAutoComplete
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            options={options}
            placeholder="AutoComplete"
            style={{ width: "100%" }}
          />
        </div>
        <div data-control="Cascader" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Cascader
          </p>
          <MpCascader
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            options={cascaderOptions}
            placeholder="Cascader"
          />
        </div>
        <div data-control="DateRange" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            DateRange
          </p>
          <MpDateRange
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            placeholder={["Start", "End"]}
          />
        </div>
        <div data-control="TimeRange" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            TimeRange
          </p>
          <MpTimeRange
            disabled={disabled}
            readOnly={readonly}
            status={error ? "danger" : undefined}
            editMode="direct"
            size={size}
            variant={variant}
            placeholder={["Start", "End"]}
          />
        </div>
      </div>
      <section
        aria-label="Selected control size comparison"
        style={{ display: "grid", gap: 24 }}
      >
        <MpSpace wrap align="center" size={12}>
          <span>
            Selected / Clearable / Multiple — Populated and clearable fields
            with single-line multiple selection
          </span>
          <span>
            Hover or focus truncated text; tap on touch screens / Hover or focus
            to see the full text. On a touch screen, tap to open and tap outside
            to close.
          </span>
          <MpButton
            size="sm"
            variant="outline"
            onClick={() => setRevision((current) => current + 1)}
          >
            Reset / Restore selection
          </MpButton>
        </MpSpace>
        <div
          key={revision}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            alignItems: "start",
            gap: "24px 16px",
          }}
        >
          <div data-control="InputValue" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Input · clearable
            </p>
            <MpInput
              defaultValue={"Beijing"}
              disabled={disabled}
              readOnly={readonly}
              status={error ? "danger" : undefined}
              editMode="direct"
              size={size}
              variant={variant}
              clearable
              placeholder="Input value"
            />
          </div>
          <div data-control="ButtonReference" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Button · reference
            </p>
            <MpButton size={size} variant="outline">
              Button
            </MpButton>
          </div>
          <div data-control="SelectValue" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Select · clearable
            </p>
            <MpSelect
              defaultValue={"beijing"}
              disabled={disabled}
              readOnly={readonly}
              status={error ? "danger" : undefined}
              editMode="direct"
              size={size}
              variant={variant}
              options={selectedOptions}
              clearable
              placeholder="Select value"
            />
          </div>
          <div data-control="CascaderValue" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Cascader · clearable
            </p>
            <MpCascader
              defaultValue={"beijing"}
              disabled={disabled}
              readOnly={readonly}
              status={error ? "danger" : undefined}
              editMode="direct"
              size={size}
              variant={variant}
              options={selectedCascaderOptions}
              clearable
              placeholder="Cascader value"
            />
          </div>
          <div data-control="SelectMultiple" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Select · multiple / nowrap
            </p>
            <MpSelect
              defaultValue={["beijing", "shanghai"]}
              disabled={disabled}
              readOnly={readonly}
              status={error ? "danger" : undefined}
              editMode="direct"
              size={size}
              variant={variant}
              options={selectedOptions}
              multiple
              tagNowrap
              clearable
              placeholder="Select multiple"
            />
          </div>
          <div data-control="CascaderMultiple" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Cascader · multiple / nowrap
            </p>
            <MpCascader
              defaultValue={["beijing", "shanghai"]}
              disabled={disabled}
              readOnly={readonly}
              status={error ? "danger" : undefined}
              editMode="direct"
              size={size}
              variant={variant}
              options={selectedCascaderOptions}
              multiple
              tagNowrap
              clearable
              placeholder="Cascader multiple"
            />
          </div>
          <div data-control="SelectOverflow" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Select · long values / nowrap
            </p>
            <MpSelect
              defaultValue={["long", "beijing", "shanghai"]}
              disabled={disabled}
              readOnly={readonly}
              status={error ? "danger" : undefined}
              editMode="direct"
              size={size}
              variant={variant}
              options={selectedOptions}
              multiple
              tagNowrap
              clearable
              placeholder="Select long values"
            />
          </div>
          <div data-control="CascaderOverflow" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Cascader · long values / nowrap
            </p>
            <MpCascader
              defaultValue={["long", "beijing", "shanghai"]}
              disabled={disabled}
              readOnly={readonly}
              status={error ? "danger" : undefined}
              editMode="direct"
              size={size}
              variant={variant}
              options={selectedCascaderOptions}
              multiple
              tagNowrap
              clearable
              placeholder="Cascader long values"
            />
          </div>
        </div>
      </section>
    </section>
  );
}
