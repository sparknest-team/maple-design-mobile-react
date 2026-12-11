const presets = ["xs", "sm", "md", "lg", "xl"] as const;
export default function DividerLine() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Spacing & Inset</h4>
        <div>
          {presets.map((size) => (
            <div key={size}>
              <code>
                inset="{size}" spacing="{size}"
              </code>
              <MpDivider inset={size} spacing={size} />
            </div>
          ))}
          <p>Number · inset=24, spacing=16</p>
          <MpDivider inset={24} spacing={16} />
          <p>CSS length · inset=2rem</p>
          <MpDivider inset="2rem" />
          <p>Asymmetric · inset=[8, 32], spacing=[12, 24]</p>
          <MpDivider inset={[8, 32]} spacing={[12, 24]} />
          <p>Vertical · inset=[8, 24], spacing=[12, 20]</p>
          <div style={{ display: "flex", alignItems: "center", height: 96 }}>
            <span>Before</span>
            <MpDivider
              orientation="vertical"
              inset={[8, 24]}
              spacing={[12, 20]}
            />
            <span>After</span>
          </div>
        </div>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="type"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Line Style</h4>
        <div>
          <p>solid</p>
          <MpDivider />
          <p>dashed</p>
          <MpDivider type="dashed" />
          <p>dotted</p>
          <MpDivider type="dotted" />
          <p>double · 3px</p>
          <MpDivider type="double" thickness={3} />
        </div>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="color"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          Color, Thickness & Opacity
        </h4>
        <div>
          <p>Theme color</p>
          <MpDivider color="var(--mp-sys-color-action-primary)" />
          <p>Thickness · 3px</p>
          <MpDivider thickness={3} />
          <p>Half opacity · 0.5</p>
          <MpDivider thickness={3} opacity={0.5} />
          <p>Zero opacity preserves spacing</p>
          <MpDivider opacity={0} />
          <p>Hairline overrides thickness</p>
          <MpDivider hairline thickness={4} />
        </div>
      </section>
    </div>
  );
}
