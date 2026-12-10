import { useState } from "react";

const placements = [
  "top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end",
  "right", "right-start", "right-end", "left", "left-start", "left-end",
] as const;

export default function TooltipPlacement() {
  const [placement, setPlacement] = useState<(typeof placements)[number]>("top");
  return (
    <>
      <MpFormItem layout="vertical" size="sm" label="placementValue">
        <MpSelect aria-label="placementValue" value={placement} hint={false}
          options={placements.map(value => ({ label: value, value }))}
          onValueChange={value => setPlacement(value as typeof placement)} />
      </MpFormItem>
      <div style={{ height: 250, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <MpTooltip content="Tooltip" placement={placement}>
          <MpButton status="primary" aria-label="Show tooltip"><MIconStarFill /></MpButton>
        </MpTooltip>
      </div>
    </>
  );
}
