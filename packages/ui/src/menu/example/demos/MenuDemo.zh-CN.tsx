import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <MpMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}>
      <button type="button">导出格式</button>
    </MpMenu>
    <output>已选格式 {format}</output>
  </section>;
}
