import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTextEntry() {
  const [value, setValue] = useState<CalendarSelection>("2025-01-15");
  const [range, setRange] = useState<CalendarSelection>(["2025-01-15", "2025-01-20"]);
  const [panelOnly, setPanelOnly] = useState(false);

  return (
    <div>
      <p>输入 DD/MM/YYYY，Enter 或失焦提交；非法日期和范围外输入恢复模型显示。</p>
      <MpDate
        aria-label="输入日期"
        editMode="direct"
        value={value}
        onValueChange={setValue}
        format="DD/MM/YYYY"
        min="2025-01-10"
        max="2025-01-25"
        inputEditable={!panelOnly}
      />
      <p>模型：{String(value ?? "")}</p>
      <MpSwitch editMode="direct" aria-label="仅面板选择" value={panelOnly} onValueChange={(next) => setPanelOnly(next === true)} />
      <p>仅面板选择：{String(panelOnly)}</p>
      <MpDateRange
        aria-label="输入日期范围"
        editMode="direct"
        value={range}
        onValueChange={setRange}
        format="DD/MM/YYYY"
        disabled={[true, false]}
        inputEditable={!panelOnly}
      />
      <p>起点锁定，终点不能早于起点：{JSON.stringify(range)}</p>
    </div>
  );
}
