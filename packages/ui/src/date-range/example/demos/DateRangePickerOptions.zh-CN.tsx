import { useState } from "react";

export default function DateRangePickerOptions() {
  const [mode, setMode] = useState("week");
  const [committed, setCommitted] = useState("");
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return <section>
    <label>面板配置
      <select value={mode} onChange={event => { setMode(event.target.value); setCommitted(""); }}>
        <option value="week">周</option>
        <option value="month">月</option>
        <option value="year">年</option>
        <option value="quarter">季度</option>
        <option value="time">带时间</option>
        <option value="limits">日期限制</option>
        <option value="locked">锁定开始日期</option>
        <option value="readonly">只读</option>
        <option value="compact">窄屏面板</option>
        <option value="shortcuts">快捷项与日历视口</option>
        <option value="current">当前日期与确认</option>
        <option value="clock">内嵌时间配置</option>
        <option value="footer">自定义面板底部</option>
        <option value="wheels">滚轮面板</option>
      </select>
    </label>
    {mode === "compact" && <div style={{ width: 320, maxWidth: "100%" }}><MpDateRangePicker showTime defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} onValueChange={record} /></div>}
    {mode === "shortcuts" && <MpDateRangePicker defaultPickerValue="2026-12-01" previewShortcut shortcuts={[{ label: "交付日", value: ["2026-12-18", "2026-12-22"] }]} onValueChange={record} />}
    {mode === "current" && <MpDateRangePicker showCurrent showNowButton disableConfirm={false} showTime defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} onValueChange={record} />}
    {mode === "clock" && <MpDateRangePicker showTime defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} timeFields={["hour", "minute"]} pickerProps={{ optionCount: 3, optionHeight: 32 }} onValueChange={record} />}
    {mode === "footer" && <MpDateRangePicker renderExtra={() => <p>日期均为本地日期。</p>} onValueChange={record} />}
    {mode === "wheels" && <MpDateRangePicker presentation="picker" defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} showTime onValueChange={record} />}

    {mode === "week" && <MpDateRangePicker type="week" defaultValue={["2026-12-04", "2026-12-11"]}
      onValueChange={record} />}
    {mode === "month" && <MpDateRangePicker type="month" defaultValue={["2026-01", "2026-06"]}
      onValueChange={record} />}
    {mode === "year" && <MpDateRangePicker type="year" defaultValue={["2024", "2026"]}
      onValueChange={record} />}
    {mode === "quarter" && <MpDateRangePicker type="quarter" defaultValue={["2026-01", "2026-07"]}
      onValueChange={record} />}
    {mode === "time" && <MpDateRangePicker showTime disableConfirm={false} defaultValue={["2026-12-02 09:30:00", "2026-12-05 18:00:00"]}
      onValueChange={record} />}
    {mode === "limits" && <MpDateRangePicker min="2026-12-01" max="2026-12-31" disabledDate={date => date.getDate() % 2 === 0} defaultValue={["2026-12-03", "2026-12-11"]}
      onValueChange={record} />}

    {mode === "readonly" && <MpDateRangePicker readonly defaultValue={["2026-09-10", "2026-09-15"]}
      onValueChange={record} />}
    {mode === "locked" ? <EndpointLocks /> : <output>已提交值 · {committed}</output>}
  </section>;
}

function EndpointLocks() {
  const [value, setValue] = useState(["2026-09-10", "2026-09-15"]);
  const [lockStart, setLockStart] = useState(true);
  const [lockEnd, setLockEnd] = useState(false);
  const [selections, setSelections] = useState(0);
  const [confirmations, setConfirmations] = useState(0);
  return <section>
    <MpCheckbox checked={lockStart} onValueChange={v => setLockStart(v === true)}>锁定开始日期</MpCheckbox>
    <MpCheckbox checked={lockEnd} onValueChange={v => setLockEnd(v === true)}>锁定结束日期</MpCheckbox>
    <MpButton variant="outline" onClick={() => setValue(["2026-09-18", "2026-09-22"])}>外部替换日期</MpButton>
    <MpDateRangePicker value={value} rangeGrouping="endpoint" disabled={[lockStart, lockEnd]}
      shortcuts={[
        {label: "延长结束日期", value: [value[0], "2026-09-26"]},
        {label: "移动起止日期", value: ["2026-09-11", "2026-09-26"]},
      ]}
      disableConfirm={false} onSelect={() => setSelections(n => n + 1)}
      onConfirm={() => setConfirmations(n => n + 1)} onValueChange={next => {
        if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setValue(next);
      }} />
    <output>{value.join(" – ")}</output>
    <p role="status">选择次数 · {selections} / 确认次数 · {confirmations}</p>
  </section>;
}
