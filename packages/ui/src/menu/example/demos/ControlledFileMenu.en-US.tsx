import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function ControlledFileMenu() {
  const [open, setOpen] = useState(false);
  const [keepOpen, setKeepOpen] = useState(false);
  const [escapeCount, setEscapeCount] = useState(0);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <label>
          <input type="checkbox" checked={keepOpen} onChange={event => setKeepOpen(event.target.checked)} />
          Keep the menu open
        </label>
        <MpMenu open={open} onOpenChange={next => { if (next || !keepOpen) setOpen(next); }}
          onKeyEscape={() => setEscapeCount(count => count + 1)} options={actions}>
          <MpButton>File actions</MpButton>
        </MpMenu>
        <output aria-live="polite">Escape requests: {escapeCount}</output>
      </div>
    </MpLocaleProvider>
  );
}
