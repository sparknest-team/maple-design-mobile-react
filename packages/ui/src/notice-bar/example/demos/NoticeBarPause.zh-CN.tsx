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
    <MpSpace wrap align="center" style={{ marginBottom: 8 }}>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="滚动速度"
        value={speed}
        options={[
          { label: "120 px/s", value: "120 px/s" },
          { label: "240 px/s", value: "240 px/s" },
        ]}
        onValueChange={next => {
          if (typeof next === "string") setSpeed(next);
        }}
      />
      <MpCheckbox checked={long} onValueChange={next => setLong(next === true)}>
        显示详细消息
      </MpCheckbox>
    </MpSpace>
    <MpNoticeBar text={messages[long ? 1 : 0]} scrollable paused={paused} speed={speed} delay="-0.25s"
      onReplay={() => setCycles(count => count + 1)}
      action={<MpButton size="xs" variant="text" onClick={() => setPaused(value => !value)}>
        {paused ? "继续滚动" : "暂停滚动"}
      </MpButton>} />
    <output>已滚动轮数 {cycles}</output>
  </>;
}
