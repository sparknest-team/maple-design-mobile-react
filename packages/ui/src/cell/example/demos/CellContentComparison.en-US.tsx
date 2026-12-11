export default function CellContentComparison() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="show-icon" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Show Icon</h4>
        <MpCell title="Table cell" iconContent={<MIconFire />} extra={<MIconInfoCircleFill />} />
        <MpCell title="Table cell" iconContent={<MIconFire />} extra={<MIconInfoCircleFill />} />
      </section>
      <section data-comparison-scene="show-desc" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Show Description</h4>
        <MpCell
          title="Table cell"
          description="Description"
          iconContent={<MIconFire />}
          extra={<MIconInfoCircleFill />}
        />
        <MpCell title="Table cell" description="Description" />
      </section>
      <section data-comparison-scene="show-border" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Show Border</h4>
        <MpCell border>Table cell</MpCell>
        <MpCell border>Table cell</MpCell>
      </section>
    </div>
  );
}
