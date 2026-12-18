import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

type TagInputSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizes: readonly TagInputSize[] = ["xs", "sm", "md", "lg", "xl"];

export default function InputTagAppearanceStates() {
  const [size, setSize] = useState<TagInputSize>("md");
  const [suppress, setSuppress] = useState(false);

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
        <section style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>输入框尺寸</h4>
          <MpSpace direction="column" size="lg">
            <MpRadioGroup
              value={size}
              variant="enclosed"
              aria-label="标签输入框尺寸"
              onValueChange={value => setSize((value ?? "md") as TagInputSize)}
            >
              {sizes.map(item => (
                <MpRadio key={item} value={item}>
                  {item}
                </MpRadio>
              ))}
            </MpRadioGroup>
            <MpInputTag
              aria-label="尺寸示例标签"
              defaultValue={["示例"]}
              placeholder="请输入内容"
              size={size}
              clearable
            />
          </MpSpace>
        </section>

        <section style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>输入框状态</h4>
          <MpSpace direction="column" size="lg">
            <MpInputTag aria-label="禁用标签" defaultValue={["禁用"]} placeholder="请输入" disabled />
            <MpInputTag aria-label="只读标签" defaultValue={["只读"]} placeholder="请输入" readOnly />
            <MpInputTag aria-label="错误标签" defaultValue={["错误"]} placeholder="请输入" status="danger" />
            <MpCheckbox checked={suppress} onValueChange={checked => setSuppress(Boolean(checked))}>
              覆盖继承的错误外观
            </MpCheckbox>
            <MpForm.Item validateStatus="danger" help="请复核标签。">
              <MpInputTag
                aria-label="待复核标签"
                defaultValue={["待复核"]}
                status={suppress ? "default" : undefined}
                aria-invalid="grammar"
              />
            </MpForm.Item>
          </MpSpace>
        </section>
      </div>
    </MpLocaleProvider>
  );
}
