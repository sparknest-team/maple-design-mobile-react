import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [week, setWeek] = useState<0 | 1 | 6>(1);
  const [presentation, setPresentation] = useState<"picker" | "calendar">("calendar");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>仅允许选择 2025 年 2 月；移除限制不会改变已有选中值。</p>
      <MpButton onClick={() => setLimited(prev => !prev)}>
        {limited ? "移除日期限制" : "恢复日期限制"}
      </MpButton>
      <p>根 presentation / panelType 选择展示模式；datePickerProps 只配置面板细节，不传嵌套 presentation。</p>
      <MpSpace>
        <MpButton variant={presentation === "picker" ? "tonal" : "outline"} onClick={() => setPresentation("picker")}>
          滚轮
        </MpButton>
        <MpButton variant={presentation === "calendar" ? "tonal" : "outline"} onClick={() => setPresentation("calendar")}>
          日历
        </MpButton>
      </MpSpace>
      <p>切换周起始日时，表头与日期列一起更新，不改变选中值。</p>
      <MpSpace wrap>
        <MpButton variant={week === 0 ? "tonal" : "outline"} onClick={() => setWeek(0)}>周日起始</MpButton>
        <MpButton variant={week === 1 ? "tonal" : "outline"} onClick={() => setWeek(1)}>周一起始</MpButton>
        <MpButton variant={week === 6 ? "tonal" : "outline"} onClick={() => setWeek(6)}>周六起始</MpButton>
      </MpSpace>
      <div>
        <p>字段：管理输入与浮层；面板参数放在 datePickerProps。</p>
        <MpDate
          editMode="popup"
          aria-label="预约日期"
          value={fieldValue}
          onValueChange={setFieldValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          panelType={presentation}
          datePickerProps={{ dayStartOfWeek: week }}
          placeholder="选择日期"
        />
      </div>
      <div>
        <p>纯面板：直接嵌入页面，不使用 open / popupContainer。</p>
        <MpDatePicker
          value={panelValue}
          onValueChange={setPanelValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          presentation={presentation}
          dayStartOfWeek={week}
          disableConfirm={false}
        />
        <p>已提交：<output>{String(panelValue ?? "")}</output></p>
      </div>
    </div>
  );
}
