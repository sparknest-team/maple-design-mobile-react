import "@maple-design/ui-react/utilities/style";
import type { CSSProperties } from "react";

const boxBaseStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  background: "var(--mp-sys-color-action-primary)",
  borderRadius: 4,
  fontSize: 12,
};

export default function AtomicUsageDemo() {
  return (
    <div className="mp-px-16 mp-py-16" style={{ padding: 16 }}>
      <div className="mp-content-tertiary mp-mb-8" style={{ marginBottom: 8 }}>Flex · 间距 · 省略</div>
      <div
        className="mp-flex mp-items-center mp-justify-between mp-gap-8 mp-rounded-md"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          borderRadius: 6,
          background: "var(--mp-sys-color-action-primary)",
          padding: "8px 12px",
        }}
      >
        <span className="mp-text-white" style={{ color: "#fff" }}>start</span>
        <span
          className="mp-text-white mp-truncate"
          style={{
            color: "#fff",
            maxWidth: 96,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          很长很长很长的标题
        </span>
      </div>

      <div className="mp-content-tertiary mp-mt-24 mp-mb-8" style={{ marginTop: 24, marginBottom: 8 }}>尺寸 · 1 = 1px</div>
      <div className="mp-flex mp-items-end mp-gap-8" style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
        {([24, 40, 56] as const).map(size => (
          <div key={size} className={`mp-h-${size} mp-w-${size}`} style={{ ...boxBaseStyle, width: size, height: size }}>
            {size}
          </div>
        ))}
      </div>

      <div className="mp-content-tertiary mp-mt-24 mp-mb-8" style={{ marginTop: 24, marginBottom: 8 }}>line-clamp-2</div>
      <div
        className="mp-line-clamp-2 mp-rounded-md mp-bg-info mp-p-12"
        style={{
          borderRadius: 6,
          padding: 12,
          background: "var(--mp-sys-color-status-info)",
          color: "#fff",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        两行省略示例。后面这些文字会被截断，用来确认多行省略类是否生效。后面这些文字会被截断。
      </div>
    </div>
  );
}
