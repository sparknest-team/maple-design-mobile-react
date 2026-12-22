import { useState } from "react";

const columns = [
  [{ text: "周一", value: "mon" }, { text: "周二", value: "tue" }],
  [{ text: "上午", value: "am" }, { text: "下午", value: "pm" }],
  [{ text: "上门配送", value: "home" }, { text: "门店自取", value: "pickup" }],
];
const initial = ["mon", "pm", "home"];

export default function VisibleDeliveryColumns() {
  const [count, setCount] = useState(3);
  const [compact, setCompact] = useState(false);
  const [changes, setChanges] = useState(0);
  return (
    <div>
      <MpSpace wrap align="center">
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="显示列数"
          value={count}
          options={[
            { label: "1", value: 1 },
            { label: "2", value: 2 },
            { label: "3", value: 3 },
          ]}
          onValueChange={next => {
            if (typeof next === "number") setCount(next);
          }}
        />
        <MpCheckbox checked={compact} onValueChange={next => setCompact(next === true)}>
          紧凑行高
        </MpCheckbox>
      </MpSpace>
      <MpPicker columns={columns} value={initial} columnsCount={count} optionHeight={compact ? 32 : 44}
        optionCount={compact ? 4 : 6} title="安排配送"
        columnLabels={["星期", "时段", "方式"]}
        onValueChange={() => setChanges(count => count + 1)} />
      <output aria-live="polite">选择更新次数: {changes}</output>
    </div>
  );
}
