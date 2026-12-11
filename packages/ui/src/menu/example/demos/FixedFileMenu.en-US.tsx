import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function FixedFileMenu() {
  const [fixed, setFixed] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ maxHeight: 150, overflow: "auto", padding: 12 }}>
        <label>
          <input type="checkbox" checked={fixed} onChange={event => setFixed(event.target.checked)} />
          Fixed positioning
        </label>
        <p>Scroll the list and check that the menu follows the file button.</p>
        <MpMenu strategy={fixed ? "fixed" : "absolute"} updateAtScroll options={actions}>
          <MpButton>Quarterly reports</MpButton>
        </MpMenu>
        <p>Files are archived in the quarterly reports folder.</p>
      </div>
    </MpLocaleProvider>
  );
}
