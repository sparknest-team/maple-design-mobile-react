import { useState } from "react";
import type { DateInteractiveMode } from "@maple-design/ui-react/date";

const presets = [
  ["纽约春季跳时", "America/New_York", "2026-03-08T06:30:00Z"],
  ["纽约第一次 01:30", "America/New_York", "2026-11-01T05:30:00Z"],
  ["纽约第二次 01:30", "America/New_York", "2026-11-01T06:30:00Z"],
  ["豪勋爵岛半小时切换", "Australia/Lord_Howe", "2026-10-03T15:00:00Z"],
] as const;

export default function DateTimeZoneViews() {
  const [zone, setZone] = useState<string>(presets[0][1]);
  const [mode, setMode] = useState<DateInteractiveMode>("scroll");
  const [instant, setInstant] = useState<number | undefined>(() => Date.parse(presets[0][2]));
  const [civil, setCivil] = useState("2026-03-08 01:30:00");

  const description = instant == null
    ? "空"
    : `${new globalThis.Date(instant).toISOString()} · ${new Intl.DateTimeFormat("zh-CN", {
        timeZone: zone,
        dateStyle: "short",
        timeStyle: "long",
        hourCycle: "h23",
      }).format(new globalThis.Date(instant))}`;

  return (
    <MpSpace direction="column" align="stretch" size="lg" style={{ width: "100%" }}>
      <MpFormItem layout="vertical" size="sm" label="示例时区">
        <MpRadioGroup
          aria-label="示例时区"
          options={["Asia/Shanghai", "America/New_York", "UTC", "Australia/Lord_Howe"]}
          variant="enclosed"
          size="sm"
          value={zone}
          onValueChange={(next) => {
            if (typeof next === "string") setZone(next);
          }}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="示例日历模式">
        <MpRadioGroup
          aria-label="示例日历模式"
          options={[
            { label: "翻页", value: "page" },
            { label: "多月虚拟滚动", value: "scroll" },
            { label: "单行周日历", value: "line" },
          ]}
          variant="enclosed"
          size="sm"
          value={mode}
          onValueChange={(next) => {
            if (next === "page" || next === "scroll" || next === "line") setMode(next);
          }}
        />
      </MpFormItem>
      <MpSpace wrap>
        {presets.map((item) => (
          <MpButton
            key={item[2]}
            onClick={() => {
              setZone(item[1]);
              setInstant(Date.parse(item[2]));
            }}
          >
            {item[0]}
          </MpButton>
        ))}
      </MpSpace>
      <output data-result="mode" style={{ overflowWrap: "anywhere" }}>
        当前模式：{mode} · {zone}
      </output>
      <p style={{ margin: 0, lineHeight: 1.6 }}>时间戳：切换时区只改变显示。选择后确认才保存；取消保留原值。</p>
      <MpDate
        aria-label="时区预约"
        value={instant}
        onValueChange={(next) => setInstant(typeof next === "number" ? next : undefined)}
        valueFormat="timestamp"
        showTime
        timeZone={zone}
        interactiveMode={mode}
        inputEditable={false}
        editMode="direct"
        min="2000-01-01 00:00:00"
        max="2100-12-31 23:59:59"
      />
      <output data-result="instant" style={{ overflowWrap: "anywhere" }}>{description}</output>
      <p style={{ margin: 0, lineHeight: 1.6 }}>
        当地时间字符串：在纽约输入 2026-03-08 02:30:00（不存在）应被拒绝；秋季重复时间默认取第一次。
      </p>
      <MpDate
        aria-label="当地时间字符串"
        value={civil}
        onValueChange={(next) => setCivil(typeof next === "string" ? next : "")}
        showTime
        timeZone={zone}
        interactiveMode={mode}
        editMode="direct"
      />
      <output data-result="civil" style={{ overflowWrap: "anywhere" }}>{civil}</output>
    </MpSpace>
  );
}
