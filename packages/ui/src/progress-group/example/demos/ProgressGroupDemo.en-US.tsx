import { useState } from "react";

const initialItems = [
  { label: "A", value: 70 },
  { label: "B", value: 50, color: "#722ed1" },
  { label: "C", value: 10, color: "#0fc6c2" },
];

export default function ProgressGroupDemo() {
  const [max, setMax] = useState(100);
  const [visible, setVisible] = useState(true);
  const [tooltip, setTooltip] = useState(true);
  const items = visible ? initialItems : [];
  return (
    <MpSpace direction="column" size="24px" data-demo-capacity>
      <MpSpace wrap align="center">
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Capacity"
          value={max}
          options={[
            { label: "Capacity 100", value: 100 },
            { label: "Capacity 200", value: 200 },
          ]}
          onValueChange={next => {
            if (next === 100 || next === 200) setMax(next);
          }}
        />
        <MpCheckbox checked={visible} onValueChange={next => setVisible(next === true)}>Show data</MpCheckbox>
        <MpCheckbox checked={tooltip} onValueChange={next => setTooltip(next === true)}>Show tooltips</MpCheckbox>
      </MpSpace>
      <MpProgressGroup items={items} max={max} tooltip={tooltip} showText aria-label="Capacity line" />
      <MpProgressGroup mode="circle" items={items} max={max} tooltip={tooltip} showText aria-label="Capacity circle" />
      <p aria-live="polite">Items: {items.length}; capacity: {max}; tooltips: {tooltip ? "on" : "off"}</p>
    </MpSpace>
  );
}
