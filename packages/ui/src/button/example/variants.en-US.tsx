import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["default", "standard", "text", "outline", "tonal"] as const;
const statuses = [
  "default",
  "primary",
  "secondary",
  "tertiary",
  "info",
  "success",
  "warning",
  "danger",
] as const;
const backgrounds = [
  { label: "White", value: "light", color: "#FFFFFF" },
  { label: "Light gray", value: "muted", color: "#F5F5F5" },
  { label: "Navy", value: "navy", color: "#17224B" },
  { label: "Dark gray", value: "dark", color: "#252525" },
];
export default function ButtonVariants() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [background, setBackground] = useState("light");
  const color = backgrounds.find((item) => item.value === background)?.color;
  return (
    <MpSpace direction="column" block align="stretch" size={16}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Variant" field="variant">
          <MpRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="Button variant"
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
            aria-label="Button size"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Background" field="background">
          <MpRadioGroup
            variant="enclosed"
            options={backgrounds}
            value={background}
            aria-label="Button background"
            onValueChange={(next) => {
              if (typeof next === "string") setBackground(next);
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpCard
        className="button-variant-card"
        data-background={background}
        elevation={false}
        style={{ ["--mp-card-background-color" as string]: color, backgroundColor: color }}
      >
        <MpSpace wrap>
          {statuses.map((status) => (
            <MpButton
              key={status}
              status={status}
              size={size}
              variant={variant}
            >
              {status}
            </MpButton>
          ))}
        </MpSpace>
      </MpCard>
    </MpSpace>
  );
}
