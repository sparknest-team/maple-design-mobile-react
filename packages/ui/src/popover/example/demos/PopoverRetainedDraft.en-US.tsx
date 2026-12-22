import { useState } from "react";

export default function PopoverRetainedDraft() {
  const [reset, setReset] = useState(false);
  return (
    <section>
      <MpCheckbox checked={reset} onValueChange={next => setReset(next === true)}>Unmount on close</MpCheckbox>{" "}
      <MpPopover title="Shipping draft" popupContainer={false} unmountOnClose={reset}
        content={<label>Draft text <MpInput editMode="direct" defaultValue="Use the side entrance" /></label>}>
        <MpButton size="sm">Open shipping draft</MpButton>
      </MpPopover>
    </section>
  );
}
