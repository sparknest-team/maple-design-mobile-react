import { useState } from "react";

export default function RetainedQuery() {
  const [open, setOpen] = useState(false);
  const [popup, setPopup] = useState(false);
  const [retainInputValue, setRetainInputValue] = useState(true);

  return <section>
    <MpCheckbox checked={retainInputValue} onValueChange={next => setRetainInputValue(next === true)}>
      Keep the search term
    </MpCheckbox>
    <MpCheckbox checked={popup} disabled={open} onValueChange={next => setPopup(next === true)}>
      Use a popup editor
    </MpCheckbox>
    <MpSelect editMode={popup ? "popup" : "direct"} aria-label="Search delivery stops" open={open} onOpenChange={setOpen}
      defaultValue="Harbor" filterable={{ retainInputValue }} options={["Harbor", "Pier", "Hill"]}/>
    <MpButton size="sm" onClick={() => setOpen(false)} disabled={!open}>Close the menu</MpButton>
  </section>;
}
