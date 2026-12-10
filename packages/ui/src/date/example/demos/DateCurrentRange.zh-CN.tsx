import { useState } from "react";

export default function DateCurrentRange() {
  const [today] = useState(() => new globalThis.Date());
  const [selected, setSelected] = useState(() => {
    const yesterday = new globalThis.Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday;
  });
  const [showCurrent, setShowCurrent] = useState(true);
  const [showNow, setShowNow] = useState(true);
  const [draft, setDraft] = useState(["2026-12-02 09:00", "2026-12-05 18:00"]);
  const [saved, setSaved] = useState(draft);

  return <section aria-label="今日标记与范围选择">
    <section aria-label="今日标记">
      <label>
        <input type="checkbox" checked={showCurrent} onChange={event => setShowCurrent(event.currentTarget.checked)} />
        标记今天
      </label>{" "}
      <label>
        <input type="checkbox" checked={showNow} onChange={event => setShowNow(event.currentTarget.checked)} />
        显示此刻按钮
      </label>
      <MpDatePicker value={selected} defaultPickerValue={today} valueFormat="Date"
        showCurrent={showCurrent} showNowButton={showNow} disableConfirm={false} presentation="calendar"
        onValueChange={value => { if (value instanceof globalThis.Date) setSelected(value); }} />
      <output aria-label="已保存日期">{selected.toLocaleDateString("zh-CN")}</output>
    </section>
    <section aria-label="范围草稿">
      <p>切换端点分别编辑。结束早于开始时，确认按钮会禁用。</p>
      <MpDateRangePicker value={saved} showTime rangeGrouping="endpoint" presentation="calendarPicker" timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm" valueFormat="YYYY-MM-DD HH:mm" disableConfirm={false}
        onSelect={value => { if (Array.isArray(value)) setDraft(value.map(part => String(part ?? "—"))); }}
        onValueChange={value => {
          if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setSaved(value);
        }} />
      <p>草稿 <output aria-label="日期范围草稿">{draft.join(" – ")}</output></p>
      <p>已保存 <output aria-label="已保存日期范围">{saved.join(" – ")}</output></p>
    </section>
  </section>;
}
