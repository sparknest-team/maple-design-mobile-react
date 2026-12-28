import { useState } from "react";

export default function FabDisabled() {
  const [disabled, setDisabled] = useState(false);
  return (
    <>
      <MpSwitch
        aria-label="Disabled"
        value={disabled}
        onValueChange={(value) => setDisabled(value === true)}
      />
      <span style={{ marginLeft: 8 }}>Disabled: {String(disabled)}</span>
      <div
        style={{
          position: "relative",
          minHeight: 180,
          overflow: "hidden",
          border: "1px dashed var(--mp-sys-color-border-default)",
          borderRadius: 8,
          marginTop: 16,
          boxSizing: "content-box",
        }}
      >
        <MpFab fixed={false} popupContainer={false} disabled={disabled} status="primary">
          <MpButton
            status="info"
            variant="tonal"
            elevation={false}
            aria-label="View user"
            icon={<MIconUserCircleFill />}
          />
        </MpFab>
      </div>
    </>
  );
}
