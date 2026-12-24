const placements = ["top", "right", "bottom", "left"] as const;

const panelStyle = {
  padding: "var(--mp-sys-space-4) var(--mp-sys-space-5)",
  color: "var(--mp-sys-color-content-primary)",
  background: "var(--mp-sys-color-surface-overlay)",
  border: "1px solid var(--mp-sys-color-border-default)",
  borderRadius: "var(--mp-sys-radius-sm)",
};

export default function TriggerPlacementDemo() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(100px, 1fr))",
        gap: "calc(var(--mp-sys-space-8) * 2)",
        padding: "calc(var(--mp-sys-space-8) * 3) calc(var(--mp-sys-space-8) + var(--mp-sys-space-4))",
      }}
    >
      {placements.map(placement => (
        <MpTrigger
          key={placement}
          trigger="click"
          placement={placement}
          popupOffset={10}
          showArrow
          content={<div style={panelStyle}>{placement}</div>}
        >
          <MpButton variant="outline">{placement}</MpButton>
        </MpTrigger>
      ))}
    </div>
  );
}
