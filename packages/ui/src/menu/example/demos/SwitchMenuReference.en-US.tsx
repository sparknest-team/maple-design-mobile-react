import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function SwitchMenuReference() {
  const [first, setFirst] = useState<HTMLElement | null>(null);
  const [second, setSecond] = useState<HTMLElement | null>(null);
  const [archived, setArchived] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <MpButton size="sm" ref={setFirst}>Current report</MpButton>
        <MpButton size="sm" ref={setSecond}>Archived report</MpButton>
        <MpCheckbox checked={archived} onValueChange={next => setArchived(next === true)}>Attach menu to archived report</MpCheckbox>
        <MpMenu reference={(archived ? second : first) ?? undefined} options={actions} />
      </div>
    </MpLocaleProvider>
  );
}
