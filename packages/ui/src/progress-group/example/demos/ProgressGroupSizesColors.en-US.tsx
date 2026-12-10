const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const track = [{ value: 16 }, { value: 22, color: "#722ed1" }, { value: 28, color: "#0fc6c2" }];
const items = [
  { label: "Docs", value: 20 },
  { label: "Tests", value: 35 },
];

const bounds = { minWidth: 0, maxWidth: "100%" };
const heading = { margin: "0 0 12px", fontSize: 14, fontWeight: 600, lineHeight: 1.25 };

export default function ProgressGroupSizesColors() {
  return (
    <div style={{ ...bounds, display: "grid", gap: 24 }}>
      <section style={bounds} data-comparison-scene="size">
        <h4 style={heading}>Track Sizes</h4>
        <MpSpace direction="column" size="md">
          {sizes.map(size => (
            <div key={size} style={{ display: "grid", gridTemplateColumns: "24px minmax(0, 1fr)", alignItems: "center", gap: 12 }}>
              <span>{size}</span>
              <MpProgressGroup items={track} size={size} />
            </div>
          ))}
        </MpSpace>
      </section>
      <section style={bounds} data-comparison-scene="color">
        <h4 style={heading}>Default Color and Track Only</h4>
        <MpSpace direction="column" size="lg">
          <MpProgressGroup items={items} color="#ff7d00" showText />
          <MpProgressGroup items={track} size="lg" />
        </MpSpace>
      </section>
    </div>
  );
}
