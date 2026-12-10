import { useState } from "react";

export default function DateRangePickerExample() {
  const [selected, setSelected] = useState("");
  const [byEndpoint, setByEndpoint] = useState(false);
  return <section aria-label="配送日期范围">
    <label><input type="checkbox" checked={byEndpoint} onChange={event => setByEndpoint(event.target.checked)} /> 分别编辑起止端点</label>
    <MpDateRangePicker defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} showTime rangeGrouping={byEndpoint ? "endpoint" : "part"} onValueChange={value => {
      setSelected(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
    }} />
    <output>{selected}</output>
  </section>;
}
