import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const sites = [{ value: "north", label: "North depot" }, { value: "south", label: "South depot" }];

export default function SelectInteractionGuard() {
  const [value, setValue] = useState("north");
  const [state, setState] = useState<"editable" | "disabled" | "readonly">("editable");
  const [last, setLast] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Field state"
          value={state}
          options={[
            { label: "Editable", value: "editable" },
            { label: "Disabled", value: "disabled" },
            { label: "Read only", value: "readonly" },
          ]}
          onValueChange={next => {
            if (next === "editable" || next === "disabled" || next === "readonly") setState(next);
          }}
        />
        <MpSelect aria-label="Fallback delivery depot" editMode="direct" options={sites} value={value} onValueChange={next => setValue(typeof next === "string" ? next : "")}
          disabled={state === "disabled"} readOnly={state === "readonly"} onOpenChange={setLast} />
        <output aria-live="polite">{last ? "Menu open" : "Menu closed"}</output>
      </div>
    </MpLocaleProvider>
  );
}
