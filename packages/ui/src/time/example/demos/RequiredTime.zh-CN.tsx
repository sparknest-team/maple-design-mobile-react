import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function RequiredTime() {
  const [time, setTime] = useState<TimeModelValue>("09:30");
  const [saved, setSaved] = useState("");

  return (
    <MpSpace direction="column" size={12} aria-label="必填时间与自定义空值">
      <MpForm model={{ time }} emptyValues={[null]} onSubmitSuccess={() => setSaved(String(time ?? ""))}>
        <MpForm.Item field="time" label="取件时间" required validateTrigger={[]}>
          <MpTime value={time} onValueChange={setTime} editMode="direct" inputEditable format="HH:mm"
            clearable emptyValues={[0]} emptyValue={0} />
        </MpForm.Item>
        <MpButton htmlType="submit" status="primary">保存时间</MpButton>
      </MpForm>
      <p style={{ margin: 0 }}>当前模型 <output>{String(time ?? "")}</output></p>
      <p style={{ margin: 0 }}>已保存时间 <output>{saved}</output></p>
    </MpSpace>
  );
}
