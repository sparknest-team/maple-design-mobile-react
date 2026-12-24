import { Activity, useEffect, useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function SignatureLifecycle() {
  const pad = useRef<SignatureInstance>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const next = useRef<"none" | "reset" | "pause">("none");
  const [visible, setVisible] = useState(true);
  const [starts, setStarts] = useState(0);
  const [signs, setSigns] = useState(0);
  const [ends, setEnds] = useState(0);
  const [status, setStatus] = useState("Draw with touch; end is an interaction notification");

  useEffect(() => () => clearTimeout(timer.current), []);

  function reset() {
    clearTimeout(timer.current);
    pad.current?.reset();
    setStatus("Reset; a fresh touchstart is required");
  }

  function start() {
    clearTimeout(timer.current);
    setStarts(value => value + 1);
    const action = next.current;
    next.current = "none";
    if (action === "none") {
      setStatus("Writing");
      return;
    }
    setStatus("Keep touching; the interaction stops in one second");
    timer.current = setTimeout(() => {
      if (action === "reset") reset();
      else {
        setVisible(false);
        setStatus("Paused; resume and start a new stroke");
      }
    }, 1000);
  }

  function arm(action: "reset" | "pause") {
    next.current = action;
    setStatus("Touch down, then wait one second");
  }

  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <p>Select auto-reset or deactivate. Draw on the touch surface and hold. Moving again should not resume a canceled stroke.</p>
      <Activity mode={visible ? "visible" : "hidden"}>
        <MpSignature ref={pad} role="img" aria-label="Signature pad" onStart={start}
          onSigning={() => setSigns(value => value + 1)} onEnd={() => {
            clearTimeout(timer.current);
            setEnds(value => value + 1);
            if (visible) setStatus("Interaction ended");
          }} />
      </Activity>
      <MpSpace wrap>
        <MpButton onClick={() => arm("reset")}>Arm reset</MpButton>
        <MpButton onClick={() => arm("pause")}>Arm pause</MpButton>
        <MpButton onClick={() => { setVisible(true); setStatus("Resumed; start a fresh stroke"); }}>Resume pad</MpButton>
        <MpButton disabled={!visible} onClick={reset}>Reset now</MpButton>
      </MpSpace>
      <p role="status">start: {starts}; signing: {signs}; end: {ends}; {status}</p>
    </MpSpace>
  );
}
