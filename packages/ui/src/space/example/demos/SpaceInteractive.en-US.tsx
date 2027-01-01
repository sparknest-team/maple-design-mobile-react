import { useState } from "react";
import type { SpaceProps } from "@maple-design/ui-react/space";

export default function SpaceInteractive() {
  const [direction, setDirection] = useState<NonNullable<SpaceProps["direction"]>>("row");
  const [gap, setGap] = useState(8);
  const [wrap, setWrap] = useState(false);
  const [count, setCount] = useState(3);
  return (
    <div>
      <MpSpace wrap size={8}>
        <MpButton onClick={() => setDirection(direction === "row" ? "column" : "row")}>
          Toggle direction
        </MpButton>
        <MpButton onClick={() => setGap(gap === 8 ? 24 : 8)}>Toggle gap</MpButton>
        <MpButton onClick={() => setWrap(!wrap)}>Toggle wrap</MpButton>
        <MpButton disabled={count >= 6} onClick={() => setCount(count + 1)}>
          Add item
        </MpButton>
        <MpButton disabled={count <= 1} onClick={() => setCount(count - 1)}>
          Remove item
        </MpButton>
      </MpSpace>
      <p aria-live="polite">
        {direction} / gap {gap} / wrap {String(wrap)} / items {count}
      </p>
      <div style={{ maxWidth: "100%", overflow: "auto" }}>
        <MpSpace
          data-demo-layout
          direction={direction}
          size={[8, gap]}
          wrap={wrap}
          style={{ width: 260, maxWidth: "100%" }}
        >
          {Array.from({ length: count }, (_, index) => (
            <div
              key={index}
              style={{
                width: 72,
                padding: 8,
                boxSizing: "border-box",
                border: "1px solid currentColor",
              }}
            >
              Item {index + 1}
            </div>
          ))}
        </MpSpace>
      </div>
    </div>
  );
}
