import { useState } from "react";
import { useHoverOverlay } from "@maple-design/ui-react/hover";

export default function HoverLifecycle() {
  const [pickup, setPickup] = useState(false);
  const { hovering, handleHovering } = useHoverOverlay();

  return (
    <MpSpace direction="column" size={12}>
      <MpButton size="sm" variant="outline" onClick={() => setPickup(value => !value)}>
        更换预览目标
      </MpButton>
      <MpHover value={handleHovering}>
        {ref => (
          <div
            key={pickup ? "pickup" : "delivery"}
            ref={ref}
            style={{ position: "relative", padding: 12, border: "1px solid var(--mp-color-border-2)", borderRadius: 6 }}
          >
            {pickup ? "自提预览" : "配送预览"}
            <MpHover.Overlay hovering={hovering} />
          </div>
        )}
      </MpHover>
      <output>{hovering ? "指针位于预览上" : "指针已离开预览"}</output>
    </MpSpace>
  );
}
