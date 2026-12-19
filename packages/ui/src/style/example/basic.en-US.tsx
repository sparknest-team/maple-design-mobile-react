import "@maple-design/ui-react/style";

export default function ElevationExample() {
  return (
    <section aria-label="Elevation levels" style={{ padding: "16px 8px" }}>
      <MpSpace wrap size={[24, 16]} justify="space-between">
        {Array.from({ length: 25 }, (_, level) => (
          <div
            key={level}
            className={`mp-elevation--${level}`}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: 88,
              height: 88,
              borderRadius: 4,
              background: "var(--mp-paper-background-color)",
            }}
          >
            {level}
          </div>
        ))}
      </MpSpace>
    </section>
  );
}
