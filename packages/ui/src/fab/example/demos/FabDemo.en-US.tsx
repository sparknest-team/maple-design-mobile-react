import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function FabDemo() {
  const [open, setOpen] = useState(false);
  function runAction(label: string) {
    Message.info(label);
    setOpen(false);
  }
  return (
    <div
      style={{
        position: "relative",
        minHeight: 250,
        overflow: "hidden",
        border: "1px dashed var(--mp-sys-color-border-default)",
        borderRadius: 8,
        padding: 16,
        boxSizing: "border-box",
      }}
    >
      <p
        style={{
          maxWidth: "calc(100% - 72px)",
          margin: 0,
          color: "var(--mp-sys-color-content-tertiary)",
          fontSize: 13,
          lineHeight: 1.5,
        }}
      >
        Click the floating button to expand or collapse it. Click an action for feedback. Settings
        below take effect immediately.
      </p>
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
          onClick={() => runAction("View user")}
        />
        <MpButton
          status="success"
          variant="tonal"
          elevation={false}
          aria-label="Mark complete"
          icon={<MIconCheckboxMarkedCircleFill />}
          onClick={() => runAction("Mark complete")}
        />
        <MpButton
          status="warning"
          variant="tonal"
          elevation={false}
          aria-label="Send reminder"
          icon={<MIconBellFill />}
          onClick={() => runAction("Send reminder")}
        />
      </MpFab>
    </div>
  );
}
