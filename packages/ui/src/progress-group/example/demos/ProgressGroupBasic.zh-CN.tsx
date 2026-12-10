const items = [
  { label: "系统", value: 24, color: "#64748b", tip: "系统 · 24 GB" },
  { label: "应用", value: 8, color: "#f53f3f" },
  { label: "多媒体", value: 42, color: "#00b42a" },
];

export default function ProgressGroupBasic() {
  return (
    <MpProgressGroup items={items} max={128} showText />
  );
}
