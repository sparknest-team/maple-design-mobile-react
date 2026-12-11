import { useState } from "react";

const slots = [
  { text: "上午", value: "am" },
  { text: "中午（约满）", value: "noon", disabled: true },
  { text: "下午", value: "pm" },
];

export default function ChooseDeliverySlot() {
  const [confirmed, setConfirmed] = useState("");
  return (
    <div>
      <MpPicker columns={slots} defaultValue={["am"]} title="配送时段"
        columnLabels={["配送时段"]} selectedValues={["pm"]}
        onConfirm={(_values, _indexes, [option]) => setConfirmed(String(option?.text ?? ""))} />
      <output aria-live="polite">已确认: {confirmed || "—"}</output>
    </div>
  );
}
