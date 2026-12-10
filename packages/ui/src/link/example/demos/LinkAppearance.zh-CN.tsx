const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function LinkAppearance() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          <span>五种尺寸</span>
        </h4>
        <MpSpace direction="column" size="md">
          {sizes.map((size) => (
            <MpSpace key={size} wrap size="md" align="center">
              <MpLink size={size} status="primary">
                {size} 链接
              </MpLink>
              <MpLink size={size} status="primary" icon>
                {size} 图标
              </MpLink>
              <MpLink size={size} loading>
                {size} 加载中
              </MpLink>
            </MpSpace>
          ))}
        </MpSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="semantic-status"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          <span>语义状态</span>
        </h4>
        <MpSpace wrap size="sm">
          <MpLink>默认链接</MpLink>
          <MpLink status="primary">主要链接</MpLink>
          <MpLink status="secondary">次要链接</MpLink>
          <MpLink status="tertiary">三级链接</MpLink>
          <MpLink status="info">信息链接</MpLink>
          <MpLink status="success">成功链接</MpLink>
          <MpLink status="warning">警告链接</MpLink>
          <MpLink status="danger">危险链接</MpLink>
        </MpSpace>
      </section>
    </div>
  );
}
