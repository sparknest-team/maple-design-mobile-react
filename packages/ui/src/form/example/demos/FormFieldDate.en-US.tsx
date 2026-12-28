import { useState, type CSSProperties } from "react";
import { enUS } from "@maple-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "popup", label: "Popup editing" },
];

type Model = {
  day: CalendarSelection;
  days: CalendarSelection;
  dateTime: CalendarSelection;
  dateTimes: CalendarSelection;
};

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormFieldDate() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({
    day: "2026-10-19",
    days: ["2026-10-19", "2026-10-22"],
    dateTime: "2026-10-20 09:30:00",
    dateTimes: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"],
  });

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Date fields" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="Field presentation">
          <MpRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="day" label="Date">
            <MpDate value={model.day} valueFormat="YYYY-MM-DD"
              onValueChange={day => setModel(previous => ({ ...previous, day }))}/>
          </MpForm.Item>
          <MpForm.Item field="days" label="Date range">
            <MpDateRange value={model.days} valueFormat="YYYY-MM-DD"
              onValueChange={days => setModel(previous => ({ ...previous, days }))}/>
          </MpForm.Item>
          <MpForm.Item field="dateTime" label="Date and time">
            <MpDate value={model.dateTime} showTime valueFormat="YYYY-MM-DD HH:mm:ss"
              onValueChange={dateTime => setModel(previous => ({ ...previous, dateTime }))}/>
          </MpForm.Item>
          <MpForm.Item field="dateTimes" label="Date and time range">
            <MpDateRange value={model.dateTimes} showTime valueFormat="YYYY-MM-DD HH:mm:ss"
              onValueChange={dateTimes => setModel(previous => ({ ...previous, dateTimes }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
