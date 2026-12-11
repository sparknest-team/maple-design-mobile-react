import { useState } from "react";

export default function ButtonFeedback() {
  const [ripple, setRipple] = useState(true);
  const [elevation, setElevation] = useState(0);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox
          checked={ripple}
          onValueChange={(next) => setRipple(next === true)}
        >
          水波反馈
        </MpCheckbox>
        <label>
          阴影层级
          <MpInputNumber
            value={elevation}
            onValueChange={(n) => setElevation(typeof n === "number" ? n : 0)}
            min={0}
            max={24}
            aria-label="按钮阴影层级"
          />
        </label>
      </MpSpace>
      <MpButton variant="default" ripple={ripple} elevation={elevation}>
        点击比较反馈
      </MpButton>
    </MpSpace>
  );
}
