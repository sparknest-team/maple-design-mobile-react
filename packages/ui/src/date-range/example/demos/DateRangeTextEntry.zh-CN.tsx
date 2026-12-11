import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeTextEntry() {
  const [range, setRange] = useState<CalendarSelection>(["2025-01-15", "2025-01-20"]);
  const [panelOnly, setPanelOnly] = useState(false);

  return (
    <MpSpace direction="column" size="md">
      <p>输入 DD/MM/YYYY，Enter 或失焦提交；非法日期和范围外输入恢复模型显示。</p>
      <MpSpace align="center">
        <MpSwitch editMode="direct" aria-label="仅面板选择" value={panelOnly} onValueChange={next => setPanelOnly(next === true)} />
        <span>仅面板选择：{String(panelOnly)}</span>
      </MpSpace>
      <MpDateRange
        editMode="direct"
        aria-label="配送日期范围"
        placeholder={["开始日期", "结束日期"]}
        value={range}
        onValueChange={setRange}
        format="DD/MM/YYYY"
        valueFormat="YYYY-MM-DD"
        disabled={[true, false]}
        inputEditable={!panelOnly}
      />
      <p>起点锁定，终点不能早于起点：<output>{JSON.stringify(range)}</output></p>
    </MpSpace>
  );
}
