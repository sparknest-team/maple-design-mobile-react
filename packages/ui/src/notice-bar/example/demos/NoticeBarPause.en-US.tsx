import { useState } from "react";

const messages = [
  "Deliveries may be delayed by one hour today.",
  "Deliveries may be delayed by one hour today. Check your delivery status before visiting the pickup point.",
];

export default function PauseDispatchNotice() {
  const [paused, setPaused] = useState(true);
  const [long, setLong] = useState(false);
  const [speed, setSpeed] = useState("120 px/s");
  const [cycles, setCycles] = useState(0);
  return <>
    <label>Scroll speed
      <select value={speed} onChange={event => setSpeed(event.target.value)}>
        <option value="120 px/s">120 px/s</option>
        <option value="240 px/s">240 px/s</option>
      </select>
    </label>
    <label>
      <input type="checkbox" checked={long} onChange={event => setLong(event.target.checked)} />
      Show detailed message
    </label>
    <MpNoticeBar text={messages[long ? 1 : 0]} scrollable paused={paused} speed={speed} delay="-0.25s"
      onReplay={() => setCycles(count => count + 1)}
      action={<button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        Pause scrolling
      </button>} />
    <output>Completed cycles {cycles}</output>
  </>;
}
