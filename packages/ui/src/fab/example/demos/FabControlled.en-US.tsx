import { useState } from "react";

export default function FabControlled() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton
        status="primary"
        onClick={(event) => {
          event.stopPropagation();
          setOpen((value) => !value);
        }}
      >
        Toggle
      </MpButton>
      <span style={{ marginLeft: 8 }}>open: {String(open)}</span>
      <div
        style={{
          position: "relative",
          minHeight: 210,
          overflow: "hidden",
          border: "1px dashed var(--mp-sys-color-border-default)",
          borderRadius: 8,
          marginTop: 16,
          boxSizing: "content-box",
        }}
      >
        <MpFab
          fixed={false}
          popupContainer={false}
          open={open}
          onOpenChange={setOpen}
          status="primary"
        >
          <MpButton
            status="info"
            variant="tonal"
            elevation={false}
            aria-label="View user"
            icon={<MIconUserCircleFill />}
            onClick={() => setOpen(false)}
          />
          <MpButton
            status="success"
            variant="tonal"
            elevation={false}
            aria-label="Mark complete"
            icon={<MIconCheckboxMarkedCircleFill />}
            onClick={() => setOpen(false)}
          />
        </MpFab>
      </div>
    </>
  );
}
