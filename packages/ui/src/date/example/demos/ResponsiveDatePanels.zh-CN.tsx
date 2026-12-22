import { useState } from "react";
import type { DateInteractiveMode } from "@maple-design/ui-react/date";

const types = ["date", "month", "year"] as const;
const modes = ["scroll", "page", "line", "picker"] as const;
const shortcuts = [{ label: "本月工作日", value: "2026-10-20 09:30:00" }];
const rangeShortcuts = [{ label: "本月工作日范围", value: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"] }];

export default function ResponsiveDatePanels() {
  const [selected, setSelected] = useState("2026-10-20 09:30:00");
  const [selectedRange, setSelectedRange] = useState(["2026-10-20 09:30:00", "2026-10-22 18:00:00"]);
  const [mode, setMode] = useState<DateInteractiveMode>("scroll");

  return (
    <div>
      <MpFormItem layout="vertical" size="sm" label="独立面板交互模式">
        <MpRadioGroup
          aria-label="独立面板交互模式"
          variant="enclosed"
          size="sm"
          options={[...modes]}
          value={mode}
          onValueChange={(next) => {
            if (next === "scroll" || next === "page" || next === "line" || next === "picker") setMode(next);
          }}
        />
      </MpFormItem>
      {types.map((type) => (
        <section key={type} aria-label={`独立 ${type} 面板`}>
          <h4>{type} · DatePicker / DateRangePicker</h4>
          <MpDatePicker type={type} disableConfirm={false} />
          <MpDateRangePicker type={type} disableConfirm={false} />
        </section>
      ))}
      <section aria-label="独立日期时间面板">
        <h4>DatePicker · 时间与快捷项</h4>
        <MpDatePicker
          value={selected}
          showTime
          shortcuts={shortcuts}
          disableConfirm={false}
          interactiveMode={mode}
          onValueChange={(value) => {
            if (typeof value === "string") setSelected(value);
          }}
        />
      </section>
      <p role="status" aria-label="独立日期时间已提交">{selected}</p>
      <section aria-label="独立日期时间范围面板">
        <h4>DateRangePicker · 时间与快捷项</h4>
        <MpDateRangePicker
          value={selectedRange}
          showTime
          shortcuts={rangeShortcuts}
          disableConfirm={false}
          interactiveMode={mode}
          onValueChange={(value) => {
            if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) {
              setSelectedRange(value);
            }
          }}
        />
      </section>
      <p role="status" aria-label="独立日期时间范围已提交">{JSON.stringify(selectedRange)}</p>
    </div>
  );
}
