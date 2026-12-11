import { useState } from "react";

const iconStyle = {
  display: "inline-flex", justifyContent: "center", alignItems: "center",
  boxSizing: "content-box" as const, width: 28, height: 28, border: "1px solid currentColor", borderRadius: 4,
};

export default function CustomIcons() {
  const [checked, setChecked] = useState(true);
  return <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    <MpCheckbox checked={checked} onValueChange={next => setChecked(next === true)}
      iconSize={28} checkedColor="#137547" uncheckedColor="#656565">Pixel size and instance colors</MpCheckbox>
    <MpCheckbox iconSize="1.5rem" ripple={false}>CSS length without ripple</MpCheckbox>
    <MpCheckbox checked={checked} onValueChange={next => setChecked(next === true)}
      checkedIcon={<span style={iconStyle} aria-hidden="true">✓</span>}
      uncheckedIcon={<span style={iconStyle} aria-hidden="true">○</span>}>Custom icons retain native keyboard and accessibility semantics</MpCheckbox>
    <MpCheckbox.Group defaultValue={["a"]} options={[
      { value: "a", label: "Plan A" }, { value: "b", label: "Plan B" },
    ]} renderCheckbox={({ checked: selected }) => <span style={iconStyle}>{selected ? "✓" : "○"}</span>} />
  </div>;
}
