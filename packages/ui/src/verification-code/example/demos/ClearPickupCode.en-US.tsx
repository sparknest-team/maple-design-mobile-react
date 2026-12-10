import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function ClearPickupCode() {
  const [code, setCode] = useState<string | null>("5678");
  const [clearToNull, setClearToNull] = useState(false);
  const [finished, setFinished] = useState(0);

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" size={12}>
        <MpCheckbox checked={clearToNull} onValueChange={next => setClearToNull(next === true)}>
          Store null when cleared
        </MpCheckbox>
        <MpVerificationCode ariaLabel="Pickup code" length={4} value={code} defaultValue="1234" editMode="popup" clearable
          emptyValue={clearToNull ? null : undefined} onValueChange={setCode}
          onFinish={() => setFinished(count => count + 1)} />
        <p role="status" style={{ margin: 0 }}>Saved: {JSON.stringify(code)} · Completions: {finished}</p>
      </MpSpace>
    </MpLocaleProvider>
  );
}
