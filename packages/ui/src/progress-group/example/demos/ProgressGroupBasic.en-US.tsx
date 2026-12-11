const items = [
  { label: "System", value: 24, color: "#64748b", tip: "System · 24 GB" },
  { label: "Apps", value: 8, color: "#f53f3f" },
  { label: "Media", value: 42, color: "#00b42a" },
];

export default function ProgressGroupBasic() {
  return (
    <MpProgressGroup items={items} max={128} showText />
  );
}
