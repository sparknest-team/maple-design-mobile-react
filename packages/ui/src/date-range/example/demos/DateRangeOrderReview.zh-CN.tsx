import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

type Mode = "panel" | "direct" | "popup";

const shortcuts = [{ label: "配送时段", value: ["2026-12-08 09:00:00", "2026-12-09 18:00:00"] }];

export default function DateRangeOrderReview() {
  const [value, setValue] = useState<CalendarSelection>(["2026-12-04 09:00:00", "2026-12-06 18:00:00"]);
  const [mode, setMode] = useState<Mode>("panel");
  const range = { value, onValueChange: setValue, showTime: true, rangeGrouping: "endpoint", disableConfirm: false, shortcuts } as const;
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <label>展示方式{" "}
          <select value={mode} onChange={event => setMode(event.currentTarget.value as Mode)}>
            <option value="panel">独立面板</option>
            <option value="direct">直接编辑</option>
            <option value="popup">弹层编辑</option>
          </select>
        </label>
        {mode === "panel"
          ? <MpDateRangePicker {...range} />
          : <MpDateRange key={mode} {...range} editMode={mode} aria-label="配送时段" />}
        <output aria-label="已保存范围">{Array.isArray(value) ? value.join(" / ") : ""}</output>
      </section>
    </MpLocaleProvider>
  );
}
