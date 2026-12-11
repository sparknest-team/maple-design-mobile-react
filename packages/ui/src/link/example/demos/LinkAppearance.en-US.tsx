const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function LinkAppearance() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Sizes</h4>
        <MpSpace direction="column" size="md">
          {sizes.map((size) => (
            <MpSpace key={size} wrap size="md" align="center">
              <MpLink size={size} status="primary">
                {size} Link
              </MpLink>
              <MpLink size={size} status="primary" icon>
                {size} Icon
              </MpLink>
              <MpLink size={size} loading>
                {size} Loading
              </MpLink>
            </MpSpace>
          ))}
        </MpSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="semantic-status"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Semantic Status</h4>
        <MpSpace wrap size="sm">
          <MpLink>Default link</MpLink>
          <MpLink status="primary">Primary link</MpLink>
          <MpLink status="secondary">Secondary link</MpLink>
          <MpLink status="tertiary">Tertiary link</MpLink>
          <MpLink status="info">Info link</MpLink>
          <MpLink status="success">Success link</MpLink>
          <MpLink status="warning">Warning link</MpLink>
          <MpLink status="danger">Danger link</MpLink>
        </MpSpace>
      </section>
    </div>
  );
}
