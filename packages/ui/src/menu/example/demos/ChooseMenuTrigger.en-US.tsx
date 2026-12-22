import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function ChooseMenuTrigger() {
  const [trigger, setTrigger] = useState<"click" | "hover" | "focus">("click");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Trigger"
          value={trigger}
          options={[
            { label: "Click", value: "click" },
            { label: "Hover", value: "hover" },
            { label: "Focus", value: "focus" },
          ]}
          onValueChange={next => {
            if (next === "click" || next === "hover" || next === "focus") setTrigger(next);
          }}
        />
        <MpMenu key={trigger} trigger={trigger} options={actions}>
          <MpButton>File actions</MpButton>
        </MpMenu>
      </div>
    </MpLocaleProvider>
  );
}
