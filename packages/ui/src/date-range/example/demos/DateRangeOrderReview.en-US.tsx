import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

type Mode = "panel" | "direct" | "popup";

const shortcuts = [{ label: "Delivery window", value: ["2026-12-08 09:00:00", "2026-12-09 18:00:00"] }];

export default function DateRangeOrderReview() {
  const [value, setValue] = useState<CalendarSelection>(["2026-12-04 09:00:00", "2026-12-06 18:00:00"]);
  const [mode, setMode] = useState<Mode>("panel");
  const range = { value, onValueChange: setValue, showTime: true, rangeGrouping: "endpoint", disableConfirm: false, shortcuts } as const;
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <label>Presentation{" "}
          <select value={mode} onChange={event => setMode(event.currentTarget.value as Mode)}>
            <option value="panel">Standalone panel</option>
            <option value="direct">Direct editing</option>
            <option value="popup">Popup editing</option>
          </select>
        </label>
        {mode === "panel"
          ? <MpDateRangePicker {...range} />
          : <MpDateRange key={mode} {...range} editMode={mode} aria-label="Delivery range" />}
        <output aria-label="Saved range">{Array.isArray(value) ? value.join(" / ") : ""}</output>
      </section>
    </MpLocaleProvider>
  );
}
