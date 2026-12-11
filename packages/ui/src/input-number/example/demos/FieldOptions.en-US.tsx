const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["outline", "filled", "standard"] as const;
export default function FieldOptions() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {sizes.map((size) => (
        <label
          key={size}
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          {size}
          <MpInputNumber size={size} defaultValue={12} />
        </label>
      ))}
      {variants.map((variant) => (
        <label
          key={variant}
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          {variant}
          <MpInputNumber
            variant={variant}
            placeholder="Amount"
            defaultValue={12}
          />
        </label>
      ))}
    </div>
  );
}
