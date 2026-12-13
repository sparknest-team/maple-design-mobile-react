import { useRef, useState } from "react";
import type { VerificationCodeInstance } from "@maple-design/ui-react/verification-code";

export default function SwitchingCodeEditor() {
  const [mode, setMode] = useState<"direct" | "popup">("direct");
  const [accept, setAccept] = useState(true);
  const [value, setValue] = useState<string | null>("12");
  const [finished, setFinished] = useState(0);
  const handle = useRef<VerificationCodeInstance | null>(null);
  const retained = useRef<VerificationCodeInstance | null>(null);
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Edit mode">
          <MpRadioGroup
            aria-label="Edit mode"
            variant="enclosed"
            size="sm"
            value={mode}
            options={[
              { label: "Direct", value: "direct" },
              { label: "Delayed", value: "popup" },
            ]}
            onValueChange={next => setMode(next === "popup" ? "popup" : "direct")}
          />
        </MpFormItem>
      </MpForm>
      <MpCheckbox checked={accept} onValueChange={next => setAccept(next === true)}>
        Accept updates
      </MpCheckbox>
      <MpSpace wrap size={8}>
        <MpButton size="sm" onClick={() => { retained.current = handle.current; }}>Keep handle</MpButton>
        <MpButton size="sm" variant="outline" onClick={() => retained.current?.focus(1)}>Focus second cell</MpButton>
      </MpSpace>
      <MpVerificationCode ref={handle} aria-label="Pickup credential"
        length={4} editMode={mode} value={value} beforeCommit={() => accept}
        onValueChange={next => { if (accept) setValue(next); }}
        onFinish={() => setFinished(count => count + 1)} />
      <output>Saved {JSON.stringify(value)} · Completions {finished}</output>
    </MpSpace>
  );
}
