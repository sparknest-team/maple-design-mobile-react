import { useState } from "react";

const options = [
  { value: "csv", label: "CSV" },
  { value: "pdf", label: "PDF" },
  { value: "tsv", label: "TSV", disabled: true },
];

export default function RenderActiveMenuChoice() {
  const [format, setFormat] = useState("csv");
  return (
    <MpMenu modelValue={format} options={options} hideOnSelect={false}
      onModelValueChange={value => setFormat(String(value))}
      optionLabel={({ active, option }) => (
        <span style={{ fontWeight: active ? 700 : 400 }}>{String(option.label)}</span>
      )} optionExtra={({ active }) => active ? "当前" : undefined}>
      <MpButton>导出格式</MpButton>
    </MpMenu>
  );
}
