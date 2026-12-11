const presets = ["xs", "sm", "md", "lg", "xl"] as const;
export default function DividerLine() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>间距与缩进</h4>
        <div>
          {presets.map((size) => (
            <div key={size}>
              <code>
                inset="{size}" spacing="{size}"
              </code>
              <MpDivider inset={size} spacing={size} />
            </div>
          ))}
          <p>数值 · inset=24, spacing=16</p>
          <MpDivider inset={24} spacing={16} />
          <p>CSS 长度 · inset=2rem</p>
          <MpDivider inset="2rem" />
          <p>非对称 · inset=[8, 32], spacing=[12, 24]</p>
          <MpDivider inset={[8, 32]} spacing={[12, 24]} />
          <p>竖直 · inset=[8, 24], spacing=[12, 20]</p>
          <div style={{ display: "flex", alignItems: "center", height: 96 }}>
            <span>之前</span>
            <MpDivider
              orientation="vertical"
              inset={[8, 24]}
              spacing={[12, 20]}
            />
            <span>之后</span>
          </div>
        </div>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="type"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>线型</h4>
        <div>
          <p>实线</p>
          <MpDivider />
          <p>虚线</p>
          <MpDivider type="dashed" />
          <p>点线</p>
          <MpDivider type="dotted" />
          <p>双线 · 3px</p>
          <MpDivider type="double" thickness={3} />
        </div>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="color"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>颜色、线宽与透明度</h4>
        <div>
          <p>主题色</p>
          <MpDivider color="var(--mp-sys-color-action-primary)" />
          <p>线宽 · 3px</p>
          <MpDivider thickness={3} />
          <p>半透明 · 0.5</p>
          <MpDivider thickness={3} opacity={0.5} />
          <p>隐藏线条，保留间距</p>
          <MpDivider opacity={0} />
          <p>细线优先</p>
          <MpDivider hairline thickness={4} />
        </div>
      </section>
    </div>
  );
}
