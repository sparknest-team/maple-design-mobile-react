import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function DatePickerOptions() {
  const [mode, setMode] = useState("week");
  const [committed, setCommitted] = useState("");
  const [viewport, setViewport] = useState("2026-12-31");
  const [scrollMonth, setScrollMonth] = useState("2027-01-01");
  const [acceptScroll, setAcceptScroll] = useState(true);
  const [readonly, setReadonly] = useState(false);
  const [abbreviation, setAbbreviation] = useState(true);
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return <MpLocaleProvider tag="section" locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <label>面板配置
      <select value={mode} onChange={event => { setMode(event.target.value); setCommitted(""); }}>
        <option value="week">周</option>
        <option value="scroll">滚动月份</option>
        <option value="line">受控周日历</option>
        <option value="month">月</option>
        <option value="year">年</option>
        <option value="quarter">季度</option>
        <option value="time">带时间</option>
        <option value="limits">日期限制</option>
        <option value="multiple">多选</option>
        <option value="compact">窄屏面板</option>
        <option value="shortcuts">快捷项与日历视口</option>
        <option value="current">当前日期与确认</option>
        <option value="clock">内嵌时间配置</option>
        <option value="footer">自定义面板底部</option>
        <option value="monthLabels">月份缩写</option>
        <option value="wheels">滚轮面板</option>
        <option value="range">选择范围</option>
      </select>
    </label>
    {mode === "scroll" && <>
      <label><input type="checkbox" checked={acceptScroll} onChange={event => setAcceptScroll(event.target.checked)} /> 接受月份变更</label>
      <MpDatePicker interactiveMode="scroll" pickerValue={scrollMonth} min="2026-01-01" max="2028-12-31"
        defaultValue="2027-01-03" onValueChange={record}
        onPickerValueChange={value => { if (acceptScroll && typeof value === "string") setScrollMonth(value); }} />
      <p>当前月份 · {scrollMonth.slice(0, 7)}</p>
    </>}
    {mode === "line" && <>
      <label><input type="checkbox" checked={readonly} onChange={event => setReadonly(event.target.checked)} /> 只读</label>
      <MpDatePicker interactiveMode="line" dayStartOfWeek={1} min="2026-12-27" max="2027-01-05"
        defaultValue="2026-12-31" readonly={readonly} pickerValue={viewport}
        onPickerValueChange={value => { if (typeof value === "string") setViewport(value); }} onValueChange={record} />
      <p>当前视口 · {viewport}</p>
    </>}
    {mode === "compact" && <div style={{ width: 320, maxWidth: "100%" }}><MpDatePicker showTime defaultValue="2026-12-04 09:00:00" onValueChange={record} /></div>}
    {mode === "shortcuts" && <MpDatePicker defaultPickerValue="2026-12-01" previewShortcut shortcuts={[{ label: "交付日", value: "2026-12-18" }]} onValueChange={record} />}
    {mode === "current" && <MpDatePicker showCurrent showNowButton disableConfirm={false} showTime defaultValue="2026-12-04 09:00:00" onValueChange={record} />}
    {mode === "clock" && <MpDatePicker showTime defaultValue="2026-12-04 09:00:00" timeFields={["hour", "minute"]} pickerProps={{ optionCount: 3, optionHeight: 32 }} onValueChange={record} />}
    {mode === "footer" && <MpDatePicker renderExtra={() => <p>日期均为本地日期。</p>} onValueChange={record} />}
    {mode === "monthLabels" && <><label><input type="checkbox" checked={abbreviation} onChange={event => setAbbreviation(event.target.checked)} /> 显示缩写</label>
      <MpDatePicker type="month" defaultPickerValue="2026-01" abbreviation={abbreviation} onValueChange={record} /></>}
    {mode === "wheels" && <MpDatePicker presentation="picker" defaultValue="2026-12-04 09:00:00" showTime onValueChange={record} />}
    {mode === "range" && <MpDatePicker range defaultValue={["2026-12-04", "2026-12-12"]} onValueChange={record} />}

    {mode === "week" && <MpDatePicker type="week" defaultValue="2026-12-04"
      onValueChange={record} />}
    {mode === "month" && <MpDatePicker type="month" defaultValue="2026-01"
      onValueChange={record} />}
    {mode === "year" && <MpDatePicker type="year" defaultValue="2024"
      onValueChange={record} />}
    {mode === "quarter" && <MpDatePicker type="quarter" defaultValue="2026-01"
      onValueChange={record} />}
    {mode === "time" && <MpDatePicker showTime disableConfirm={false} defaultValue="2026-12-02 09:30:00"
      onValueChange={record} />}
    {mode === "limits" && <MpDatePicker min="2026-12-01" max="2026-12-31" disabledDate={date => date.getDate() % 2 === 0} defaultValue="2026-12-03"
      onValueChange={record} />}
    {mode === "multiple" && <MpDatePicker multiple defaultValue={["2026-12-03", "2026-12-11"]}
      onValueChange={record} />}
    <output>已提交值 · {committed}</output>
  </MpLocaleProvider>;
}
