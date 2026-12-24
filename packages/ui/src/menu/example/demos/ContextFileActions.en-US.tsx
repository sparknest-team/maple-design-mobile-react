const options = [
  { label: "Option 1", value: "option-1" },
  { label: "Option 2", value: "option-2" },
  { label: "Option 3", value: "option-3" },
];

export default function ContextFileActions() {
  return (
    <MpMenu trigger="contextMenu" alignPoint options={options}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 160,
          backgroundColor: "var(--mp-sys-color-surface-muted)",
        }}
      >
        Right-click
      </div>
    </MpMenu>
  );
}
