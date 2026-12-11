import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const variants = ["filled", "outline", "standard"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const axes = [{ label: "样式", value: "variant" }, { label: "尺寸", value: "size" }];
const regions = [{ label: "华东", value: "east", children: [{ label: "上海", value: "shanghai" }] }];

export default function FieldAppearance() {
  const [axis, setAxis] = useState<"variant" | "size">("variant");
  const [selected, setSelected] = useState<CascaderModel | null>();
  const samples = axis === "variant"
    ? variants.map(variant => ({ label: variant, props: { variant } }))
    : sizes.map(size => ({ label: size, props: { size } }));

  return (
    <MpSpace direction="column">
      <MpRadioGroup aria-label="对比字段配置" options={axes} value={axis}
        onValueChange={next => setAxis(next === "size" ? "size" : "variant")} />
      <div>
        {samples.map(sample => (
          <section key={sample.label}>
            <p style={{ lineHeight: 1.6 }}>
              <code style={{
                fontFamily: 'ui-monospace, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                fontSize: "0.875em", padding: "3px 6px", borderRadius: 4,
                backgroundColor: "rgba(142, 150, 170, 0.14)", color: "inherit",
              }}>{axis}={sample.label}</code>
            </p>
            <MpCascader {...sample.props} options={regions} placeholder="选择地区"
              value={selected} onValueChange={setSelected} />
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
