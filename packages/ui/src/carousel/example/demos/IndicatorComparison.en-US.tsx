import { useState } from "react";

const slides = ["#286b72", "#4b5694", "#965734"].map((color, index) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="240"><rect width="640" height="240" fill="${color}"/><text x="320" y="130" text-anchor="middle" fill="white" font-size="36">Slide ${index + 1}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
});

const groups = [
  {
    name: "indicator-type",
    title: "Indicator types",
    values: [
      { label: "dot", type: "dot", position: "bottom" },
      { label: "line", type: "line", position: "bottom" },
      { label: "slider", type: "slider", position: "bottom" },
    ],
  },
  {
    name: "indicator-position",
    title: "Indicator positions",
    values: [
      { label: "top", type: "dot", position: "top" },
      { label: "outer", type: "dot", position: "outer" },
    ],
  },
] as const;

const bounds = { minWidth: 0, maxWidth: "100%" };
const codeStyle = {
  background: "var(--vp-c-grey-soft, #8e96aa24)",
  padding: "3px 6px",
  borderRadius: 4,
  fontSize: "0.875em",
  fontFamily: 'ui-monospace, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
};
const caption = { margin: "0 0 8px" };

export default function IndicatorComparison() {
  const [current, setCurrent] = useState(1);
  return (
    <div style={{ ...bounds, display: "grid", gap: 24 }}>
      <p style={caption} role="status">Slide: {current}</p>
      {groups.map(group => (
        <section key={group.name} data-comparison-scene={group.name} style={bounds}>
          <h4 style={{ ...caption, fontSize: "1.15rem", fontWeight: 600, lineHeight: 1.25 }}>{group.title}</h4>
          <div style={{ ...bounds, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 16 }}>
            {group.values.map(preset => (
              <div key={preset.label} style={bounds}>
                <p style={caption}><code style={codeStyle}>{preset.label}</code></p>
                <MpCarousel
                  aria-label={preset.label}
                  value={current}
                  onValueChange={setCurrent}
                  height={150}
                  indicatorType={preset.type}
                  indicatorPosition={preset.position}
                >
                  {slides.map((src, index) => (
                    <MpCarousel.Item key={src}>
                      <MpImage
                        src={src}
                        alt={`Slide ${index + 1}`}
                        width="100%"
                        height="100%"
                        objectFit="cover"
                        previewDisabled
                        style={{ pointerEvents: "none" }}
                      />
                    </MpCarousel.Item>
                  ))}
                </MpCarousel>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
