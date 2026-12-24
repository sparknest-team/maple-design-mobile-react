import { useState } from "react";
import type { SelectTriggerOptions } from "@maple-design/ui-react/select";

const triggerOptions: SelectTriggerOptions = {
  placement: "top-start",
  popupOffset: 8,
  popupContainer: false,
};
const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
export default function SelectPlacementComparison() {
  const [open, setOpen] = useState(false);
  return (
    <MpSpace direction="column">
      <MpButton onClick={() => setOpen((current) => !current)}>
        {open ? "Close panel" : "Open panel"}
      </MpButton>
      <MpSelect
        open={open}
        onOpenChange={setOpen}
        editMode="direct"
        options={options}
        triggerProps={triggerOptions}
        aria-label="Popup placement"
      />
      <p role="status">
        Top level open: {String(open)}; Nested settings: open upwards with an
        offset.
      </p>
    </MpSpace>
  );
}
