import { useState } from "react";

export default function FormReadingPlaceholders() {
  const [reading, setReading] = useState(true);
  const [emptyText, setEmptyText] = useState("-");
  const [model, setModel] = useState<{
    name: string | null;
    code: string | null;
    nickname: string | null;
    quantity: number | null | undefined;
  }>({
    name: null,
    code: null,
    nickname: null,
    quantity: 0,
  });

  return (
    <MpSpace direction="column" align="stretch">
      <p style={{ margin: 0 }}>Initial reading mode: Name shows "-", Code and Nickname use their overrides, and numeric 0 stays visible.</p>
      <MpSpace wrap align="center">
        <MpCheckbox checked={reading} onChange={next => setReading(next === true)}>
          Reading mode
        </MpCheckbox>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Empty placeholder"
          value={emptyText}
          options={[
            { label: 'Default "-"', value: "-" },
            { label: 'Use "None"', value: "None" },
          ]}
          onChange={next => {
            if (typeof next === "string") setEmptyText(next);
          }}
        />
      </MpSpace>
      <MpForm model={model} layout="vertical" readPretty={reading} emptyText={emptyText}>
        <MpFormItem field="name" label="Name: inherits Form">
          <MpInput
            value={model.name}
            onChange={(v) => setModel((prev) => ({ ...prev, name: v }))}
          />
        </MpFormItem>
        <MpFormItem field="code" label="Code: FormItem override" emptyText="Unassigned">
          <MpInput
            value={model.code}
            onChange={(v) => setModel((prev) => ({ ...prev, code: v }))}
          />
        </MpFormItem>
        <MpFormItem field="nickname" label="Nickname: field override" emptyText="Unassigned">
          <MpInput
            value={model.nickname}
            emptyText="Anonymous"
            onChange={(v) => setModel((prev) => ({ ...prev, nickname: v }))}
          />
        </MpFormItem>
        <MpFormItem field="quantity" label="Quantity">
          <MpInputNumber
            value={model.quantity}
            onChange={(v) => setModel((prev) => ({ ...prev, quantity: v }))}
          />
        </MpFormItem>
      </MpForm>
      <p style={{ margin: 0 }}>
        Current model: <output>{JSON.stringify(model)}</output>
      </p>
    </MpSpace>
  );
}
