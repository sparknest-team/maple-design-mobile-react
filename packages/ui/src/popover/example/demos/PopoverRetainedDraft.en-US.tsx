import { useState } from "react";

export default function PopoverRetainedDraft() {
  const [reset, setReset] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={reset} onChange={event => setReset(event.target.checked)} /> Unmount on close</label>{" "}
      <MpPopover title="Shipping draft" popupContainer={false} unmountOnClose={reset}
        content={<label>Draft text <input defaultValue="Use the side entrance" /></label>}>
        <button type="button">Open shipping draft</button>
      </MpPopover>
    </section>
  );
}
