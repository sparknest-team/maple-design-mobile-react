import { useState, type CSSProperties } from "react";

const list = Array.from({ length: 26 }, (_, index) => String.fromCharCode(65 + index));

const anchorStyle: CSSProperties = {
  height: 42,
  display: "flex",
  alignItems: "center",
  padding: "0 12px",
  background: "var(--mp-tag-status-primary-background-color)",
  color: "var(--mp-tag-status-primary-text-color)",
  transition: "all 0.25s",
};

export default function IndexBarBasic() {
  const [active, setActive] = useState("A");

  return (
    <section>
      <h3 style={{ margin: "0 0 12px" }}>基本使用 · 当前 {active}</h3>
      <div style={{ position: "relative", transform: "translateZ(0)" }}>
        <div
          style={{
            height: 520,
            overflowY: "auto",
            overscrollBehavior: "contain",
            border: "1px solid var(--mp-sys-color-border-default)",
            borderRadius: 8,
          }}
        >
          <MpIndexBar
            aria-label="字母索引列表"
            stickyCssMode
            duration={300}
            onChange={value => setActive(String(value))}
          >
            {list.map(item => (
              <div key={item}>
                <MpIndexBar.Anchor index={item} style={anchorStyle}>
                  标题 {item}
                </MpIndexBar.Anchor>
                <MpCell>{item} 文本</MpCell>
                <MpCell>{item} 文本</MpCell>
              </div>
            ))}
          </MpIndexBar>
        </div>
      </div>
    </section>
  );
}
