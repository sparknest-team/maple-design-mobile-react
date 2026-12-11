import { useState } from "react";
import type { MenuPlacement } from "@maple-design/ui-react/menu";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function PlaceFileMenu() {
  const [placement, setPlacement] = useState<MenuPlacement>("bottom-start");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <label>Menu side
          <select value={placement} onChange={event => setPlacement(event.target.value as MenuPlacement)}>
            <option value="bottom-start">Bottom start</option>
            <option value="top-start">Top start</option>
            <option value="right-start">Right start</option>
          </select>
        </label>
        <MpMenu placement={placement} options={actions}>
          <MpButton>File actions</MpButton>
        </MpMenu>
      </div>
    </MpLocaleProvider>
  );
}
