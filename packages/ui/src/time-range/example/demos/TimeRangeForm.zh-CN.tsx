import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeRangeForm() {
  const [window, setWindow] = useState<TimeRangeModelValue>([]);
  const [saved, setSaved] = useState("");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpForm model={{ window }} onSubmitSuccess={() => setSaved(window?.join(" – ") ?? "")}>
        <MpFormItem field="window" label="取件时段" required validateTrigger={[]}>
          <MpTimeRange
            value={window}
            onValueChange={setWindow}
            emptyValues={[null]}
            editMode="direct"
            inputEditable
            format="HH:mm"
            placeholder={["开始时间", "结束时间"]}
            suffix={<MpButton size="xs" variant="text" onClick={() => setWindow(["09:00", "18:00"])}>填入营业时段</MpButton>}
          />
        </MpFormItem>
        <MpButton htmlType="submit" status="primary">保存时段</MpButton>
      </MpForm>
      <p style={{ margin: 0 }}>已保存 <output>{saved}</output></p>
    </MpSpace>
  );
}
