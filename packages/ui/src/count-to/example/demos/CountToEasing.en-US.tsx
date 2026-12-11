import { useRef, useState } from "react";
import type { CountToInstance } from "@maple-design/ui-react/count-to";

const linear = (value: number) => value;
const easeOutCubic = (value: number) => 1 - (1 - value) ** 3;

export default function CountToEasing() {
  const counter = useRef<CountToInstance>(null);
  const [cubic, setCubic] = useState(false);
  const [applied, setApplied] = useState("linear");
  const next = cubic ? "ease-out cubic" : "linear";

  function replay() {
    setApplied(next);
    counter.current?.reset();
  }
  return (
    <MpSpace direction="column">
      <MpCountTo ref={counter} to={100} duration={1200} timingFunction={cubic ? easeOutCubic : linear} />
      <MpSpace wrap>
        <MpButton onClick={() => setCubic(value => !value)}>Change curve</MpButton>
        <MpButton onClick={replay}>Replay</MpButton>
      </MpSpace>
      <p role="status">Next: {next}; current: {applied}.</p>
      <p>Changing the curve applies on replay.</p>
    </MpSpace>
  );
}
