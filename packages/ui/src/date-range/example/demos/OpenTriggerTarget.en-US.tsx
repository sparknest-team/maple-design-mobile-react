import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<CalendarSelection>(["2026-10-27", "2026-10-28"]);

  return (
    <MpSpace direction="column" style={{ width: "100%", minWidth: 0 }}>
      <MpRadioGroup
        aria-label="Panel trigger"
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "Whole field", value: "field" },
          { label: "Icon only", value: "icon" },
        ]}
      />
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <MpSwitch
          editMode="direct"
          aria-label="Allow editing / Search"
          value={editable}
          onValueChange={(next) => setEditable(next === true)}
        />
        <span>Allow editing / Search</span>
      </label>
      <MpDateRange
        aria-label="Select date range"
        value={value}
        onValueChange={setValue}
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
      />
      <p style={{ overflowWrap: "anywhere" }}>
        Turn editing off to copy the existing text. In icon-only mode, editing keeps the panel closed.
      </p>
    </MpSpace>
  );
}
