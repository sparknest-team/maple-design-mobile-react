# Countdown

```tsx
import { useRef, useState } from "react";
import { type CountdownInstance } from "@maple-design/ui-react/countdown";

export default function RoundTimer() {
  const timer = useRef<CountdownInstance>(null);
  const [finished, setFinished] = useState(false);
  return <section>
    <MpCountdown time={3000} format="ss.SSS" autoStart={false} ref={timer} onEnd={() => setFinished(true)}/>
    <button type="button" onClick={() => timer.current?.start()}>Start or resume</button>
    <button type="button" onClick={() => timer.current?.pause()}>Pause</button>
    <button type="button" onClick={() => { setFinished(false); timer.current?.reset(); }}>Reset</button>
    <span role="status">{finished ? "Time is up" : ""}</span>
  </section>;
}
```

A hidden React Activity suspends the countdown. If you saved the instance before hiding it, calling its `reset()` restores the full duration on reveal. With `autoStart` enabled, the new run starts on reveal. Call `pause()` after `reset()` to keep it paused.

[API reference](api.en-US.md)
