import { useState } from "react";
import "@maple-design/ui-react/style";

export default function StyleColorsDemo() {
  const [dark, setDark] = useState(false);
  return (
    <MpThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="Delivery card colors">
      <div className="mp-surface-page" style={{ padding: 16 }}>
        <div className="mp-surface-raised mp-border-default" style={{ border: "1px solid", borderRadius: 8, padding: 16 }}>
          <h3 className="mp-content-primary" style={{ margin: 0 }}>Parcel dispatched</h3>
          <p className="mp-content-secondary">Expected delivery on Thursday.</p>
          <MpButton variant="outline" aria-pressed={dark} onClick={() => setDark(value => !value)}>
            Dark background
          </MpButton>
        </div>
      </div>
    </MpThemeProvider>
  );
}
