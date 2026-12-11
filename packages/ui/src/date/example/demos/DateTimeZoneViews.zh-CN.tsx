import { useState } from "react";

const presets = [
  { label: "纽约春季跳时", zone: "America/New_York", iso: "2026-03-08T06:30:00Z" },
  { label: "纽约第一次 01:30", zone: "America/New_York", iso: "2026-11-01T05:30:00Z" },
  { label: "纽约第二次 01:30", zone: "America/New_York", iso: "2026-11-01T06:30:00Z" },
  { label: "豪勋爵岛半小时切换", zone: "Australia/Lord_Howe", iso: "2026-10-03T15:00:00Z" },
];
const zones = ["America/New_York", "Asia/Shanghai", "UTC", "Australia/Lord_Howe"];
const format = "YYYY-MM-DD HH:mm:ss";

const views = [
  { value: "page", label: "按月翻页" },
  { value: "scroll", label: "虚拟月份" },
  { value: "line", label: "单周横排" },
] as const;
type CalendarView = (typeof views)[number]["value"];

export default function DateTimeZoneViews() {
  const [zone, setZone] = useState(presets[0].zone);
  const [instant, setInstant] = useState(() => Date.parse(presets[0].iso));
  const [civil, setCivil] = useState("2026-03-08 01:30:00");
  const [view, setView] = useState<CalendarView>("page");
  const displayTime = new Intl.DateTimeFormat("zh-CN", {
    timeZone: zone,
    dateStyle: "short",
    timeStyle: "long",
    hourCycle: "h23",
  }).format(instant);

  return <section aria-label="时区与夏令时">
    <p>
      <label>时区{" "}
        <select value={zone} onChange={event => setZone(event.currentTarget.value)}>
          {zones.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
    </p>
    <p>
      <label>日历视图{" "}
        <select value={view} onChange={event => {
          const choice = views.find(item => item.value === event.currentTarget.value);
          if (choice) setView(choice.value);
        }}>
          {views.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
    </p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {presets.map(({ label, zone, iso }) =>
        <MpButton key={iso} size="sm" onClick={() => {
          setZone(zone);
          setInstant(Date.parse(iso));
        }}>{label}</MpButton>
      )}
    </div>
    <p>时间戳代表一个确定的时刻。切换时区会更新展示，已保存的 UTC 时刻保持原值。</p>
    <MpDate aria-label="带时区的预约时间" editMode="direct" inputEditable={false} showTime
      timeZone={zone} format={format} valueFormat="timestamp" interactiveMode={view}
      min="2000-01-01 00:00:00" max="2100-12-31 23:59:59"
      value={instant} onValueChange={next => { if (typeof next === "number") setInstant(next); }} />
    <p>
      <output aria-label="已保存 UTC 时刻">{new Date(instant).toISOString()}</output>{" · "}
      <output aria-label="当地显示时间">{displayTime}</output>
    </p>
    <p>字符串按当地时间解释。选择纽约后，输入 2026-03-08 02:30:00 并按回车。由于夏令时跳过了这个时间，输入框会恢复已保存的值。</p>
    <MpDate aria-label="当地日期和时间" editMode="direct" showTime
      timeZone={zone} format={format} valueFormat={format} interactiveMode={view}
      value={civil} onValueChange={next => { if (typeof next === "string") setCivil(next); }} />
    <p><output aria-label="已保存当地时间">{civil}</output></p>
  </section>;
}
