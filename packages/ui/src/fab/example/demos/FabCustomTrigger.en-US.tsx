export default function FabCustomTrigger() {
  return (
    <div
      style={{
        position: "relative",
        minHeight: 210,
        overflow: "hidden",
        border: "1px dashed var(--mp-sys-color-border-default)",
        borderRadius: 8,
        boxSizing: "content-box",
      }}
    >
      <MpFab
        fixed={false}
        popupContainer={false}
        renderTrigger={({ open, triggerProps }) => (
          <MpButton
            {...triggerProps}
            status="primary"
            style={{ width: 64, height: 64, borderRadius: 8 }}
            icon={open ? <MIconHeartFill size={24} /> : <MIconHeartHalfFull size={24} />}
          />
        )}
      >
        <MpButton
          status="info"
          variant="tonal"
          elevation={false}
          aria-label="View user"
          icon={<MIconUserCircleFill />}
        />
        <MpButton
          status="success"
          variant="tonal"
          elevation={false}
          aria-label="Mark complete"
          icon={<MIconCheckboxMarkedCircleFill />}
        />
      </MpFab>
    </div>
  );
}
