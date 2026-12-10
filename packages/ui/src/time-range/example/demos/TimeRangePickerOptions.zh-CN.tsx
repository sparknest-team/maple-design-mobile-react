import { useState } from "react";

const options = [
  { label: "小时和分钟", value: "minutes" },
  { label: "显示秒", value: "seconds" },
  { label: "独立步长", value: "step" },
  { label: "只读", value: "readonly" },
  { label: "选择后立即提交", value: "immediate" },
  { label: "时间上下限与禁用选项", value: "limits" },
  { label: "十二小时制", value: "meridiem" },
  { label: "次日结束", value: "overnight" },
  { label: "自定义操作栏", value: "actions" },
  { label: "草稿与确认", value: "confirmation" },
];

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

function Confirmation() {
  const [time, setTime] = useState(["09:30", "18:00"]);
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>选择后立即提交</MpCheckbox>
      <MpCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>隐藏禁用小时（00–07）</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>只读</MpCheckbox>
      <MpButton variant="outline" onClick={() => setTime(["11:00", "20:00"])}>外部更新为 11:00 – 20:00</MpButton>
      <MpTimeRangePicker
        value={time}
        format="HH:mm"
        onValueChange={setTime}
        disabledHours={disabledHours}
        hideDisabledOptions={hideDisabled}
        readOnly={readOnly}
        disableConfirm={immediate}
        onConfirm={() => setConfirmations(count => count + 1)}
        renderExtra={() => (immediate ? null : <p style={{ margin: 0 }}>选择时间后，点击确认保存。</p>)}
      />
      <output>已提交时间 · {time.join(" – ")}</output>
      <output>确认次数 · {confirmations}</output>
    </MpSpace>
  );
}

export default function TimeRangePickerOptions() {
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
      {mode === "minutes" && <MpTimeRangePicker format="HH:mm" defaultValue={["09:00", "18:00"]} onValueChange={record} />}
      {mode === "seconds" && <MpTimeRangePicker format="HH:mm:ss" defaultValue={["09:10:20", "18:30:40"]} onValueChange={record} />}
      {mode === "step" && <MpTimeRangePicker step={{ hour: 2, minute: 5, second: 10 }} defaultValue={["10:00:00", "18:00:00"]} onValueChange={record} />}
      {mode === "readonly" && <MpTimeRangePicker readOnly format="HH:mm" defaultValue={["07:10", "18:00"]} onValueChange={record} />}
      {mode === "immediate" && <MpTimeRangePicker disableConfirm defaultValue={["09:00:00", "18:00:00"]} onValueChange={record} />}
      {mode === "limits" && (
        <MpTimeRangePicker
          format="HH:mm:ss"
          min="10:30:38"
          max="18:40:22"
          defaultValue={["10:30:40", "18:40:22"]}
          disabledHours={() => Array.from({ length: 12 }, (_, index) => index * 2 + 1)}
          disabledMinutes={hour => (hour === 10 ? [0, 15, 45] : [])}
          disabledSeconds={(hour, minute) => (hour === 10 && minute === 30 ? [41, 43, 45] : [])}
          onValueChange={record}
        />
      )}
      {mode === "meridiem" && <MpTimeRangePicker use12Hours format="hh:mm:ss A" defaultValue={["09:00:00 AM", "06:00:00 PM"]} onValueChange={record} />}
      {mode === "overnight" && <MpTimeRangePicker showNextDay defaultValue={["22:00:00", "06:00:00"]} onValueChange={record} />}
      {mode === "actions" && (
        <MpTimeRangePicker
          format="HH:mm"
          defaultValue={["17:36", "19:00"]}
          renderActions={({ confirm, canConfirm, selectNow, nowDisabled }) => (
            <>
              <MpButton variant="text" disabled={nowDisabled} onClick={selectNow}>此刻</MpButton>
              <MpButton status="primary" variant="text" disabled={!canConfirm} onClick={confirm}>确认</MpButton>
            </>
          )}
          onValueChange={record}
        />
      )}
      {mode === "confirmation" ? <Confirmation /> : <output>已提交值 · {committed}</output>}
    </MpSpace>
  );
}
