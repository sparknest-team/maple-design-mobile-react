import { useState } from "react";

export default function DateTextEntry() {
  const [date, setDate] = useState("2025-01-15");
  const [range, setRange] = useState(["2025-01-15", "2025-01-20"]);
  const [panelOnly, setPanelOnly] = useState(false);

  return <section aria-label="日期文本输入">
    <p>按 DD/MM/YYYY 输入日期，按 Enter 或移开焦点保存。无效或超出范围的日期会恢复为已保存的值。</p>
    <label>
      <input type="checkbox" checked={panelOnly} onChange={event => setPanelOnly(event.currentTarget.checked)} />
      只用日历面板选择
    </label>
    <MpDate aria-label="预约日期" editMode="direct" format="DD/MM/YYYY" valueFormat="YYYY-MM-DD"
      min="2025-01-10" max="2025-01-25" inputEditable={!panelOnly}
      value={date} onValueChange={next => { if (typeof next === "string") setDate(next); }} />
    <p>已保存的预约日期{" "}
      <output aria-label="已保存的预约日期">{date}</output>
    </p>
    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
      <legend>配送日期范围</legend>
      <p>开始日期已锁定，结束日期不能早于开始日期。</p>
      <MpDateRange editMode="direct" placeholder={["开始日期", "结束日期"]}
        format="DD/MM/YYYY" valueFormat="YYYY-MM-DD" disabled={[true, false]} inputEditable={!panelOnly}
        value={range} onValueChange={next => {
          if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setRange(next);
        }} />
      <p>已保存的配送日期范围{" "}
        <output aria-label="已保存的配送日期范围">{range.join(" – ")}</output>
      </p>
    </fieldset>
  </section>;
}
