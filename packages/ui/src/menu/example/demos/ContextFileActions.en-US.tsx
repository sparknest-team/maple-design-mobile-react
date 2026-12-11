import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function ContextFileActions() {
  const [last, setLast] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpMenu trigger="contextMenu" alignPoint options={actions}
          onSelect={(_, option) => setLast(String(option.label))}>
          <MpButton>Right-click for file actions</MpButton>
        </MpMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </MpLocaleProvider>
  );
}
