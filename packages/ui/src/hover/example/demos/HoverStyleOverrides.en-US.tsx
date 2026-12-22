import { useState } from "react";

export default function HoverStyleOverrides() {
  const [wide, setWide] = useState(false);

  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={wide} onValueChange={next => setWide(next === true)}>
        Use a wider base inset
      </MpCheckbox>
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
