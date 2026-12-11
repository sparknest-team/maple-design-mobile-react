import { useRef, useState } from "react";
import type { SplitButtonInstance } from "@maple-design/ui-react/split-button";

export default function SplitButtonRetainedOpen() {
  const api = useRef<SplitButtonInstance>(null);
  const [locked, setLocked] = useState(true);
  const [saved, setSaved] = useState<(() => void) | null>(null);
  const [result, setResult] = useState("");

  function remember() {
    const open = api.current?.open;
    if (open) setSaved(() => open);
  }

  return (
    <MpSpace direction="column" align="flex-start" size={12}>
      <MpCheckbox checked={locked} onValueChange={v => setLocked(v === true)}>Disable export menu</MpCheckbox>
      <MpSpace wrap>
        <MpButton onClick={remember}>Save open command</MpButton>
        <MpButton disabled={!saved} onClick={() => saved?.()}>Run saved command</MpButton>
      </MpSpace>
      <MpSplitButton
        ref={api}
        triggerButtonProps={{ disabled: locked, "aria-label": "More export options" }}
        content={<MpMenuOption value="csv">CSV</MpMenuOption>}
        onClick={() => setResult("Default export chosen")}
        onSelect={() => setResult("CSV chosen")}
      >
        Export
      </MpSplitButton>
      <p role="status" style={{ margin: 0 }}>{result}</p>
    </MpSpace>
  );
}
