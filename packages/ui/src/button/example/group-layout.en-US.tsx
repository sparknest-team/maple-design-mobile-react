import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["default", "text", "outline", "tonal"] as const;

export default function ButtonGroupLayout() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [mixed, setMixed] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Variant" field="variant">
          <MpRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="Button group variant"
            onValueChange={(next) => {
              const selected = variants.find((item) => item === next);
              if (selected) setVariant(selected);
            }}
          />
        </MpFormItem>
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
        <MpFormItem label="Mixed variants">
          <MpCheckbox
            checked={mixed}
            onValueChange={(next) => setMixed(next === true)}
          >
            Text override in middle
          </MpCheckbox>
        </MpFormItem>
      </MpForm>
      <MpSpace wrap align="flex-start" size={24}>
        {[false, true].map((vertical) => (
          <MpButton.Group
            key={String(vertical)}
            aria-label={
              vertical ? "Vertical page actions" : "Horizontal page actions"
            }
            vertical={vertical}
            variant={variant}
            size={size}
            status="primary"
          >
            <MpButton>Prev</MpButton>
            <MpButton variant={mixed ? "text" : undefined}>Info</MpButton>
            <MpButton>Next</MpButton>
          </MpButton.Group>
        ))}
      </MpSpace>
    </MpSpace>
  );
}
