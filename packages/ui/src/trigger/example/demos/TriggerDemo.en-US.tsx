const panelStyle = {
  maxWidth: 260,
  padding: "var(--mp-sys-space-5) var(--mp-sys-space-6)",
  color: "var(--mp-sys-color-content-primary)",
  background: "var(--mp-sys-color-surface-overlay)",
  border: "1px solid var(--mp-sys-color-border-default)",
  borderRadius: "var(--mp-sys-radius-md)",
};

export default function TriggerDemo() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "calc(var(--mp-sys-space-8) * 2) var(--mp-sys-space-6)",
      }}
    >
      <MpTrigger
        trigger="click"
        popupOffset={10}
        showArrow
        content={
          <div style={panelStyle}>
            Trigger controls popup behavior. You can style the panel separately.
          </div>
        }
      >
        <MpButton>Click to open</MpButton>
      </MpTrigger>
    </div>
  );
}
