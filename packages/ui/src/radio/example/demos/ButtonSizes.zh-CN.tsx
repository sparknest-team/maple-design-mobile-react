const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const options = [
  { label: "日", value: "day" },
  { label: "周", value: "week" },
  { label: "月", value: "month" },
];

export default function ButtonSizes() {
  return <section style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    {sizes.map(size => <div key={size}>
      <p style={{ margin: "0 0 8px" }}>{size}</p>
      <MpRadio.Group variant="button" size={size} defaultValue="week" options={options} aria-label={size} />
    </div>)}
    <p style={{ margin: "0 0 8px" }}>纵向与只读</p>
    <MpRadio.Group variant="button" orientation="vertical" readOnly defaultValue="day"
      options={options} aria-label="只读周期" />
  </section>;
}
