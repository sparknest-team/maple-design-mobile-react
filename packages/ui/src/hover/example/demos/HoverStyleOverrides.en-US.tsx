import { useState } from "react";

export default function HoverStyleOverrides() {
  const [wide, setWide] = useState(false);

  return (
    <MpSpace direction="column" size={12}>
      <MpButton size="sm" variant="outline" aria-pressed={wide} onClick={() => setWide(value => !value)}>
        Use a wider base inset
      </MpButton>
      <MpHover value={{ padding: "16px", paddingLeft: "28px" }}>
        {ref => (
          <div ref={ref} style={{ display: "inline-block", border: "1px solid currentColor", paddingTop: 4, paddingLeft: wide ? 20 : 12 }}>
            Delivery preview spacing
          </div>
        )}
      </MpHover>
    </MpSpace>
  );
}
