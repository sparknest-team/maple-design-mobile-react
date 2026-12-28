import "@maple-design/ui-react/utilities/style";
import { useEffect, useState, type CSSProperties } from "react";

const bgItems: Array<{ cls: string; style: CSSProperties }> = [
  { cls: "mp-bg-body", style: { background: "var(--mp-sys-color-surface-page)", color: "var(--mp-sys-color-content-primary)" } },
  { cls: "mp-bg-primary", style: { background: "var(--mp-sys-color-action-primary)", color: "#fff" } },
  { cls: "mp-bg-info", style: { background: "var(--mp-sys-color-status-info)", color: "#fff" } },
  { cls: "mp-bg-success", style: { background: "var(--mp-sys-color-status-success)", color: "#fff" } },
  { cls: "mp-bg-warning", style: { background: "var(--mp-sys-color-status-warning)", color: "#fff" } },
  { cls: "mp-bg-danger", style: { background: "var(--mp-sys-color-status-danger)", color: "#fff" } },
];

const fonts = [
  { className: "mp-text-xs", size: "var(--mp-font-size-xs)" },
  { className: "mp-text-sm", size: "var(--mp-font-size-sm)" },
  { className: "mp-text-md", size: "var(--mp-font-size-md)" },
  { className: "mp-text-lg", size: "var(--mp-font-size-lg)" },
] as const;

const spacingItems: Array<{ label: string; cls: string; padding: string }> = [
  { label: "mp-p-4 · 4px", cls: "mp-p-4", padding: "4px" },
  { label: "mp-p-8 · 8px", cls: "mp-p-8", padding: "8px" },
  { label: "mp-p-16 · 16px", cls: "mp-p-16", padding: "16px" },
  { label: "mp-px-24 mp-py-8 · 24px / 8px", cls: "mp-px-24 mp-py-8", padding: "8px 24px" },
];

function resolveBreakpoint(w: number) {
  if (w >= 1920) return "xl";
  if (w >= 1200) return "lg";
  if (w >= 992) return "md";
  if (w >= 768) return "sm";
  return "base";
}

function resolveBannerBackground(bp: string) {
  if (bp === "xl") return "var(--mp-sys-color-status-success)";
  if (bp === "lg") return "var(--mp-sys-color-status-danger)";
  if (bp === "md") return "var(--mp-sys-color-status-warning)";
  if (bp === "sm") return "var(--mp-sys-color-status-info)";
  return "var(--mp-sys-color-action-primary)";
}

export default function AtomicCssDemo() {
  const [width, setWidth] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 0));

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const active = resolveBreakpoint(width);

  return (
    <div className="mp-px-16 mp-py-16" style={{ padding: 16, fontSize: 13 }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginBottom: 24,
          padding: 16,
          border: "1px solid var(--mp-sys-color-border-default)",
          borderRadius: 8,
          background: "var(--mp-sys-color-surface-page)",
        }}
      >
        <div style={{ color: "var(--mp-sys-color-content-primary)", fontSize: "var(--mp-font-size-lg)", fontWeight: 600 }}>
          First standalone card
        </div>
        <div style={{ color: "var(--mp-sys-color-content-tertiary)" }}>Combine utility classes to lay out the example.</div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            padding: 12,
            borderRadius: 6,
            background: "var(--mp-sys-color-fill-subtle)",
          }}
        >
          <code style={{ color: "var(--mp-sys-color-content-secondary)", fontSize: 11 }}>mp-flex mp-items-center mp-gap-8</code>
          <span style={{ color: "var(--mp-sys-color-status-success)" }}>Success</span>
        </div>
        <MpButton ripple={false} status="primary">
          mp-bg-primary · hover:mp-opacity-80
        </MpButton>
      </div>

      <div className="mp-content-tertiary" style={{ marginBottom: 4 }}>Preset color (equivalent preview)</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {bgItems.map(item => (
          <div
            key={item.cls}
            style={{
              minWidth: 96,
              padding: 8,
              borderRadius: 4,
              textAlign: "center",
              fontSize: 11,
              border: "1px solid var(--mp-sys-color-border-default)",
              ...item.style,
            }}
          >
            {item.cls}
          </div>
        ))}
      </div>

      <div className="mp-content-tertiary" style={{ marginTop: 24, marginBottom: 4 }}>Preset font size</div>
      {fonts.map(f => (
        <div key={f.className} style={{ color: "var(--mp-sys-color-content-primary)", marginBottom: 4, fontSize: f.size }}>
          <code style={{ fontSize: 11, color: "var(--mp-sys-color-content-tertiary)" }}>{f.className}</code>
        </div>
      ))}

      <div className="mp-content-tertiary" style={{ marginTop: 24, marginBottom: 4 }}>Numeric spacing · 1 = 1px</div>
      <div style={{ display: "grid", gap: 12 }}>
        {spacingItems.map(item => (
          <div key={item.label} style={{ display: "grid", gridTemplateColumns: "minmax(140px, 1fr) 1.4fr", alignItems: "center", gap: 12 }}>
            <code>{item.label}</code>
            <div style={{ background: "var(--mp-sys-color-fill-subtle)", borderRadius: 4 }}>
              <div className={item.cls} style={{ width: "fit-content", color: "#fff", background: "var(--mp-sys-color-action-primary)", padding: item.padding }}>
                Content
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mp-content-tertiary" style={{ marginTop: 24, marginBottom: 4 }}>Breakpoint · Active {active}</div>
      <div style={{ padding: 12, borderRadius: 4, color: "#fff", background: resolveBannerBackground(active) }}>
        mp-bg-primary · sm:info · md:warning · lg:danger · xl:success
      </div>

      <div className="mp-content-tertiary" style={{ marginTop: 24, marginBottom: 4 }}>Group</div>
      <div style={{ padding: 12, borderRadius: 8, background: "var(--mp-sys-color-surface-page)", border: "1px solid var(--mp-sys-color-border-default)" }}>
        <span style={{ color: "var(--mp-sys-color-content-primary)" }}>mp-text-primary</span>
        <div
          style={{
            marginTop: 8,
            padding: 10,
            borderRadius: 4,
            color: "#fff",
            background: "var(--mp-sys-color-action-primary)",
            fontSize: "var(--mp-font-size-md)",
          }}
        >
          mp-text-md + mp-bg-primary
        </div>
      </div>
    </div>
  );
}
