import { useState } from "react";
import "@maple-design/ui-react/style";

export default function ScopedStyles() {
  const [dark, setDark] = useState(false);

  return (
    <MpThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="Scoped theme example">
      <div className="mp-bg-2 mp-elevation--2" style={{ borderRadius: 8, padding: 16 }}>
        <h3 className="mp-text-1" style={{
          margin: 0,
          fontSize: "var(--mp-sys-font-size-lg)",
          fontWeight: "var(--mp-sys-font-weight-semibold)",
        }}>Delivery status</h3>
        <p className="mp-text-2">Your parcel is ready for pickup.</p>
        <MpButton variant="outline" aria-pressed={dark} onClick={() => setDark(value => !value)}>
          Dark mode
        </MpButton>
      </div>
    </MpThemeProvider>
  );
}
