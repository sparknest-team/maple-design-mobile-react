import "@maple-design/ui-react/utilities/style";

const statusColors = ["primary", "success", "warning", "danger", "info"] as const;
const textLevels = [1, 2, 3, 4] as const;
const spaceSamples = [
  { cls: "mp-mt-16 mp-px-8", label: "mp-mt-16 mp-px-8", style: { marginTop: 16, paddingInline: 8, borderRadius: 4 } },
  { cls: "mp-p-16", label: "mp-p-16", style: { padding: 16, borderRadius: 4 } },
  { cls: "mp-mx-24 mp-my-8", label: "mp-mx-24 mp-my-8", style: { margin: "8px 24px", borderRadius: 4 } },
] as const;
const roundedSamples = [
  { cls: "mp-rounded-sm", radius: 4 },
  { cls: "mp-rounded-md", radius: 6 },
  { cls: "mp-rounded-lg", radius: 8 },
] as const;

export default function UtilitiesExample() {
  return (
    <div className="utilities-demo mp-px-16 mp-py-16" style={{ padding: 16 }}>
      <div className="mp-content-primary mp-mb-8" style={{ marginBottom: 8 }}>Color</div>
      <div className="mp-flex mp-flex-wrap mp-items-center" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
        {statusColors.map(name => (
          <div
            key={name}
            className={`mp-px-8 mp-py-4 mp-rounded-sm mp-${name} mp-bg-${name}`}
            style={{ padding: "4px 8px", borderRadius: 4 }}
          >
            mp-{name}
          </div>
        ))}
      </div>

      <div className="mp-flex mp-flex-wrap mp-mt-16" style={{ display: "flex", flexWrap: "wrap", marginTop: 16, gap: 8 }}>
        {textLevels.map(n => (
          <div key={`t-${n}`} className={`mp-text-${n}`}>mp-text-{n}</div>
        ))}
      </div>

      <div className="mp-flex mp-flex-wrap mp-mt-8" style={{ display: "flex", flexWrap: "wrap", marginTop: 8, gap: 8 }}>
        {textLevels.map(n => (
          <div
            key={`f-${n}`}
            className={`mp-px-8 mp-py-4 mp-rounded-sm mp-fill-${n}`}
            style={{ padding: "4px 8px", borderRadius: 4 }}
          >
            mp-fill-{n}
          </div>
        ))}
      </div>

      <div className="mp-flex mp-flex-wrap mp-mt-8" style={{ display: "flex", flexWrap: "wrap", marginTop: 8, gap: 8 }}>
        {([0, 1, 2] as const).map(n => (
          <div
            key={`bg-${n}`}
            className={`mp-px-8 mp-py-4 mp-rounded-sm mp-border-default mp-bg-${n}`}
            style={{ padding: "4px 8px", borderRadius: 4, borderWidth: 1, borderStyle: "solid" }}
          >
            mp-bg-{n}
          </div>
        ))}
      </div>

      <div className="mp-content-primary mp-mt-24 mp-mb-8" style={{ marginTop: 24, marginBottom: 8 }}>Spacing</div>
      <div className="mp-fill-subtle mp-rounded-md mp-p-8" style={{ padding: 8, borderRadius: 6, display: "flow-root" }}>
        {spaceSamples.map(item => (
          <div key={item.label} className={`mp-bg-primary mp-rounded-sm ${item.cls}`} style={item.style}>
            {item.label}
          </div>
        ))}
      </div>

      <div className="mp-content-primary mp-mt-24 mp-mb-8" style={{ marginTop: 24, marginBottom: 8 }}>Flex</div>
      <div
        className="mp-flex mp-flex-row mp-justify-between mp-items-center mp-surface-muted mp-rounded-md mp-px-16 mp-py-8"
        style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderRadius: 6, padding: "8px 16px" }}
      >
        <span className="mp-content-primary">start</span>
        <span className="mp-content-tertiary">space-between</span>
        <span className="mp-primary">end</span>
      </div>

      <div className="mp-content-primary mp-mt-24 mp-mb-8" style={{ marginTop: 24, marginBottom: 8 }}>Rounded</div>
      <div className="mp-flex mp-flex-col" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {roundedSamples.map(item => (
          <div
            key={item.cls}
            className={`mp-surface-page ${item.cls} mp-px-16 mp-py-8`}
            style={{ padding: "8px 16px", borderRadius: item.radius }}
          >
            {item.cls}
          </div>
        ))}
      </div>
    </div>
  );
}
