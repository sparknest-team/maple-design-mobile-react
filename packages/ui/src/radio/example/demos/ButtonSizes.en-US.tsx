import { useState } from "react";

const variants = [
  { label: "enclosed", value: "enclosed" },
  { label: "capsule", value: "capsule" },
];
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const options = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

export default function ButtonSizes() {
  const [variant, setVariant] = useState<"capsule" | "enclosed">("capsule");
  return <section style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    <MpRadio.Group
      value={variant}
      onValueChange={next => { if (next === "capsule" || next === "enclosed") setVariant(next); }}
      variant="enclosed"
      size="sm"
      options={variants}
      aria-label="Segment variant"
    />
    {sizes.map(size => <div key={size}>
      <p style={{ margin: "0 0 8px" }}>{size}</p>
      <MpRadio.Group variant={variant} size={size} defaultValue="week" options={options} aria-label={size} />
    </div>)}
    <p style={{ margin: "0 0 8px" }}>Vertical and readonly</p>
    <MpRadio.Group variant={variant} orientation="vertical" readOnly defaultValue="day"
      options={options} aria-label="Readonly period" />
  </section>;
}
