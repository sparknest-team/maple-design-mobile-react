const items = [
  { label: "System", value: 24, color: "#64748b", tip: "System · 24 GB" },
  { label: "Apps", value: 8, color: "#f53f3f" },
  { label: "Media", value: 42, color: "#00b42a" },
];

export default function ProgressGroupContent() {
  return (
    <MpProgressGroup items={items} showText max={128}
      renderText={({ value, max }) => `Used ${value} / ${max} GB`}
      renderTooltip={({ item, percent }) => `${item.label} · ${item.value} GB · ${Math.round(percent)}%`}
      slots={{ "item-trailing": ({ item }) => `${item.value} GB` }} />
  );
}
