import { useState } from "react";

const options = [
  { value: "csv", label: "CSV" },
  { value: "pdf", label: "PDF" },
  { value: "tsv", label: "TSV", disabled: true },
];

export default function SelectedFileFormat() {
  const [last, setLast] = useState("");
  return (
    <div>
      <MpMenu defaultValue="csv" options={options} hideOnSelect={false}
        onSelect={value => setLast(String(value))}>
        <MpButton>选择导出格式</MpButton>
      </MpMenu>
      <output aria-live="polite">{last}</output>
    </div>
  );
}
