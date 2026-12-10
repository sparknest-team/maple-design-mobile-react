import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const regions = [{ value: "north", label: "Northern region" }, { value: "south", label: "Southern region" }];
const depots = {
  north: [{ value: "N-A", label: "North A depot" }, { value: "N-B", label: "North B depot" }],
  south: [{ value: "S-A", label: "South A depot" }, { value: "S-B", label: "South B depot" }],
};

export default function SelectLinkedFields() {
  const [selection, setSelection] = useState<{ region: keyof typeof depots; depot?: string }>({ region: "north", depot: "N-A" });
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <div style={{ display: "grid", gap: 10, maxWidth: 380 }}>
        <MpSelect aria-label="Dispatch region" editMode="direct" value={selection.region} clearable={false} options={regions}
          onValueChange={region => {
            if (region === "north" || region === "south") setSelection({ region, depot: undefined });
          }} />
        <MpSelect aria-label="Dispatch depot" editMode="direct" placeholder="Choose a depot" value={selection.depot}
          options={depots[selection.region]} onValueChange={depot => setSelection(previous => ({ ...previous, depot: typeof depot === "string" ? depot : undefined }))} />
        <output>{JSON.stringify({ ...selection, depot: selection.depot ?? null })}</output>
      </div>
    </MpLocaleProvider>
  );
}
