import { useState } from "react";

const variants = ["outline", "filled", "standard"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function CompareCodeDimensions() {
  const [axis, setAxis] = useState<"variant" | "size">("variant");
  const [size, setSize] = useState<(typeof sizes)[number]>("sm");
  const [variant, setVariant] = useState<(typeof variants)[number]>("outline");
  const [value, setValue] = useState<string | null>("1234");
  const samples = axis === "variant"
    ? variants.map(item => ({ name: item, size, variant: item }))
    : sizes.map(item => ({ name: item, size: item, variant }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="Compare by">
          <MpRadioGroup
            aria-label="Compare by"
            variant="button"
            size="sm"
            value={axis}
            options={[
              { label: "Variant", value: "variant" },
              { label: "Size", value: "size" },
            ]}
            onValueChange={next => setAxis(next === "size" ? "size" : "variant")}
          />
        </MpFormItem>
        {axis === "variant" ? (
          <MpFormItem layout="vertical" size="sm" label="Fixed size">
            <MpRadioGroup
              aria-label="Fixed size"
              variant="button"
              size="sm"
              value={size}
              options={[...sizes]}
              onValueChange={next => {
                const selected = sizes.find(item => item === next);
                if (selected) setSize(selected);
              }}
            />
          </MpFormItem>
        ) : (
          <MpFormItem layout="vertical" size="sm" label="Fixed variant">
            <MpRadioGroup
              aria-label="Fixed variant"
              variant="button"
              size="sm"
              value={variant}
              options={[...variants]}
              onValueChange={next => {
                const selected = variants.find(item => item === next);
                if (selected) setVariant(selected);
              }}
            />
          </MpFormItem>
        )}
      </MpForm>
      <MpSpace direction="column" size={12}>
        {samples.map(sample => (
          <MpVerificationCode
            key={sample.name}
            aria-label={sample.name}
            align="start"
            length={4}
            size={sample.size}
            variant={sample.variant}
            value={value}
            onValueChange={setValue}
          />
        ))}
      </MpSpace>
    </MpSpace>
  );
}
