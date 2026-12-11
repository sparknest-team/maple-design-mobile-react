import { useState } from "react";

export default function Loading() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const beforeWait = () => new Promise<boolean>(resolve => setTimeout(() => resolve(true), 800));
  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical">
        <MpForm.Item label="Loading">
          <MpSwitch aria-label="Loading" value={loading} onChange={value => setLoading(value === true)} />
        </MpForm.Item>
      </MpForm>
      <MpButton onClick={() => setOpen(true)}>Open</MpButton>
      <MpPopup open={open} onOpenChange={setOpen} loading={loading} beforeClose={beforeWait} aria-label="Popup">
        <MpSpace direction="column">
          <p>Controlled loading</p>
          <MpButton onClick={() => setLoading(value => !value)}>Toggle loading</MpButton>
          <MpButton onClick={() => setOpen(false)}>Close</MpButton>
        </MpSpace>
      </MpPopup>
      <p>Use the switch to set loading. Turn it off, then click the overlay to see the loading indicator while the close guard is pending.</p>
    </MpSpace>
  );
}
