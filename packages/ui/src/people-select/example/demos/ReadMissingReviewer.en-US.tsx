import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const directory = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function ReadMissingReviewer() {
  const [showArchived, setShowArchived] = useState(false);
  const options = showArchived
    ? [...directory, { value: "archived", label: "Yvonne Zhou" }]
    : directory;
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <MpPeopleSelect editMode="popup" aria-label="Ticket reviewers" multiple
          options={options} value={["lin", "archived", "ada"]}
          fallbackOption={false} defaultText="Person unavailable" />
        <MpButton onClick={() => setShowArchived(true)}>Load archived person</MpButton>
      </div>
    </MpLocaleProvider>
  );
}
