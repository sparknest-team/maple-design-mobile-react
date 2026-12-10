const items = [
  { label: "系统", value: 24, color: "#64748b", tip: "系统 · 24 GB" },
  { label: "应用", value: 8, color: "#f53f3f" },
  { label: "多媒体", value: 42, color: "#00b42a" },
];

export default function ProgressGroupContent() {
  return (
    <MpProgressGroup items={items} showText max={128}
      renderText={({ value, max }) => `已使用 ${value} / ${max} GB`}
      renderTooltip={({ item, percent }) => `${item.label} · ${item.value} GB · ${Math.round(percent)}%`}
      slots={{ "item-trailing": ({ item }) => `${item.value} GB` }} />
  );
}
