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
          aria-label="容量上限"
          value={max}
          options={[
            { label: "容量 100", value: 100 },
            { label: "容量 200", value: 200 },
          ]}
          onValueChange={next => {
            if (next === 100 || next === 200) setMax(next);
          }}
        />
        <MpCheckbox checked={visible} onValueChange={next => setVisible(next === true)}>显示数据</MpCheckbox>
        <MpCheckbox checked={tooltip} onValueChange={next => setTooltip(next === true)}>显示提示</MpCheckbox>
      </MpSpace>
      <MpProgressGroup items={items} max={max} tooltip={tooltip} showText aria-label="线形容量" />
      <MpProgressGroup mode="circle" items={items} max={max} tooltip={tooltip} showText aria-label="环形容量" />
      <p aria-live="polite">项目：{items.length}；容量：{max}；提示：{tooltip ? "开" : "关"}</p>
    </MpSpace>
  );
}
