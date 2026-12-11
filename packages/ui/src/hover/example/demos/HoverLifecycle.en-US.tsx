import { useState } from "react";
import { useHoverOverlay } from "@maple-design/ui-react/hover";

export default function HoverLifecycle() {
  const [pickup, setPickup] = useState(false);
  const { hovering, handleHovering } = useHoverOverlay();

  return (
    <MpSpace direction="column" size={12}>
      <MpButton size="sm" variant="outline" onClick={() => setPickup(value => !value)}>
        Replace preview target
      </MpButton>
      <MpHover value={handleHovering}>
        {ref => (
          <div
            key={pickup ? "pickup" : "delivery"}
            ref={ref}
            style={{ position: "relative", padding: 12, border: "1px solid var(--mp-color-border-2)", borderRadius: 6 }}
          >
            {pickup ? "Pickup preview" : "Delivery preview"}
            <MpHover.Overlay hovering={hovering} />
          </div>
        )}
      </MpHover>
      <output>{hovering ? "Pointer over preview" : "Pointer outside preview"}</output>
    </MpSpace>
  );
}
