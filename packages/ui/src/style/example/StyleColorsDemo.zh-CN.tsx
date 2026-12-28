import { useState } from "react";
import "@maple-design/ui-react/style";

export default function StyleColorsDemo() {
  const [dark, setDark] = useState(false);
  return (
    <MpThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="配送卡片颜色示例">
      <div className="mp-surface-page" style={{ padding: 16 }}>
        <div className="mp-surface-raised mp-border-default" style={{ border: "1px solid", borderRadius: 8, padding: 16 }}>
          <h3 className="mp-content-primary" style={{ margin: 0 }}>包裹已发出</h3>
          <p className="mp-content-secondary">预计周四送达。</p>
          <MpButton variant="outline" aria-pressed={dark} onClick={() => setDark(value => !value)}>
            暗色背景
          </MpButton>
        </div>
      </div>
    </MpThemeProvider>
  );
}
