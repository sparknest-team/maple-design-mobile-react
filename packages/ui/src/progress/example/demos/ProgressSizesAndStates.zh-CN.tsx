export default function ProgressSizesAndStates() {
  const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
  const statuses = [
    "default",
    "primary",
    "secondary",
    "tertiary",
    "info",
    "success",
    "warning",
    "danger",
  ] as const;
  const bounds = { minWidth: 0, maxWidth: "100%" };
  const title = { margin: "0 0 12px", fontSize: 14 };
  return (
    <div style={{ display: "grid", gap: 24, ...bounds }}>
      <section data-comparison-scene="size" style={bounds}>
        <h4 style={title}>五档与自定义尺寸</h4>
        <MpSpace direction="column" size="16px">
          {sizes.map((size) => (
            <MpSpace key={size} wrap size="16px" align="center">
              <span>{size}</span>
              <MpProgress size={size} percent={42} />
              <MpProgress mode="circle" size={size} percent={42} />
            </MpSpace>
          ))}
          <MpProgress size={10} percent={12.5} />
          <MpProgress size="0.75rem" strokeWidth={6} percent={60} />
          <MpProgress mode="circle" size="6rem" percent={75} />
        </MpSpace>
      </section>
      <section data-comparison-scene="status" style={bounds}>
        <h4 style={title}>八种状态</h4>
        <MpSpace direction="column" size="16px">
          {statuses.map((status) => (
            <MpProgress
              key={status}
              status={status}
              percent={60}
              text={status}
            />
          ))}
          <MpProgress percent={100} />
        </MpSpace>
      </section>
    </div>
  );
}
