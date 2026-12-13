import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonGroupInheritance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [disabled, setDisabled] = useState(false);

  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Size" field="size">
          <MpRadioGroup
            value={size}
            options={[...sizes]}
            variant="enclosed"
            aria-label="Button group size"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </MpFormItem>
        <MpFormItem label="State" field="disabled">
          <MpCheckbox
            checked={disabled}
            onValueChange={(next) => setDisabled(next === true)}
          >
            Disable group
          </MpCheckbox>
        </MpFormItem>
      </MpForm>
      <div style={{ maxWidth: "100%", overflowX: "auto" }}>
        <MpButton.Group
          aria-label="Document actions"
          status="primary"
          size={size}
          disabled={disabled}
        >
          <MpButton>Inherited</MpButton>
          <MpButton status="success">Status override</MpButton>
          <MpButton disabled={false}>Enabled override</MpButton>
        </MpButton.Group>
      </div>
    </MpSpace>
  );
}
