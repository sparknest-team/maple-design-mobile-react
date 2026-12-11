import { useState } from "react";

type TimeValue = string | number | Date | undefined;

export default function IndependentTimeFields() {
  const [lastEvent, setLastEvent] = useState("—");
  const [readOnly, setReadOnly] = useState(false);
  const [start, setStart] = useState<TimeValue | null>("09:00:00");
  const [end, setEnd] = useState<TimeValue | null>("18:00:00");
  const [range, setRange] = useState<TimeValue[] | null | undefined>(["09:00:00", "18:00:00"]);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%", maxWidth: 360 }}>
      <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>
        只读字段仍可聚焦，但不能展开修改
      </MpCheckbox>
      <MpInput aria-label="订单备注" placeholder="在这里按 Enter，不会打开时间面板" />
      <small aria-live="polite">{lastEvent}</small>
      <p style={{ margin: 0 }}>依次打开、取消各个字段，检查每个字段的草稿互不影响。</p>
      <MpTime
        editMode="direct"
        readOnly={readOnly}
        format="HH:mm:ss"
        aria-label="班次开始时间"
        placeholder="开始时间"
        value={start}
        onValueChange={setStart}
        onFocus={() => setLastEvent("start: focus")}
        onBlur={() => setLastEvent("start: blur")}
      />
      <MpTime
        editMode="direct"
        readOnly={readOnly}
        format="HH:mm:ss"
        aria-label="班次结束时间"
        placeholder="结束时间"
        value={end}
        onValueChange={setEnd}
        onFocus={() => setLastEvent("end: focus")}
        onBlur={() => setLastEvent("end: blur")}
      />
      <MpTimeRange
        editMode="direct"
        readOnly={readOnly}
        format="HH:mm:ss"
        placeholder={["配送起点", "配送终点"]}
        value={range}
        onValueChange={setRange}
        onFocus={() => setLastEvent("range: focus")}
        onBlur={() => setLastEvent("range: blur")}
      />
      <div aria-live="polite">
        <div>已保存开始时间 <output aria-label="已保存开始时间">{String(start ?? "—")}</output></div>
        <div>已保存结束时间 <output aria-label="已保存结束时间">{String(end ?? "—")}</output></div>
        <div>已保存配送时间段 <output aria-label="已保存配送时间段">{range?.length ? range.join(" – ") : "—"}</output></div>
      </div>
    </MpSpace>
  );
}
