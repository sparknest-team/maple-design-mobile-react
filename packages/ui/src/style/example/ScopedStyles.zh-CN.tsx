import { useState } from "react";
import "@maple-design/ui-react/style";

export default function ScopedStyles() {
  const [dark, setDark] = useState(false);

  return (
    <MpThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="局部主题示例">
      <div className="mp-bg-2 mp-elevation--2" style={{ borderRadius: 8, padding: 16 }}>
        <h3 className="mp-text-1" style={{
          margin: 0,
          fontSize: "var(--mp-sys-font-size-lg)",
          fontWeight: "var(--mp-sys-font-weight-semibold)",
        }}>配送状态</h3>
        <p className="mp-text-2">包裹已送达自提点。</p>
        <MpButton variant="outline" aria-pressed={dark} onClick={() => setDark(value => !value)}>
          暗色模式
        </MpButton>
      </div>
    </MpThemeProvider>
  );
}
