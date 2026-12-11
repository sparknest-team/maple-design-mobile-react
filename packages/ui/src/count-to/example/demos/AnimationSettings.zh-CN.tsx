import { useState } from "react";

export default function AnimationSettings() {
  const [precision, setPrecision] = useState(2);
  const [duration, setDuration] = useState(600);
  const [run, setRun] = useState(0);
  return (
    <section>
      <MpRadio.Group aria-label="精度" value={precision} onChange={value => { if (typeof value === "number") setPrecision(value); }}>
        <MpRadio value={0}>0</MpRadio>
        <MpRadio value={2}>2</MpRadio>
      </MpRadio.Group>
      <MpRadio.Group aria-label="时长" value={duration} onChange={value => { if (typeof value === "number") setDuration(value); }}>
        <MpRadio value={600}>600 ms</MpRadio>
        <MpRadio value={1500}>1500 ms</MpRadio>
      </MpRadio.Group>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <div><span>线性</span><MpCountTo key={run} to={85.375} autoStart={run>0} precision={precision} duration={duration} /></div>
        <div><span>减速</span><MpCountTo key={run} to={85.375} autoStart={run>0} precision={precision} duration={duration}
          timingFunction={progress => 1 - (1-progress) ** 3} /></div>
      </div>
      <MpButton onClick={() => setRun(value => value + 1)}>重放两组计数</MpButton>
    </section>
  );
}
