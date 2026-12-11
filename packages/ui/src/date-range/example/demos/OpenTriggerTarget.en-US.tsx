import { useState } from "react";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  return (
    <section aria-label="Delivery date range">
      <label>
        Panel trigger{" "}
        <select value={target} onChange={event => setTarget(event.target.value === "field" ? "field" : "icon")}>
          <option value="field">Whole field</option>
          <option value="icon">Icon only</option>
        </select>
      </label>
      <label>
        <input type="checkbox" checked={editable} onChange={event => setEditable(event.target.checked)} />
        Allow editing
      </label>
      <MpDateRange
        placeholder={["Start", "End"]}
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
        defaultValue={["2026-12-04", "2026-12-05"]}
        clearable={false}
      />
      <p>Turn editing off to select and copy the current text. In icon-only mode, click the icon or press Arrow Down in the input to open the panel.</p>
    </section>
  );
}
