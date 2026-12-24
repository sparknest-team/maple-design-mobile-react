import { useState } from "react";

const panelStyle = {
  padding: "var(--mp-sys-space-5) var(--mp-sys-space-6)",
  color: "var(--mp-sys-color-content-primary)",
  background: "var(--mp-sys-color-surface-overlay)",
  border: "1px solid var(--mp-sys-color-border-default)",
  borderRadius: "var(--mp-sys-radius-sm)",
};

export default function TriggerControlled() {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--mp-sys-space-8)",
        padding: "calc(var(--mp-sys-space-8) * 2) var(--mp-sys-space-6)",
      }}
    >
      <MpSpace>
        <MpButton onClick={() => setOpen(true)}>Open externally</MpButton>
        <MpButton variant="outline" onClick={() => setOpen(false)}>Close externally</MpButton>
      </MpSpace>
      <MpTrigger
        open={open}
        onOpenChange={setOpen}
        trigger="click"
        placement="bottom-start"
        popupOffset={10}
        popupTranslate={[16, 0]}
        content={<div style={panelStyle}>open = {String(open)}</div>}
      >
        <MpButton variant="text">Controlled trigger</MpButton>
      </MpTrigger>
    </div>
  );
}
