export default function CellContentComparison() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="show-icon" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>显示图标</h4>
        <MpCell title="这是单元格" iconContent={<MIconFire />} extra={<MIconInfoCircleFill />} />
        <MpCell title="这是单元格" iconContent={<MIconFire />} extra={<MIconInfoCircleFill />} />
      </section>
      <section data-comparison-scene="show-desc" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>显示描述</h4>
        <MpCell
          title="这是单元格"
          description="描述"
          iconContent={<MIconFire />}
          extra={<MIconInfoCircleFill />}
        />
        <MpCell title="这是单元格" description="描述" />
      </section>
      <section data-comparison-scene="show-border" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>显示边框</h4>
        <MpCell border>这是单元格</MpCell>
        <MpCell border>这是单元格</MpCell>
      </section>
    </div>
  );
}
