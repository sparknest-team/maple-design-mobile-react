import { useRef, useState } from "react";
import type { CheckboxGroupInstance, CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { value: 0, label: "吃饭" },
  { value: 1, label: "睡觉" },
  { value: 2, label: "游戏", disabled: true },
];

const sectionStyle = { minWidth: 0, maxWidth: "100%" };
const headingStyle = { margin: "0 0 12px", fontSize: 14 };

export default function GroupDeclarations() {
  const group = useRef<CheckboxGroupInstance>(null);
  const [selected, setSelected] = useState<CheckboxValue[] | null>([]);
  const [optionValues, setOptionValues] = useState<CheckboxValue[] | null>([]);

  return <div style={{ ...sectionStyle, display: "grid", gap: 24 }}>
    <section style={sectionStyle} data-comparison-scene="checkbox-group">
      <h4 style={headingStyle}>复选框组</h4>
      <MpCheckbox.Group ref={group} value={selected} onValueChange={setSelected}>
        <MpCheckbox value={0}>吃饭</MpCheckbox>
        <MpCheckbox value={1}>睡觉</MpCheckbox>
      </MpCheckbox.Group>
      <div style={{ marginTop: 10 }}>当前的值: {JSON.stringify(selected, null, 2)}</div>
      <MpDivider spacing="14px" />
      <MpSpace wrap size={[0, 10]}>
        <MpButton status="primary" onClick={() => group.current?.checkAll()}>全选</MpButton>
        <MpButton status="primary" onClick={() => group.current?.inverseAll()}>反选</MpButton>
      </MpSpace>
    </section>
    <section style={sectionStyle} data-comparison-scene="checkbox-group-options">
      <h4 style={headingStyle}>选项式 API</h4>
      <MpCheckbox.Group value={optionValues} onValueChange={setOptionValues} options={options} />
      <div style={{ marginTop: 10 }}>当前的值: {JSON.stringify(optionValues, null, 2)}</div>
    </section>
  </div>;
}
