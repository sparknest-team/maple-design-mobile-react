import { useRef, useState } from "react";
import type { CountdownInstance } from "@maple-design/ui-react/countdown";

export default function PausedFormat() {
  const timer = useRef<CountdownInstance>(null);
  const [finished, setFinished] = useState(false);
  const [format, setFormat] = useState("ss.SSS");
  return <section>
    <MpRadio.Group aria-label="Time format" value={format} onChange={value => { if (typeof value === "string") setFormat(value); }}>
        <MpRadio value="ss.SSS">ss.SSS</MpRadio>
        <MpRadio value="mm:ss">mm:ss</MpRadio>
      </MpRadio.Group>
    <MpCountdown time={3000} format={format} autoStart={false} ref={timer} onEnd={() => setFinished(true)}/>
    <MpButton onClick={() => timer.current?.start()}>Start or resume</MpButton>
    <MpButton onClick={() => timer.current?.pause()}>Pause</MpButton>
    <MpButton onClick={() => { setFinished(false); timer.current?.reset(); }}>Reset</MpButton>
    <span role="status">{finished ? "Time is up" : ""}</span>
  </section>;
}
