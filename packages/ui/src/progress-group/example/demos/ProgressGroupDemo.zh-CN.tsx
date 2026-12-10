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
      <MpSpace wrap>
        <MpButton onClick={() => setMax(value => value === 100 ? 200 : 100)}>容量：{max}</MpButton>
        <MpButton onClick={() => setVisible(value => !value)}>{visible ? "清空数据" : "恢复数据"}</MpButton>
        <MpButton onClick={() => setTooltip(value => !value)}>提示：{tooltip ? "开" : "关"}</MpButton>
      </MpSpace>
      <MpProgressGroup items={items} max={max} tooltip={tooltip} showText aria-label="线形容量" />
      <MpProgressGroup mode="circle" items={items} max={max} tooltip={tooltip} showText aria-label="环形容量" />
      <p aria-live="polite">项目：{items.length}；容量：{max}；提示：{tooltip ? "开" : "关"}</p>
    </MpSpace>
  );
}
