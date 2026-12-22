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
    <MpSpace wrap align="center" style={{ marginBottom: 8 }}>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Scroll speed"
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
        Show detailed message
      </MpCheckbox>
    </MpSpace>
    <MpNoticeBar text={messages[long ? 1 : 0]} scrollable paused={paused} speed={speed} delay="-0.25s"
      onReplay={() => setCycles(count => count + 1)}
      action={<MpButton size="xs" variant="text" onClick={() => setPaused(value => !value)}>
        {paused ? "Resume scrolling" : "Pause scrolling"}
      </MpButton>} />
    <output>Completed cycles {cycles}</output>
  </>;
}
