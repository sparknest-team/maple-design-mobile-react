import { useState } from "react";

export default function ButtonFeedback() {
  const [ripple, setRipple] = useState(true);
  const [elevation, setElevation] = useState(0);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox
          checked={ripple}
          onChange={(next) => setRipple(next === true)}
        >
          Ripple
        </MpCheckbox>
        <label>
          Elevation
          <MpInputNumber
            value={elevation}
            onChange={(n) => setElevation(typeof n === "number" ? n : 0)}
            min={0}
            max={24}
            aria-label="Button elevation"
          />
        </label>
      </MpSpace>
      <MpButton variant="default" ripple={ripple} elevation={elevation}>
        Click to compare feedback
      </MpButton>
    </MpSpace>
  );
}
