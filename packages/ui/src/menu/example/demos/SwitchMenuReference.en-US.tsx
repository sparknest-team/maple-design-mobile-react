import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function SwitchMenuReference() {
  const [first, setFirst] = useState<HTMLButtonElement | null>(null);
  const [second, setSecond] = useState<HTMLButtonElement | null>(null);
  const [archived, setArchived] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <button type="button" ref={setFirst}>Current report</button>
        <button type="button" ref={setSecond}>Archived report</button>
        <label><input type="checkbox" checked={archived} onChange={event => setArchived(event.target.checked)} />
          Attach menu to archived report</label>
        <MpMenu reference={(archived ? second : first) ?? undefined} options={actions} />
      </div>
    </MpLocaleProvider>
  );
}
