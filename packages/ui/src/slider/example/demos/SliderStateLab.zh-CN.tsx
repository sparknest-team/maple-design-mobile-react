import { useRef, useState } from "react";
import type { SliderInstance, SliderModelValue } from "@maple-design/ui-react/slider";

export default function SliderStateLab() {
  const slider = useRef<SliderInstance>(null);
  const [score, setScore] = useState<SliderModelValue>([25, 75]);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [reading, setReading] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [deferred, setDeferred] = useState(false);
  const [reject, setReject] = useState(false);
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>禁用</MpCheckbox>
        <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>只读</MpCheckbox>
        <MpCheckbox checked={reading} onValueChange={next => setReading(next === true)}>阅读态</MpCheckbox>
        <MpCheckbox checked={invalid} onValueChange={next => setInvalid(next === true)}>错误样式</MpCheckbox>
        <MpCheckbox checked={deferred} onValueChange={next => setDeferred(next === true)}>弹层编辑</MpCheckbox>
        <MpCheckbox checked={reject} onValueChange={next => setReject(next === true)}>拒绝保存</MpCheckbox>
      </div>
      <MpButton onClick={() => slider.current?.focus(1)}>聚焦上限</MpButton>
      <MpSlider ref={slider} range showInput step={5} ariaLabel={["最低评分", "最高评分"]}
        value={score} onValueChange={setScore} disabled={disabled} readOnly={readOnly} readPretty={reading}
        status={invalid ? "danger" : undefined} editMode={deferred ? "popup" : "direct"} beforeCommit={() => !reject}
        clearable emptyValue={null} emptyText="未设置" />
      <output aria-live="polite">已保存范围: {score === null ? "—" : String(score)}</output>
    </div>
  );
}
