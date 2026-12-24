import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [week, setWeek] = useState<0 | 1 | 6>(1);
  const [mode, setMode] = useState<"picker" | "scroll" | "page">("scroll");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>仅允许选择 2025 年 2 月；移除限制不会改变已有选中值。</p>
      <MpButton onClick={() => setLimited(prev => !prev)}>
        {limited ? "移除日期限制" : "恢复日期限制"}
      </MpButton>
      <p>根 interactiveMode 选择面板交互模式；datePickerProps 只配置面板细节，不传嵌套 interactiveMode。</p>
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="交互模式"
        value={mode}
        options={[
          { label: "滚轮", value: "picker" },
          { label: "滚动日历", value: "scroll" },
          { label: "翻页日历", value: "page" },
        ]}
        onValueChange={next => {
          if (next === "picker" || next === "scroll" || next === "page") setMode(next);
        }}
      />
      <p>切换周起始日时，表头与日期列一起更新，不改变选中值。</p>
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="周起始日"
        value={week}
        options={[
          { label: "周日起始", value: 0 },
          { label: "周一起始", value: 1 },
          { label: "周六起始", value: 6 },
        ]}
        onValueChange={next => {
          if (next === 0 || next === 1 || next === 6) setWeek(next);
        }}
      />
      <div>
        <p>字段：管理输入与浮层；面板参数放在 datePickerProps。</p>
        <MpDate
          editMode="popup"
          aria-label="选择日期"
          value={fieldValue}
          onValueChange={setFieldValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          interactiveMode={mode}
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
          interactiveMode={mode}
          dayStartOfWeek={week}
          disableConfirm={false}
        />
        <p>已提交：{String(panelValue ?? "")}</p>
      </div>
    </div>
  );
}
