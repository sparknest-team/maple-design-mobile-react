export default function LoadingAppearance() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="size" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Size</h4>
        <MpSpace align="center" justify="space-between">
          <MpLoading size="sm" />
          <MpLoading type="cube" size="sm" />
          <MpLoading type="wave" size="sm" />
          <MpLoading type="rect" size="sm" />
          <MpLoading type="disappear" size="sm" />
          <MpLoading size={32} />
        </MpSpace>
      </section>
      <section data-comparison-scene="color" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Color</h4>
        <MpSpace align="center" justify="space-between">
          <MpLoading color="var(--mp-sys-color-status-info)" />
          <MpLoading type="cube" color="var(--mp-sys-color-status-success)" />
          <MpLoading type="wave" color="var(--mp-sys-color-status-warning)" />
          <MpLoading type="rect" color="var(--mp-sys-color-status-danger)" />
          <MpLoading type="disappear" color="var(--mp-sys-color-content-disabled)" />
        </MpSpace>
      </section>
      <section data-comparison-scene="type" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Type</h4>
        <MpSpace align="center" justify="space-between">
          <MpLoading />
          <MpLoading type="cube" />
          <MpLoading type="wave" />
          <MpLoading type="rect" />
          <MpLoading type="disappear" />
        </MpSpace>
      </section>
    </div>
  );
}
