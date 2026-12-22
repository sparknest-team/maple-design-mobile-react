import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <MpMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}>
      <MpButton size="sm">Export format</MpButton>
    </MpMenu>
    <output>Selected format {format}</output>
  </section>;
}
