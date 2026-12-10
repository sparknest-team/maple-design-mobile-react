import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const options = [
  { value: "priority", label: "Priority", tagProps: { status: "warning" as const, closable: false } },
  { value: "route", label: "On route", tagProps: { status: "info" as const } },
  { value: "handoff", label: "Handoff ready", tagProps: { status: "success" as const } },
];

export default function SelectTagOptions() {
  const [value, setValue] = useState(["priority","route","handoff"]);
  const [fold, setFold] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <div style={{ maxWidth: 400 }}>
        <label><input type="checkbox" checked={fold} onChange={event => setFold(event.currentTarget.checked)} /> Fold extra tags</label>
        <MpSelect aria-label="Order tags" editMode="direct" multiple value={value} options={options}
          maxTagCount={fold ? 1 : 0} tagNowrap onValueChange={next => setValue(Array.isArray(next) ? next.filter(item => typeof item === "string") : [])} />
        <output>{JSON.stringify(value)}</output>
      </div>
    </MpLocaleProvider>
  );
}
