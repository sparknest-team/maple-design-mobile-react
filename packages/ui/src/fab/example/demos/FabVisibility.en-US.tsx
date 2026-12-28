import { useState } from "react";

export default function FabVisibility() {
  const [visible, setVisible] = useState(true);
  return (
    <>
      <MpButton
        status="primary"
        onClick={(event) => {
          event.stopPropagation();
          setVisible((value) => !value);
        }}
      >
        Toggle
      </MpButton>
      <div
        style={{
          position: "relative",
          minHeight: 120,
          overflow: "hidden",
          border: "1px dashed var(--mp-sys-color-border-default)",
          borderRadius: 8,
          marginTop: 16,
          boxSizing: "content-box",
        }}
      >
        <MpFab fixed={false} popupContainer={false} visible={visible} status="primary" />
      </div>
    </>
  );
}
