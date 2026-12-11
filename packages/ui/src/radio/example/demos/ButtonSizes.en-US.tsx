const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const options = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

export default function ButtonSizes() {
  return <section style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    {sizes.map(size => <div key={size}>
      <p style={{ margin: "0 0 8px" }}>{size}</p>
      <MpRadio.Group variant="button" size={size} defaultValue="week" options={options} aria-label={size} />
    </div>)}
    <p style={{ margin: "0 0 8px" }}>Vertical and readonly</p>
    <MpRadio.Group variant="button" orientation="vertical" readOnly defaultValue="day"
      options={options} aria-label="Readonly period" />
  </section>;
}
