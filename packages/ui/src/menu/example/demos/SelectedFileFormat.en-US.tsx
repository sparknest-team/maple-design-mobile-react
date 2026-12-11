import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const options = [
  { value: "csv", label: "CSV" },
  { value: "pdf", label: "PDF" },
  { value: "tsv", label: "TSV", disabled: true },
];

export default function SelectedFileFormat() {
  const [last, setLast] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpMenu defaultValue="csv" options={options} hideOnSelect={false}
          onSelect={value => setLast(String(value))}>
          <MpButton>Pick export format</MpButton>
        </MpMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </MpLocaleProvider>
  );
}
