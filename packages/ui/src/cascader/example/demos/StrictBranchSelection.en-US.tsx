import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";
import { enUS } from "@maple-design/ui-react/locale";

const regions = [{
  value: "north",
  label: "Northern region",
  children: [
    { value: "N-A", label: "North A" },
    { value: "N-B", label: "North B" },
    { value: "N-C", label: "Closed depot", disabled: true },
  ],
}];

export default function StrictBranchSelection() {
  const [strict, setStrict] = useState(false);
  const [value, setValue] = useState<CascaderModel>([]);
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <div style={{ display: "grid", gap: 8, maxWidth: 460 }}>
      <MpCheckbox checked={strict} onValueChange={next => {
        setStrict(next === true);
        setValue([]);
      }}>Select parent and child independently</MpCheckbox>
      <MpButton onClick={() => setValue([])}>Reset selection</MpButton>
      <MpCascaderPanel aria-label="Delivery departments" options={regions} multiple checkStrictly={strict}
        value={value} onValueChange={setValue} />
      <p>Selected values <output>{JSON.stringify(value)}</output></p>
    </div>
  </MpLocaleProvider>;
}
