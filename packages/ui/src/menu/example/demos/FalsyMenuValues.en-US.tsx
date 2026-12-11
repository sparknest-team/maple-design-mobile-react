import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const options = [
  { value: 0, label: "Keep numeric zero" },
  { value: false, label: "Allow false" },
  { value: "", label: "Keep empty string" },
];

export default function FalsyMenuValues() {
  const [last, setLast] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpMenu options={options} onSelect={value => setLast(JSON.stringify(value) ?? "—")}>
          <MpButton>Choose archive flag</MpButton>
        </MpMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </MpLocaleProvider>
  );
}
