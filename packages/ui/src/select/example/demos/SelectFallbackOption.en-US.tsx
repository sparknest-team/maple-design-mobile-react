import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const catalog = [{ value: "R-20", label: "West route" }, { value: "R-21", label: "Express route" }];

export default function SelectFallbackOption() {
  const [include, setInclude] = useState(true);
  const [value, setValue] = useState("R-03");
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <div style={{ maxWidth: 370 }}>
        <label><input type="checkbox" checked={include} onChange={event => setInclude(event.currentTarget.checked)} /> Include saved routes in the menu</label>
        <MpSelect aria-label="Delivery route" editMode="direct" value={value} options={catalog} onValueChange={next => setValue(typeof next === "string" ? next : "")}
          showExtraOptions={include} fallbackOption={missing => ({ value: missing, label: `Archived route ${String(missing)}` })} />
        <button type="button" onClick={() => setValue("R-03")}>Restore the saved route</button>
        <output>{String(value)}</output>
      </div>
    </MpLocaleProvider>
  );
}
