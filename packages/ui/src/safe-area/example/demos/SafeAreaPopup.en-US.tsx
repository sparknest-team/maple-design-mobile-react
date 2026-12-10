import { useState } from "react";

export default function SafeAreaPopup() {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [reversed, setReversed] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap size={8}>
        <MpButton variant="outline" aria-pressed={reversed} onClick={() => setReversed(value => !value)}>
          Swap left and right
        </MpButton>
        <MpButton onClick={() => setOpen(true)}>Open popup</MpButton>
      </MpSpace>
      <MpSafeArea ref={setHost} edges={[]} insets={{ left: reversed ? 12 : 44, right: reversed ? 44 : 12, bottom: 24 }}
        style={{ position: "relative", transform: "translateZ(0)", minHeight: 150, border: "1px solid currentColor" }}>
        {host && <MpPopup open={open} onOpenChange={setOpen} popupContainer={host} placement="bottom"
          overlay={false} lockScroll={false} aria-label="Delivery actions"
          safeAreaInsetLeft safeAreaInsetRight safeAreaInsetBottom>
          {({ close }) => <MpSafeArea edges={["left", "right", "bottom"]} tag="section" style={{ padding: 12 }}>
            <p style={{ margin: "0 0 8px" }}>The popup uses the insets of this region.</p>
            <MpButton size="sm" variant="outline" onClick={() => void close()}>Close popup</MpButton>
          </MpSafeArea>}
        </MpPopup>}
      </MpSafeArea>
    </MpSpace>
  );
}
