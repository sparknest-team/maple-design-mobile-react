export default function WatermarkGeometry() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="custom-gap"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义间距</h4>
        <MpWatermark content="Maple" gap={[40, 40]}>
          <div style={{ width: "100%", height: 200 }} />
        </MpWatermark>
      </section>
      <section
        data-comparison-scene="custom-offset"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义偏移量</h4>
        <MpWatermark content="Maple" offset={[20, 20]}>
          <div style={{ width: "100%", height: 200 }} />
        </MpWatermark>
      </section>
      <section
        data-comparison-scene="custom-rotate"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义旋转角度</h4>
        <MpWatermark content="Maple" rotate={22} offset={[0, 20]}>
          <div style={{ width: "100%", height: 200 }} />
        </MpWatermark>
      </section>
    </div>
  );
}
