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
    <h3>Dragging and interruption</h3>
    <p>During a drag, press R to toggle read-only or D to toggle disabled. Use the checkboxes to resume editing.</p>
    <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Read only</MpCheckbox>
    <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disabled</MpCheckbox>
    <MpSlider aria-label="Fan speed" value={speed} step={5} readOnly={readOnly} disabled={disabled}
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
    <p>Starts: {starts} · Ends: {ends} · Last end value: {last ?? "None"}</p>
  </section>;
}
