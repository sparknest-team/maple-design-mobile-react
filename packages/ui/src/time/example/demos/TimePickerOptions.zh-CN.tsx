import { useState } from "react";

const options = [
  { label: "小时和分钟", value: "minutes" },
  { label: "显示秒", value: "seconds" },
  { label: "独立步长", value: "step" },
  { label: "只读", value: "readonly" },
  { label: "选择后立即提交", value: "immediate" },
  { label: "时间上下限与禁用选项", value: "limits" },
  { label: "十二小时制", value: "meridiem" },
  { label: "自定义操作栏", value: "actions" },
];

export default function TimePickerOptions() {
  const [mode, setMode] = useState("minutes");
  const [committed, setCommitted] = useState("");
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpFormItem layout="vertical" size="sm" label="面板配置">
        <MpSelect
          value={mode}
          clearable={false}
          options={options}
          aria-label="面板配置"
          onValueChange={next => {
            setMode(String(next ?? "minutes"));
            setCommitted("");
          }}
        />
      </MpFormItem>
      {mode === "minutes" && <MpTimePicker format="HH:mm" defaultValue="09:00" onValueChange={record} />}
      {mode === "seconds" && <MpTimePicker format="HH:mm:ss" defaultValue="09:10:20" onValueChange={record} />}
      {mode === "step" && <MpTimePicker step={{ hour: 2, minute: 5, second: 10 }} defaultValue="10:00:00" onValueChange={record} />}
      {mode === "readonly" && <MpTimePicker readOnly format="HH:mm" defaultValue="07:10" onValueChange={record} />}
      {mode === "immediate" && <MpTimePicker disableConfirm defaultValue="09:00:00" onValueChange={record} />}
      {mode === "limits" && (
        <MpTimePicker
          format="HH:mm:ss"
          min="10:30:38"
          max="18:40:22"
          defaultValue="10:30:40"
          disabledHours={() => Array.from({ length: 12 }, (_, index) => index * 2 + 1)}
          disabledMinutes={hour => (hour === 10 ? [0, 15, 45] : [])}
          disabledSeconds={(hour, minute) => (hour === 10 && minute === 30 ? [41, 43, 45] : [])}
          onValueChange={record}
        />
      )}
      {mode === "meridiem" && <MpTimePicker use12Hours format="hh:mm:ss A" defaultValue="09:00:00 AM" onValueChange={record} />}
      {mode === "actions" && (
        <MpTimePicker
          format="HH:mm"
          defaultValue="17:36"
          renderActions={({ confirm, canConfirm, selectNow, nowDisabled }) => (
            <>
              <MpButton variant="text" disabled={nowDisabled} onClick={selectNow}>此刻</MpButton>
              <MpButton status="primary" variant="text" disabled={!canConfirm} onClick={confirm}>确认</MpButton>
            </>
          )}
          onValueChange={record}
        />
      )}
      <output>已提交值 · {committed}</output>
    </MpSpace>
  );
}
