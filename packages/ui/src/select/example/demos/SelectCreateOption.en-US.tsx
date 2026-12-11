import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const options = ["Packaging", "Safety supplies", "Tools"];

export default function SelectCreateOption() {
  const [value, setValue] = useState<string[]>([]);
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <div style={{ maxWidth: 400 }}>
        <MpSelect aria-label="Supply collections" editMode="direct" placeholder="Search or create a collection"
          multiple creatable filterable value={value} options={options} onValueChange={next => setValue(Array.isArray(next) ? next.filter(item => typeof item === "string") : [])} />
        <p>Saved collections <output>{JSON.stringify(value)}</output></p>
      </div>
    </MpLocaleProvider>
  );
}
