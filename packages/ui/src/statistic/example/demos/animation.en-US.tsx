import { useState } from "react";

export default function StatisticAnimation() {
  const [started, setStarted] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [origin, setOrigin] = useState(0);
  const [duration, setDuration] = useState(800);
  return (
    <>
      <MpSpace align="flex-end" size="lg">
        <MpStatistic
          title="Growth rate"
          value={50.52}
          precision={2}
          valueFrom={0}
          start={started}
          suffix="%"
          animation
          prefix={<>▲</>}
        />
        <MpButton status="primary" onClick={() => setStarted(true)}>
          Start
        </MpButton>
      </MpSpace>
      <MpSpace direction="column" style={{ marginTop: "16px" }}>
        <h4 style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>Dynamic animation</h4>
        <MpStatistic
          title="Dynamic target"
          value={100}
          animation={enabled}
          valueFrom={origin}
          animationDuration={duration}
        />
        <MpSpace wrap>
          <MpButton onClick={() => setEnabled(!enabled)}>
            {enabled ? "Disable animation" : "Enable animation"}
          </MpButton>
          <MpButton onClick={() => setOrigin(origin === 0 ? 20 : 0)}>
            Change origin
          </MpButton>
          <MpButton onClick={() => setDuration(duration === 800 ? 1600 : 800)}>
            Change duration
          </MpButton>
        </MpSpace>
        <p>
          From: {origin}; Duration: {duration}ms
        </p>
      </MpSpace>
    </>
  );
}
