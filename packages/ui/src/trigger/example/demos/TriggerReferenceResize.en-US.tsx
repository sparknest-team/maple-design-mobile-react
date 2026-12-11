import { useState } from "react";

export default function TriggerReferenceResize() {
  const [wide, setWide] = useState(false);
  const [updates, setUpdates] = useState(0);

  return (
    <MpSpace direction="column" size={12}>
      <MpButton variant="outline" onClick={() => setWide(value => !value)}>Change reference width</MpButton>
      <p style={{ margin: 0 }}><output>Reference size notifications {updates}</output></p>
      <div style={{ position: "relative", paddingBlockEnd: 64 }}>
        <MpTrigger open trigger="manual" popupContainer={false} placement="bottom-start" autoFitPopupWidth
          onResize={() => setUpdates(count => count + 1)}
          content="Pickup at the west gate">
          <MpButton style={{ width: wide ? 208 : 144 }}>Warehouse gate</MpButton>
        </MpTrigger>
      </div>
    </MpSpace>
  );
}
