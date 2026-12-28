const bounds = { minWidth: 0, maxWidth: "100%" };
const heading = { margin: "0 0 12px", fontSize: 14, fontWeight: 600, lineHeight: 1.25 };
const block = {
  display: "inline-flex", alignItems: "center", justifyContent: "center",
  width: 30, height: 30, borderRadius: "50%", padding: 18, boxSizing: "content-box" as const,
  color: "var(--mp-color-white)", background: "var(--mp-sys-color-action-primary)",
};
const colon = { margin: "0 5px", fontSize: 18, fontWeight: 500 };

export default function CountdownFormats() {
  return (
    <div style={{ ...bounds, display: "grid", gap: 24 }}>
      <section style={bounds} data-comparison-scene="custom-format">
        <h4 style={heading}>Custom Format</h4>
        <MpCountdown time={4 * 24 * 60 * 60 * 1000} format="DD days HH hours mm minutes ss seconds" />
      </section>
      <section style={bounds} data-comparison-scene="show-millisecond">
        <h4 style={heading}>Show Millisecond</h4>
        <MpCountdown time={2 * 60 * 60 * 1000} format="HH:mm:ss.SSS" />
      </section>
      <section style={bounds} data-comparison-scene="custom-style">
        <h4 style={heading}>Custom Style</h4>
        <MpCountdown time={108000000}>
          {({ hours, minutes, seconds }) => (
            <>
              <span style={block}>{hours}</span><span style={colon}>:</span>
              <span style={block}>{minutes}</span><span style={colon}>:</span>
              <span style={block}>{seconds}</span>
            </>
          )}
        </MpCountdown>
      </section>
    </div>
  );
}
