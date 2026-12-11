export default function PaperBorders() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="bordered" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Border / Border with shadow</h4>
        <MpSpace wrap>
          <MpPaper bordered width="25vmin" height="25vmin" />
          <MpPaper bordered elevation={2} width="25vmin" height="25vmin" />
        </MpSpace>
      </section>
      <section data-comparison-scene="round" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Rounded Paper</h4>
        <MpPaper elevation={2} width="25vmin" height="25vmin" round />
      </section>
      <section data-comparison-scene="radius" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Custom Border Radius</h4>
        <MpPaper elevation={2} radius={8} width="25vmin" height="25vmin" />
      </section>
    </div>
  );
}
