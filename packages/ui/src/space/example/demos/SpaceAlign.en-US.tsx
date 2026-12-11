const cases = [
  { scene: "right-align", title: "Right Align", justify: "flex-end" },
  { scene: "center", title: "Align Center", justify: "center" },
  { scene: "between", title: "Space Between", justify: "space-between" },
] as const;

export default function SpaceAlign() {
  return (
    <div className="demo-comparison" style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      {cases.map(({ scene, title, justify }, index) => (
        <section key={scene} className={`demo-comparison-case demo-comparison-case--${index + 1}`}
          data-comparison-scene={scene} style={{ minWidth: 0, maxWidth: "100%", margin: 0 }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14, lineHeight: 1.25, fontWeight: 600 }}>{title}</h4>
          <MpSpace justify={justify} size={["2.666vmin", "2.666vmin"]}>
            <MpButton>Button1</MpButton>
            <MpButton>Button2</MpButton>
          </MpSpace>
        </section>
      ))}
    </div>
  );
}
