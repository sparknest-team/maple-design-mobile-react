import { useState } from "react";

const messages = [
  "今日配送预计延迟一小时。",
  "今日配送预计延迟一小时。请在前往自提点之前确认最新配送状态。",
];

export default function PauseDispatchNotice() {
  const [paused, setPaused] = useState(true);
  const [long, setLong] = useState(false);
  const [speed, setSpeed] = useState("120 px/s");
  const [cycles, setCycles] = useState(0);
  return <>
    <label>滚动速度
      <select value={speed} onChange={event => setSpeed(event.target.value)}>
        <option value="120 px/s">120 px/s</option>
        <option value="240 px/s">240 px/s</option>
      </select>
    </label>
    <label>
      <input type="checkbox" checked={long} onChange={event => setLong(event.target.checked)} />
      显示详细消息
    </label>
    <MpNoticeBar text={messages[long ? 1 : 0]} scrollable paused={paused} speed={speed} delay="-0.25s"
      onReplay={() => setCycles(count => count + 1)}
      action={<button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        暂停滚动
      </button>} />
    <output>已滚动轮数 {cycles}</output>
  </>;
}
