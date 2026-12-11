import { useId, useState } from "react";

const panelStyle = {
  maxWidth: 260,
  padding: "12px 16px",
  color: "var(--mp-sys-color-content-primary)",
  background: "var(--mp-sys-color-surface-overlay)",
  border: "1px solid var(--mp-sys-color-border-default)",
  borderRadius: "var(--mp-sys-radius-md)",
};

export default function DeliveryDetails() {
  const id = useId();
  const [atPointer, setAtPointer] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={atPointer} onValueChange={next => setAtPointer(next === true)}>
        Open at the pointer with a right-click
      </MpCheckbox>
      <MpTrigger key={String(atPointer)} trigger={atPointer ? "contextMenu" : "click"} alignPoint={atPointer}
        placement="bottom-start" popupOffset={atPointer ? 0 : 10} showArrow={!atPointer}
        renderReference={({ open, bindReference }) => (
          <div>
            <MpButton {...bindReference({ "aria-expanded": open, "aria-controls": open ? id : undefined })}>
              Delivery details
            </MpButton>
          </div>
        )}
        content={<div id={id} role="group" aria-label="Delivery information" style={panelStyle}>
          Delivery takes two business days.
        </div>} />
    </MpSpace>
  );
}
