import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { id: false, name: "布尔 false" },
  { id: 0, name: "数字 0" },
  { id: "", name: "空字符串" },
  { id: "locked", name: "只读选项", locked: true },
  { id: "disabled", name: "禁用选项", unavailable: true },
];
const renderedOptions = [{
  value: "render",
  label: (_data: unknown, checked: boolean) => <strong style={{ fontWeight: 600 }}>{checked ? "已选择" : "渲染函数标签"}</strong>,
}];

export default function OptionData() {
  const [value, setValue] = useState<CheckboxValue[] | null>(["locked"]);
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>字段映射与标签插槽；只读可聚焦，禁用不可操作。</p>
    <MpCheckbox.Group value={value} onValueChange={setValue} options={options} orientation="vertical"
      fieldNames={{ value: "id", label: "name", disabled: "unavailable", readonly: "locked" }}
      renderLabel={({ data, checked }) => <>{String(data.label)} {checked ? "✓" : ""}</>} />
    <p style={{ margin: 0 }}>当前值：{JSON.stringify(value)}</p>
    <MpButton onClick={() => setValue([])}>清空</MpButton>
    <p style={{ margin: 0 }}>标签也支持渲染函数；不传 options 时使用默认插槽，传入 [] 时保持空组。</p>
    <MpCheckbox.Group options={renderedOptions} />
  </section>;
}
