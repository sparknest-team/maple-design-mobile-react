import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

const options = [
  { value: 0, label: "Eat" },
  { value: 1, label: "Sleep" },
  { value: 2, label: "Game", disabled: true },
];

const sectionStyle = { minWidth: 0, maxWidth: "100%" };
const headingStyle = { margin: "0 0 12px", fontSize: 14 };

export default function GroupDeclarations() {
  const [selected, setSelected] = useState<RadioValue | null>(0);
  const [optionValues, setOptionValues] = useState<RadioValue | null>(0);

  return <div style={{ ...sectionStyle, display: "grid", gap: 24 }}>
    <section style={sectionStyle} data-comparison-scene="radio-group">
      <h4 style={headingStyle}>RadioGroup</h4>
      <MpRadio.Group value={selected} onValueChange={setSelected}>
        <MpRadio value={0}>Eat</MpRadio>
        <MpRadio value={1}>Sleep</MpRadio>
      </MpRadio.Group>
      <div style={{ marginTop: 10 }}>Current value: {selected}</div>
    </section>
    <section style={sectionStyle} data-comparison-scene="radio-group-options">
      <h4 style={headingStyle}>Options API</h4>
      <MpRadio.Group value={optionValues} onValueChange={setOptionValues} options={options} />
      <div style={{ marginTop: 10 }}>Current value: {optionValues}</div>
    </section>
  </div>;
}
