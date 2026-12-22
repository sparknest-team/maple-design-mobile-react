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
      <MpInputNumber aria-label="审批数量" value={saved} min={1} max={20}
        beforeCommit={beforeCommit} onValueChange={value => {
          if (value != null) setSaved(value);
        }} />
      <p>
        <MpButton size="sm" disabled={proposed === null} onClick={() => decide.current?.(false)}>拒绝数量</MpButton>{" "}
        <MpButton size="sm" disabled={proposed === null} onClick={() => decide.current?.(true)}>允许保存数量</MpButton>
      </p>
      <output>{proposed === null ? "可以编辑" : "等待审批 " + proposed}{" · 已保存 "}{saved}</output>
    </div>
  );
}
