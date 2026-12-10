import { useState } from "react";
import type { MenuOptionData } from "@maple-design/ui-react/menu";
import { enUS } from "@maple-design/ui-react/locale";

const actions: MenuOptionData[] = [
  { type: "group", label: "Sharing", children: [{ label: "Copy link", value: "copy" }] },
  { type: "divider" },
  { label: "Download", children: [
    { label: "Export document", value: "pdf", extra: "PDF" },
    { label: "Export data", value: "csv", disabled: true },
  ] },
];

export default function FileActionGroups() {
  const [last, setLast] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpMenu options={actions} submenuTrigger="click" onSelect={(_, option) => setLast(String(option.label))}>
          <MpButton>File actions</MpButton>
        </MpMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </MpLocaleProvider>
  );
}
