import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["default", "text", "outline", "tonal"] as const;
const items = [
  { status: "default", icon: <MIconPlus />, label: "添加" },
  { status: "primary", icon: <MIconReply />, label: "回复" },
  { status: "info", icon: <MIconInfoCircle />, label: "信息" },
  { status: "success", icon: <MIconCheck />, label: "确认" },
  { status: "warning", icon: <MIconDelete />, label: "删除" },
  { status: "danger", icon: <MIconClose />, label: "关闭" },
] as const;

export default function ButtonIcons() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("tonal");

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="变体" field="variant">
          <MpRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="图标按钮变体"
            onValueChange={(next) => {
              const selected = variants.find((item) => item === next);
              if (selected) setVariant(selected);
            }}
          />
        </MpFormItem>
        <MpFormItem label="尺寸" field="size">
          <MpRadioGroup
            value={size}
            options={[...sizes]}
            variant="enclosed"
            aria-label="图标按钮尺寸"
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
              ? "纯图标"
              : layout === "inline"
                ? "横排图文"
                : "上下堆叠"}
          </span>
          <MpSpace wrap>
            {items.map((item) => (
              <MpButton
                key={item.status}
                status={item.status}
                variant={variant}
                size={size}
                stacked={layout === "stacked"}
                shape={layout === "icon" ? "circle" : "default"}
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
