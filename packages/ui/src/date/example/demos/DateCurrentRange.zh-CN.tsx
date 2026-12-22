import { useState } from "react";

export default function DateCurrentRange() {
  const [today] = useState(() => new globalThis.Date());
  const [selected, setSelected] = useState(() => {
    const yesterday = new globalThis.Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday;
  });
  const [showCurrent, setShowCurrent] = useState(true);
  const [showNowButton, setShowNowButton] = useState(true);
  const [range, setRange] = useState(["2025-01-05 09:00", "2025-01-10 18:00"]);

  return (
    <div>
      <p>今日高亮和选择当前是两个独立功能。</p>
      <MpCheckbox checked={showCurrent} onValueChange={(next) => setShowCurrent(next === true)}>今日高亮</MpCheckbox>
      <MpCheckbox checked={showNowButton} onValueChange={(next) => setShowNowButton(next === true)}>选择当前按钮</MpCheckbox>
      <MpDatePicker
        value={selected}
        valueFormat="Date"
        defaultPickerValue={today}
        showCurrent={showCurrent}
        showNowButton={showNowButton}
        disableConfirm={false}
        onValueChange={(value) => {
          if (value instanceof globalThis.Date) setSelected(value);
        }}
      />
      <p>确认后选中：{String(selected)}</p>
      <p>切换顶部摘要修改起止值；结束早于开始时，底部提示并禁用确认。</p>
      <MpDateRangePicker
        value={range}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        disableConfirm={false}
        onValueChange={(value) => {
          if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setRange(value);
        }}
      />
      <p>确认后范围：{JSON.stringify(range)}</p>
    </div>
  );
}
