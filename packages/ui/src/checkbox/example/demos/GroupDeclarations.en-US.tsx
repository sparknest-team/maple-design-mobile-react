import { useRef, useState } from "react";
import type { CheckboxGroupInstance, CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { value: 0, label: "Eat" },
  { value: 1, label: "Sleep" },
  { value: 2, label: "Game", disabled: true },
];

const sectionStyle = { minWidth: 0, maxWidth: "100%" };
const headingStyle = { margin: "0 0 12px", fontSize: 14 };

export default function GroupDeclarations() {
  const group = useRef<CheckboxGroupInstance>(null);
  const [selected, setSelected] = useState<CheckboxValue[] | null>([]);
  const [optionValues, setOptionValues] = useState<CheckboxValue[] | null>([]);

  return <div style={{ ...sectionStyle, display: "grid", gap: 24 }}>
    <section style={sectionStyle} data-comparison-scene="checkbox-group">
      <h4 style={headingStyle}>CheckboxGroup</h4>
      <MpCheckbox.Group ref={group} value={selected} onValueChange={setSelected}>
        <MpCheckbox value={0}>Eat</MpCheckbox>
        <MpCheckbox value={1}>Sleep</MpCheckbox>
      </MpCheckbox.Group>
      <div style={{ marginTop: 10 }}>Current value: {JSON.stringify(selected, null, 2)}</div>
      <MpDivider spacing="14px" />
      <MpSpace wrap size={[0, 10]}>
        <MpButton status="primary" onClick={() => group.current?.checkAll()}>Check all</MpButton>
        <MpButton status="primary" onClick={() => group.current?.inverseAll()}>Invert</MpButton>
      </MpSpace>
    </section>
    <section style={sectionStyle} data-comparison-scene="checkbox-group-options">
      <h4 style={headingStyle}>Options API</h4>
      <MpCheckbox.Group value={optionValues} onValueChange={setOptionValues} options={options} />
      <div style={{ marginTop: 10 }}>Current value: {JSON.stringify(optionValues, null, 2)}</div>
    </section>
  </div>;
}
