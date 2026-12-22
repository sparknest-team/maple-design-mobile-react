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
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Menu side"
          value={placement}
          options={[
            { label: "Bottom start", value: "bottom-start" },
            { label: "Top start", value: "top-start" },
            { label: "Right start", value: "right-start" },
          ]}
          onValueChange={next => {
            if (next === "bottom-start" || next === "top-start" || next === "right-start") setPlacement(next);
          }}
        />
        <MpMenu placement={placement} options={actions}>
          <MpButton>File actions</MpButton>
        </MpMenu>
      </div>
    </MpLocaleProvider>
  );
}
