const items = [
  { label: "System", value: 24, color: "#64748b", tip: "System · 24 GB" },
  { label: "Apps", value: 8, color: "#f53f3f" },
  { label: "Media", value: 42, color: "#00b42a" },
];

export default function ProgressGroupDirection() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", alignItems: "start", gap: 24 }}>
      <MpProgressGroup items={items} showText />
      <MpProgressGroup items={items} orientation="vertical" size="lg" showText style={{ height: 220 }} />
    </div>
  );
}
