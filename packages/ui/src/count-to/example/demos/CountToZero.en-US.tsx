import { useRef, useState } from "react";
import type { CountToInstance } from "@maple-design/ui-react/count-to";

export default function CountToZero() {
  const counter = useRef<CountToInstance>(null);
  const [duration, setDuration] = useState(0);
  const [ends, setEnds] = useState(0);
  return (
    <MpSpace direction="column">
      <MpCountTo ref={counter} from={0} to={100} duration={duration} onEnd={() => setEnds(value => value + 1)} />
      <MpSpace wrap>
        <MpButton onClick={() => setDuration(value => value === 0 ? 600 : 0)}>Toggle duration</MpButton>
        <MpButton onClick={() => counter.current?.reset()}>Replay</MpButton>
      </MpSpace>
      <p role="status">Duration: {duration}ms; end: {ends}. 0 finishes on the next frame without scheduling continuous animation.</p>
    </MpSpace>
  );
}
