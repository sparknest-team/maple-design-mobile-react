import { useState } from "react";
import type { DateCalendarInteractiveMode } from "@maple-design/ui-react/date";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const presets = [
  ["跨月范围", "America/New_York", "2026-10-31T14:30:00Z", "2026-11-02T15:00:00Z"],
  ["春季跳时", "America/New_York", "2026-03-08T06:30:00Z", "2026-03-08T07:30:00Z"],
  ["秋季第二次 01:30", "America/New_York", "2026-11-01T06:30:00Z", "2026-11-01T07:30:00Z"],
  ["半小时夏令时", "Australia/Lord_Howe", "2026-10-03T15:00:00Z", "2026-10-03T16:00:00Z"],
] as const;

export default function DateRangeZonedField() {
  const [zone, setZone] = useState<string>(presets[0][1]);
  const [mode, setMode] = useState<DateCalendarInteractiveMode>("page");
  const [lock, setLock] = useState<"none" | "start" | "end" | "both">("none");
  const [range, setRange] = useState<CalendarSelection>(() => [Date.parse(presets[0][2]), Date.parse(presets[0][3])]);
  const [days, setDays] = useState<CalendarSelection>(["2026-10-01", "2026-10-03"]);

  const locked = [lock === "start" || lock === "both", lock === "end" || lock === "both"];
  const description = Array.isArray(range)
    ? range
        .map(value => {
          if (typeof value !== "number") return String(value ?? "");
          const date = new Date(value);
          return `${date.toISOString()} · ${new Intl.DateTimeFormat("zh-CN", {
            timeZone: zone,
            dateStyle: "short",
            timeStyle: "long",
          }).format(date)}`;
        })
        .join(" → ")
    : "";

  return (
    <MpSpace direction="column" align="stretch" size="lg" style={{ width: "100%" }}>
      <p style={{ margin: 0, lineHeight: 1.6 }}>原有日期范围：检查整月日历和底部确认区，面板不应被限制为半屏。</p>
      <MpDateRange
        value={days}
        onValueChange={setDays}
        aria-label="普通日期范围"
        interactiveMode={mode}
        timeZone={zone}
        disabled={locked}
        inputEditable={false}
        editMode="direct"
      />
      <output style={{ overflowWrap: "anywhere" }}>{JSON.stringify(days)}</output>
      <MpFormItem layout="vertical" size="sm" label="范围时区">
        <MpRadioGroup
          aria-label="范围时区"
          variant="enclosed"
          size="sm"
          options={["Asia/Shanghai", "America/New_York", "UTC", "Australia/Lord_Howe"]}
          value={zone}
          onValueChange={next => {
            if (typeof next === "string") setZone(next);
          }}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="范围日历模式">
        <MpRadioGroup
          aria-label="范围日历模式"
          variant="enclosed"
          size="sm"
          options={[
            { label: "翻页", value: "page" },
            { label: "多月虚拟滚动", value: "scroll" },
            { label: "单行周日历", value: "line" },
          ]}
          value={mode}
          onValueChange={next => {
            if (next === "page" || next === "scroll" || next === "line") setMode(next);
          }}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="范围锁定">
        <MpRadioGroup
          aria-label="范围锁定"
          variant="enclosed"
          size="sm"
          options={[
            { label: "两端可编辑", value: "none" },
            { label: "锁定开始", value: "start" },
            { label: "锁定结束", value: "end" },
            { label: "两端锁定", value: "both" },
          ]}
          value={lock}
          onValueChange={next => {
            if (next === "none" || next === "start" || next === "end" || next === "both") setLock(next);
          }}
        />
      </MpFormItem>
      <output>当前模式：{mode} · {zone} · {lock}</output>
      <p style={{ margin: 0, lineHeight: 1.6 }}>模式、时区和锁定设置同时作用于本例两种范围。点击日期字段即可展开日历。</p>
      <MpSpace wrap>
        {presets.map(([label, presetZone, startIso, endIso]) => (
          <MpButton
            key={startIso}
            size="sm"
            onClick={() => {
              setZone(presetZone);
              setRange([Date.parse(startIso), Date.parse(endIso)]);
            }}
          >
            {label}
          </MpButton>
        ))}
      </MpSpace>
      <p style={{ margin: 0, lineHeight: 1.6 }}>
        面板保留顶部起止日期摘要，下方摘要显示当前编辑端点；每次打开默认编辑开始端并定位开始日期（开始端锁定时编辑结束端）。锁定端不允许修改，确认保存，取消保留原值。
      </p>
      <MpSpace wrap>
        <MpButton size="sm" onClick={() => setDays(["2026-08-01", "2026-08-03"])}>六行月份</MpButton>
        <MpButton size="sm" onClick={() => setDays(["2026-10-01", "2026-10-03"])}>截图月份</MpButton>
      </MpSpace>
      <MpDateRange
        value={range}
        onValueChange={setRange}
        aria-label="跨时区行程"
        valueFormat="timestamp"
        showTime
        timeZone={zone}
        interactiveMode={mode}
        disabled={locked}
        inputEditable={false}
        editMode="direct"
        min="2000-01-01 00:00:00"
        max="2100-12-31 23:59:59"
      />
      <output style={{ overflowWrap: "anywhere" }}>{description}</output>
    </MpSpace>
  );
}
