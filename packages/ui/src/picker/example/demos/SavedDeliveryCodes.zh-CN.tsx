import { useState } from "react";

const options = [
  { label: "标准配送", code: 204 },
  { label: "次日配送", code: 305 },
];
const fields = { label: "label", value: "code" };

export default function SavedDeliveryCodes() {
  const [saved, setSaved] = useState("");
  return (
    <div>
      <MpPicker columns={options} fieldNames={fields} defaultValue={[204]} title="配送速度"
        onConfirm={([code]) => setSaved(String(code))} />
      <output aria-live="polite">保存编号: {saved || "—"}</output>
    </div>
  );
}
