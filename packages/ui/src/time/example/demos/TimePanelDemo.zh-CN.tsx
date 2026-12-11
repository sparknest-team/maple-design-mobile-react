import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimePanelDemo() {
  const [value, setValue] = useState("09:30");
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>跳过确认，选择即提交</MpCheckbox>
      <MpCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>隐藏禁用小时（00–07）</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>只读（包括确认）</MpCheckbox>
      <MpButton variant="outline" onClick={() => setValue("13:45")}>外部更新为 13:45，覆盖未提交草稿</MpButton>
      <MpTimePicker
        value={value}
        format="HH:mm"
        onValueChange={setValue}
        disabledHours={disabledHours}
        hideDisabledOptions={hideDisabled}
        readOnly={readOnly}
        disableConfirm={immediate}
        onConfirm={() => setConfirmations(count => count + 1)}
        renderExtra={() => <p style={{ margin: 0 }}>附加说明使用同一个 extra 插槽。</p>}
      />
      <span>有效确认次数: {confirmations}</span>
      <span>已提交值: {value}</span>
      <p style={{ margin: 0 }}>默认选择只修改草稿，点击确认后上方的已提交值才会更新。</p>
    </MpSpace>
  );
}
