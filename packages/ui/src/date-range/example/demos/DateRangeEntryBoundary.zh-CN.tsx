import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [blockEnd20, setBlockEnd20] = useState(false);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>(["2025-02-12", "2025-02-14"]);
  const [panelValue, setPanelValue] = useState<CalendarSelection>(["2025-02-12", "2025-02-14"]);
  const [week, setWeek] = useState<0 | 1 | 6>(1);

  const disabledEnd = (date: Date, side: "start" | "end") => side === "end" && blockEnd20 && date.getDate() === 20;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>仅允许选择 2025 年 2 月；移除限制不会改变已有选中值。</p>
      <MpButton onClick={() => setLimited(prev => !prev)}>
        {limited ? "移除日期限制" : "恢复日期限制"}
      </MpButton>
      <p>切换周起始日：表头与日期列一起更新，不改变选中值。</p>
      <MpSpace wrap>
        <MpButton variant={week === 0 ? "tonal" : "outline"} onClick={() => setWeek(0)}>周日起始</MpButton>
        <MpButton variant={week === 1 ? "tonal" : "outline"} onClick={() => setWeek(1)}>周一起始</MpButton>
        <MpButton variant={week === 6 ? "tonal" : "outline"} onClick={() => setWeek(6)}>周六起始</MpButton>
      </MpSpace>
      <div>
        <p>范围字段：管理输入、浮层和确认流程。</p>
        <MpDateRange
          aria-label="范围字段"
          value={fieldValue}
          onValueChange={setFieldValue}
          editMode="direct"
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          panelType="calendar"
          dayStartOfWeek={week}
        />
      </div>
      <div>
        <p>范围面板：日历按所选周起始日排列，点击确认后才提交。</p>
        <MpCheckbox editMode="direct" checked={blockEnd20} onValueChange={next => setBlockEnd20(next === true)}>
          禁用20日结束（不改已提交值）
        </MpCheckbox>
        <MpDateRangePicker
          rangeGrouping="endpoint"
          value={panelValue}
          onValueChange={setPanelValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          presentation="calendar"
          dayStartOfWeek={week}
          disableConfirm={false}
          disabledDate={disabledEnd}
          renderActions={({ confirm, disabled }) => (
            <MpButton disabled={disabled} onClick={confirm}>提交日期范围</MpButton>
          )}
        />
        <p>已提交：<output>{Array.isArray(panelValue) ? panelValue.join(" ~ ") : ""}</output></p>
      </div>
    </div>
  );
}
