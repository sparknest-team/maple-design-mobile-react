import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const options = [
  { value: "csv", label: "CSV" },
  { value: "pdf", label: "PDF" },
  { value: "tsv", label: "TSV", disabled: true },
];

export default function RenderActiveMenuChoice() {
  const [format, setFormat] = useState("csv");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpMenu modelValue={format} options={options} hideOnSelect={false}
        onModelValueChange={value => setFormat(String(value))}
        optionLabel={({ active, option }) => (
          <span style={{ fontWeight: active ? 700 : 400 }}>{String(option.label)}</span>
        )} optionExtra={({ active }) => active ? "Current" : undefined}>
        <MpButton>Export format</MpButton>
      </MpMenu>
    </MpLocaleProvider>
  );
}
