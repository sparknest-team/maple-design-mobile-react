import { useCallback, useRef, useState } from "react";

export default function DirectNumberApproval() {
  const [saved, setSaved] = useState(2);
  const [proposed, setProposed] = useState<number | null>(null);
  const decide = useRef<((allow: boolean) => void) | null>(null);
  const beforeCommit = useCallback(({value}: { value?: number | null }, done: (allow: boolean) => void, {signal}: { signal: AbortSignal }) => {
    if (value == null) return false;
    setProposed(value);
    decide.current = allow => {
      decide.current = null;
      setProposed(null);
      done(allow);
    };
    signal.addEventListener("abort", () => {
      decide.current = null;
      setProposed(null);
    }, {once: true});
  }, []);
  return (
    <div>
      <MpInputNumber aria-label="Quantity for approval" value={saved} min={1} max={20}
        beforeCommit={beforeCommit} onValueChange={value => {
          if (value != null) setSaved(value);
        }} />
      <p>
        <button type="button" disabled={proposed === null} onClick={() => decide.current?.(false)}>Reject quantity</button>{" "}
        <button type="button" disabled={proposed === null} onClick={() => decide.current?.(true)}>Approve quantity</button>
      </p>
      <output>{proposed === null ? "Ready to edit" : "Awaiting approval for " + proposed}{" · Saved quantity "}{saved}</output>
    </div>
  );
}
