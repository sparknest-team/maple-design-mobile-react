import { useState } from "react";
import { useHoverOverlay } from "@maple-design/ui-react/hover";

export default function DeliveryHover() {
  const { hovering, handleHovering } = useHoverOverlay();
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpHover value={handleHovering}>
        {ref => (
          <MpButton
            ref={ref}
            variant="outline"
            aria-expanded={open}
            onClick={() => setOpen(value => !value)}
            style={{ position: "relative" }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            配送详情
            <MpHover.Overlay hovering={hovering} focusing={focused} />
          </MpButton>
        )}
      </MpHover>
      {open && <p style={{ margin: 0 }}>配送需要两个工作日。</p>}
      <MpHover
        device="desktop"
        value={{ color: "teal", textDecoration: "underline" }}
      >
        {ref => <span ref={ref}>配送范围</span>}
      </MpHover>
    </MpSpace>
  );
}
