import { useState } from "react";

export default function FanSpeed() {
  const [speed, setSpeed] = useState(20);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [starts, setStarts] = useState(0);
  const [ends, setEnds] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  return <section onKeyDown={event => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key.toLowerCase() === "r") setReadOnly(previous => !previous);
    if (event.key.toLowerCase() === "d") setDisabled(previous => !previous);
  }}>
    <h3>拖动与中断</h3>
    <p>拖动时按 R 切换只读，或按 D 切换禁用。可用复选框恢复编辑。</p>
    <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>只读</MpCheckbox>
    <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>禁用</MpCheckbox>
    <MpSlider aria-label="风扇转速" value={speed} step={5} readOnly={readOnly} disabled={disabled}
      trackHeight={8} thumbSize={28} activeColor="#366c98" showTooltip={false}
      renderButton={({ currentValue }) => <span style={{ display: "grid", placeItems: "center",
        width: 28, height: 28, border: "1px solid currentColor", borderRadius: "50%", background: "Canvas" }}>
        {currentValue}
      </span>}
      onValueChange={next => { if (typeof next === "number") setSpeed(next); }}
      onStart={() => setStarts(previous => previous + 1)}
      onEnd={next => {
        setEnds(previous => previous + 1);
        if (typeof next === "number") setLast(next);
      }} />
    <p>开始次数： {starts} · 结束次数： {ends} · 最后结束值： {last ?? "无"}</p>
  </section>;
}
