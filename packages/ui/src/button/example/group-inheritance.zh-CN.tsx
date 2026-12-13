import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonGroupInheritance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [disabled, setDisabled] = useState(false);

  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical" size="sm">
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
        <MpFormItem label="状态" field="disabled">
          <MpCheckbox
            checked={disabled}
            onValueChange={(next) => setDisabled(next === true)}
          >
            禁用按钮组
          </MpCheckbox>
        </MpFormItem>
      </MpForm>
      <div style={{ maxWidth: "100%", overflowX: "auto" }}>
        <MpButton.Group
          aria-label="文档操作"
          status="primary"
          size={size}
          disabled={disabled}
        >
          <MpButton>继承设置</MpButton>
          <MpButton status="success">覆盖状态</MpButton>
          <MpButton disabled={false}>单独启用</MpButton>
        </MpButton.Group>
      </div>
    </MpSpace>
  );
}
