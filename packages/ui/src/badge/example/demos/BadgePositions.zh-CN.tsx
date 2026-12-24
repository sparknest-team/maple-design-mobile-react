import { useState } from "react";

const positions = [
  "top-right",
  "top-left",
  "bottom-right",
  "bottom-left",
  "left",
  "right",
] as const;
const inlinePositions = ["start", "end"] as const;

export default function BadgePositions() {
  const [offset, setOffset] = useState(0);
  const [dot, setDot] = useState(false);
  return (
    <MpSpace direction="column" size={24}>
      <MpSpace wrap>
        <MpButton onClick={() => setOffset((value) => value + 1)}>
          偏移 +1
        </MpButton>
        <MpButton onClick={() => setOffset((value) => value - 1)}>
          偏移 -1
        </MpButton>
        <MpButton onClick={() => setOffset(0)}>重置</MpButton>
        <MpSwitch
          value={dot}
          onValueChange={(value) => setDot(value === true)}
          aria-label="切换圆点"
        />
      </MpSpace>
      <output aria-live="polite">偏移量: {offset}px</output>
      <MpSpace wrap size={32}>
        {positions.map((position) => (
          <MpBadge
            key={position}
            position={position}
            content={100}
            dot={dot}
            offsetX={offset}
            offsetY={offset}
          >
            <span
              style={{
                display: "inline-block",
                padding: "12px",
                border: "1px solid currentColor",
              }}
            >
              {position}
            </span>
          </MpBadge>
        ))}
      </MpSpace>
      <MpSpace wrap size={24}>
        {inlinePositions.map((position) => (
          <MpBadge
            key={position}
            mode="inline"
            inlinePosition={position}
            content={9}
            dot={dot}
            offsetY={offset}
            description={position}
          />
        ))}
      </MpSpace>
    </MpSpace>
  );
}
