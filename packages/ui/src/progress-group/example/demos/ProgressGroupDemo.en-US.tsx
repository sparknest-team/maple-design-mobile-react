import { useState } from "react";

const initialItems = [
  { label: "A", value: 70 },
  { label: "B", value: 50, color: "#722ed1" },
  { label: "C", value: 10, color: "#0fc6c2" },
];

export default function ProgressGroupDemo() {
  const [items, setItems] = useState(initialItems);
  const [max, setMax] = useState(100);
  const [tooltip, setTooltip] = useState(true);
  return (
    <MpSpace direction="column" size="24px" data-demo-capacity>
      <MpSpace wrap>
        <MpButton onClick={() => setMax(current => (current === 100 ? 200 : 100))}>
          Capacity: {max}
        </MpButton>
        <MpButton onClick={() => setItems(current => (current.length ? [] : initialItems))}>
          {items.length ? "Clear data" : "Restore data"}
        </MpButton>
        <MpButton onClick={() => setTooltip(current => !current)}>
          Tooltips: {tooltip ? "on" : "off"}
        </MpButton>
      </MpSpace>
      <MpProgressGroup items={items} max={max} tooltip={tooltip} showText aria-label="Capacity line" />
      <MpProgressGroup mode="circle" items={items} max={max} tooltip={tooltip} showText aria-label="Capacity circle" />
      <p aria-live="polite">Items: {items.length}; capacity: {max}; tooltips: {tooltip ? "on" : "off"}</p>
    </MpSpace>
  );
}
