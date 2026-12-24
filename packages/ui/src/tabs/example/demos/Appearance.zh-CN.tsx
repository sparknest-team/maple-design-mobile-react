import { useState } from "react";
import type { TabsVariant } from "@maple-design/ui-react/tabs";

const variants: TabsVariant[] = ["line", "card", "outline", "plain", "capsule", "enclosed"];
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
type TabsSize = (typeof sizes)[number];

export default function Appearance() {
  const [variant, setVariant] = useState<TabsVariant>("line");
  const [size, setSize] = useState<TabsSize>("md");
  const [axis, setAxis] = useState<"variant" | "size">("variant");

  const samples =
    axis === "variant"
      ? variants.map(sample => ({ label: sample, variant: sample, size }))
      : sizes.map(sample => ({ label: sample, variant, size: sample }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="variant">
          <MpSelect
            value={variant}
            clearable={false}
            options={variants.map(value => ({ label: value, value }))}
            aria-label="variant"
            onValueChange={next => setVariant(next as TabsVariant)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="size">
          <MpRadioGroup
            value={size}
            aria-label="size"
            options={sizes.map(value => ({ label: value, value }))}
            variant="enclosed"
            size="sm"
            onValueChange={next => setSize(next as TabsSize)}
          />
        </MpFormItem>
      </MpForm>
      <p>选择一个对比维度；其他配置和内容保持一致。输入类示例共享同一个值，便于比较外观。</p>
      <MpRadioGroup
        value={axis}
        aria-label="对比配置"
        options={[
          { label: "variant", value: "variant" },
          { label: "size", value: "size" },
        ]}
        onValueChange={next => setAxis(next as "variant" | "size")}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {samples.map(sample => (
          <section key={`${axis}-${sample.label}`} style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 8px" }}>
              <code>{`${axis}=${sample.label}`}</code>
            </p>
            <MpTabs defaultValue="overview" variant={sample.variant} size={sample.size}>
              <MpTabPane name="overview" title="概览">
                概览内容
              </MpTabPane>
              <MpTabPane name="details" title="详情">
                详情内容
              </MpTabPane>
              <MpTabPane name="settings" title="设置">
                设置内容
              </MpTabPane>
            </MpTabs>
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
