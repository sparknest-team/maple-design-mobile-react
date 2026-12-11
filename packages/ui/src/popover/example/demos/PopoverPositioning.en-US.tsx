import { useState } from "react";

const placements = [
  "top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end",
  "right", "right-start", "right-end", "left", "left-start", "left-end",
] as const;

const headingStyle = { margin: "0 0 12px", fontSize: 14 };
const content = (
  <>
    <MpCell>Item</MpCell>
    <MpCell>Item</MpCell>
    <MpCell>Item</MpCell>
  </>
);

export default function PopoverPositioning() {
  const [placement, setPlacement] = useState<(typeof placements)[number]>("bottom-start");
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section>
        <h4 style={headingStyle}>Placement and offset</h4>
        <MpFormItem layout="vertical" size="sm" label="placementValue">
          <MpSelect aria-label="placementValue" value={placement} hint={false}
            options={placements.map(value => ({ label: value, value }))}
            onValueChange={value => setPlacement(value as typeof placement)} />
        </MpFormItem>
        <div style={{ height: 250, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <MpPopover placement={placement} content={content}>
            <MpButton status="primary" aria-label="Open popover"><MIconStarFill /></MpButton>
          </MpPopover>
        </div>
      </section>
      <section>
        <h4 style={headingStyle}>Placement and offset</h4>
        <MpPopover popupTranslate={[36, 18]} content={content}>
          <MpButton status="primary">Offset</MpButton>
        </MpPopover>
      </section>
      <section>
        <h4 style={headingStyle}>Placement and offset</h4>
        <MpPopover autoFitPopupWidth content={content}>
          <MpButton status="primary">Match trigger width</MpButton>
        </MpPopover>
      </section>
    </div>
  );
}
