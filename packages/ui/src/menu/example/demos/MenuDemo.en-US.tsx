import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <MpMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}>
      <button type="button">Export format</button>
    </MpMenu>
    <output>Selected format {format}</output>
  </section>;
}
