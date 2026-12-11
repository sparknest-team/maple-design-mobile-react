import { useState } from "react";

const iconStyle = {
  display: "inline-flex", justifyContent: "center", alignItems: "center",
  boxSizing: "content-box" as const, width: 28, height: 28, border: "1px solid currentColor", borderRadius: 4,
};

export default function CustomIcons() {
  const [checked, setChecked] = useState(true);
  return <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    <MpCheckbox checked={checked} onValueChange={next => setChecked(next === true)}
      iconSize={28} checkedColor="#137547" uncheckedColor="#656565">数字尺寸（px）与实例颜色</MpCheckbox>
    <MpCheckbox iconSize="1.5rem" ripple={false}>CSS 长度尺寸，无波纹</MpCheckbox>
    <MpCheckbox checked={checked} onValueChange={next => setChecked(next === true)}
      checkedIcon={<span style={iconStyle} aria-hidden="true">✓</span>}
      uncheckedIcon={<span style={iconStyle} aria-hidden="true">○</span>}>自定义图标，仍保留原生键盘与无障碍语义</MpCheckbox>
    <MpCheckbox.Group defaultValue={["a"]} options={[
      { value: "a", label: "方案 A" }, { value: "b", label: "方案 B" },
    ]} renderCheckbox={({ checked: selected }) => <span style={iconStyle}>{selected ? "✓" : "○"}</span>} />
  </div>;
}
