import { useState, type CSSProperties } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "popup", label: "弹层编辑" },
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
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="日期字段" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="字段展示方式">
          <MpRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="day" label="日期">
            <MpDate value={model.day} valueFormat="YYYY-MM-DD"
              onValueChange={day => setModel(previous => ({ ...previous, day }))}/>
          </MpForm.Item>
          <MpForm.Item field="days" label="日期范围">
            <MpDateRange value={model.days} valueFormat="YYYY-MM-DD"
              onValueChange={days => setModel(previous => ({ ...previous, days }))}/>
          </MpForm.Item>
          <MpForm.Item field="dateTime" label="日期时间">
            <MpDate value={model.dateTime} showTime valueFormat="YYYY-MM-DD HH:mm:ss"
              onValueChange={dateTime => setModel(previous => ({ ...previous, dateTime }))}/>
          </MpForm.Item>
          <MpForm.Item field="dateTimes" label="日期时间范围">
            <MpDateRange value={model.dateTimes} showTime valueFormat="YYYY-MM-DD HH:mm:ss"
              onValueChange={dateTimes => setModel(previous => ({ ...previous, dateTimes }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
