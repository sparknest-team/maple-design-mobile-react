export default function SkeletonShapes() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="custom-rows-width"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Custom Rows Width</h4>
        <MpSkeleton title rows={3} rowsWidth={["200px", "100px", "50px"]}>
          Loaded data
        </MpSkeleton>
      </section>
      <section
        data-comparison-scene="display-card"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Display Card</h4>
        <MpSkeleton title avatar card rows={3}>
          Loaded data
        </MpSkeleton>
      </section>
    </div>
  );
}
