import { useState } from "react";

export default function Footer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>Custom slot</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} aria-label="Custom slot"
        title={<MIconInfoCircleFill style={{ color: "var(--mp-color-primary)" }} />}
        footer={({ close, cancel, confirm }) => (
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "0 12px 12px" }}>
            <MpButton style={{ marginBottom: 11 }} variant="text" onClick={() => close()}>Close</MpButton>
            <MpButton style={{ marginBottom: 11 }} variant="text" onClick={event => cancel(event.nativeEvent)}>Cancel</MpButton>
            <MpButton style={{ marginBottom: 11 }} status="primary" onClick={event => confirm(event.nativeEvent)}>Confirm</MpButton>
          </div>
        )}>
        <MpCell>Calligraphy practice Flowing brushwork</MpCell>
        <MpCell>Calligraphy practice Flowing brushwork</MpCell>
      </MpDialog>
    </>
  );
}
