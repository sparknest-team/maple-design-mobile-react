export default function SkeletonShapes() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="custom-rows-width"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义段落宽度</h4>
        <MpSkeleton title rows={3} rowsWidth={["200px", "100px", "50px"]}>
          加载的数据
        </MpSkeleton>
      </section>
      <section
        data-comparison-scene="display-card"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>显示卡片</h4>
        <MpSkeleton title avatar card rows={3}>
          加载的数据
        </MpSkeleton>
      </section>
    </div>
  );
}
