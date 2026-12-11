const items = [
  { label: "System", value: 24, color: "#64748b", tip: "System · 24 GB" },
  { label: "Apps", value: 8, color: "#f53f3f" },
  { label: "Media", value: 42, color: "#00b42a" },
];

export default function ProgressGroupCircular() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-around", gap: 16 }}>
      <MpProgressGroup mode="circle" items={items} showText />
      <MpProgressGroup mode="circle" items={items} circleSize="min(42vw, 240px)" strokeWidth={12} showText
        renderText={({ value, max }) => (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <strong>{value}</strong><small>/ {max} GB</small>
          </div>
        )} />
    </div>
  );
}
