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
        <MpFormItem label="变体" field="variant">
          <MpRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="按钮组变体"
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
            aria-label="按钮组尺寸"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </MpFormItem>
        <MpFormItem label="混合变体">
          <MpCheckbox
            checked={mixed}
            onValueChange={(next) => setMixed(next === true)}
          >
            中间按钮使用文本变体
          </MpCheckbox>
        </MpFormItem>
      </MpForm>
      <MpSpace wrap align="flex-start" size={24}>
        {[false, true].map((vertical) => (
          <MpButton.Group
            key={String(vertical)}
            aria-label={vertical ? "纵向翻页操作" : "横向翻页操作"}
            vertical={vertical}
            variant={variant}
            size={size}
            status="primary"
          >
            <MpButton>上一页</MpButton>
            <MpButton variant={mixed ? "text" : undefined}>信息</MpButton>
            <MpButton>下一页</MpButton>
          </MpButton.Group>
        ))}
      </MpSpace>
    </MpSpace>
  );
}
