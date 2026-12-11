import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimeRangePanelDemo() {
  const [value, setValue] = useState(["09:30", "18:00"]);
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>跳过确认，选择即提交</MpCheckbox>
      <MpCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>隐藏禁用小时（00–07）</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>只读（草稿不可提交）</MpCheckbox>
      <MpButton variant="outline" onClick={() => setValue(["11:00", "20:00"])}>外部替换模型</MpButton>
      <MpTimeRangePicker
        value={value}
        format="HH:mm"
        onValueChange={setValue}
        disableConfirm={immediate}
        readOnly={readOnly}
        hideDisabledOptions={hideDisabled}
        disabledHours={disabledHours}
        onConfirm={() => setConfirmations(count => count + 1)}
        renderExtra={() => <p style={{ margin: 0 }}>双组滚轮共用一份草稿，确认后统一提交。</p>}
      />
      <span>有效确认次数: {confirmations}</span>
      <span>已提交值: {JSON.stringify(value)}</span>
      <p style={{ margin: 0 }}>默认选择只修改草稿，点击确认后上方的已提交值才会更新。</p>
    </MpSpace>
  );
}
