# CountTo

```tsx
import { useRef } from "react";
import { type CountToInstance } from "@maple-design/ui-react/count-to";

export default function TicketCount() {
  const counter = useRef<CountToInstance>(null);
  return (
    <section>
      <MpCountTo ref={counter} from={10} to={80} duration={1200} autoStart={false}>
        {({ value }) => <span>Tickets {value}</span>}
      </MpCountTo>
      <MpSpace wrap>
        <MpButton onClick={() => counter.current?.start()}>Start or resume</MpButton>
        <MpButton onClick={() => counter.current?.pause()}>Pause</MpButton>
        <MpButton onClick={() => counter.current?.reset()}>Reset</MpButton>
      </MpSpace>
    </section>
  );
}
```

A hidden React Activity pauses the animation. Calling `reset()` on a previously saved instance restores the starting value on reveal. Call `pause()` after the reset to keep that value until you explicitly call `start()`.

[API reference](api.en-US.md)
