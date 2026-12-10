import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeRangeForm() {
  const [window, setWindow] = useState<TimeRangeModelValue>([]);
  const [saved, setSaved] = useState("");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpForm model={{ window }} onSubmitSuccess={() => setSaved(window?.join(" – ") ?? "")}>
        <MpFormItem field="window" label="Pickup window" required validateTrigger={[]}>
          <MpTimeRange
            value={window}
            onValueChange={setWindow}
            emptyValues={[null]}
            editMode="direct"
            inputEditable
            format="HH:mm"
            placeholder={["Start time", "End time"]}
            suffix={<MpButton size="xs" variant="text" onClick={() => setWindow(["09:00", "18:00"])}>Fill business hours</MpButton>}
          />
        </MpFormItem>
        <MpButton htmlType="submit" status="primary">Save window</MpButton>
      </MpForm>
      <p style={{ margin: 0 }}>Saved <output>{saved}</output></p>
    </MpSpace>
  );
}
