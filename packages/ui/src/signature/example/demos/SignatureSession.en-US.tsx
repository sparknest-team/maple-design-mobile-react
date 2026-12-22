import { Activity, useEffect, useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

type Action = "none" | "reset" | "pause";

export default function SignatureSession() {
  const pad = useRef<SignatureInstance>(null);
  const saved = useRef<SignatureInstance | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [action, setAction] = useState<Action>("none");
  const [visible, setVisible] = useState(true);
  const [preview, setPreview] = useState<string>();
  const [starts, setStarts] = useState(0);
  const [updates, setUpdates] = useState(0);
  const [ends, setEnds] = useState(0);

  function clearTimer() {
    clearTimeout(timer.current);
    timer.current = undefined;
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function start() {
    setStarts(value => value + 1);
    setPreview(undefined);
    clearTimer();
    if (action === "none") return;
    setAction("none");
    timer.current = setTimeout(() => {
      timer.current = undefined;
      if (action === "reset") pad.current?.reset();
      else {
        saved.current = pad.current;
        setVisible(false);
      }
    }, 1000);
  }

  function end() {
    clearTimer();
    setEnds(value => value + 1);
  }

  return <section>
    <p>Arm reset or pause, then begin a stroke and keep your finger down.</p>
    <MpRadio.Group
      variant="enclosed"
      size="sm"
      aria-label="When the next stroke begins"
      value={action}
      options={[
        { label: "No automatic action", value: "none" },
        { label: "Reset after one second", value: "reset" },
        { label: "Pause after one second", value: "pause" },
      ]}
      onValueChange={next => {
        if (next === "none" || next === "reset" || next === "pause") setAction(next);
      }}
    />
    <Activity mode={visible ? "visible" : "hidden"}>
      <MpSignature ref={pad} role="img" aria-label="Signature pad" onStart={start}
        onSigning={() => setUpdates(value => value + 1)} onEnd={end} />
    </Activity>
    <MpSpace wrap>
      <MpButton size="sm" disabled={visible} onClick={() => saved.current?.reset()}>Clear paused signature</MpButton>
      <MpButton size="sm" disabled={visible} onClick={() => setVisible(true)}>Resume pad</MpButton>
      <MpButton size="sm" disabled={!visible} onClick={() => setPreview(pad.current?.confirm())}>Preview current ink</MpButton>
    </MpSpace>
    <p>
      <span aria-hidden="true">Starts </span><output aria-label="Starts">{starts}</output>
      <span aria-hidden="true"> · Drawing updates </span><output aria-label="Drawing updates">{updates}</output>
      <span aria-hidden="true"> · Ends </span><output aria-label="Ends">{ends}</output>
    </p>
    {preview ? <img src={preview} alt="Current ink" style={{maxWidth: "100%"}} />
      : preview === "" && <p role="status">The pad is empty</p>}
  </section>;
}
