import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["default", "text", "outline", "tonal"] as const;
const items = [
  { status: "default", icon: <MIconPlus />, label: "Add" },
  { status: "primary", icon: <MIconReply />, label: "Reply" },
  { status: "info", icon: <MIconInfoCircle />, label: "Info" },
  { status: "success", icon: <MIconCheck />, label: "Confirm" },
  { status: "warning", icon: <MIconDelete />, label: "Delete" },
  { status: "danger", icon: <MIconClose />, label: "Close" },
] as const;

export default function ButtonIcons() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("tonal");

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Variant" field="variant">
          <MpRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="Icon button variant"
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
            aria-label="Icon button size"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </MpFormItem>
      </MpForm>
      {(["icon", "inline", "stacked"] as const).map((layout) => (
        <MpSpace key={layout} direction="column" size={8}>
          <span>
            {layout === "icon"
              ? "Icon only"
              : layout === "inline"
                ? "Icon and text"
                : "Stacked"}
          </span>
          <MpSpace wrap>
            {items.map((item) => (
              <MpButton
                key={item.status}
                status={item.status}
                variant={variant}
                size={size}
                stacked={layout === "stacked"}
                shape={layout === "icon" ? "circle" : undefined}
                aria-label={item.label}
                icon={item.icon}
              >
                {layout === "icon" ? undefined : item.label}
              </MpButton>
            ))}
          </MpSpace>
        </MpSpace>
      ))}
    </MpSpace>
  );
}
