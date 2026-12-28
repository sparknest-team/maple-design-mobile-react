import { useState } from "react";
import type { CSSProperties } from "react";

const options = [
  { value: "top-left", label: "top-left" },
  { value: "top-right", label: "top-right" },
  { value: "bottom-left", label: "bottom-left" },
  { value: "bottom-right", label: "bottom-right" },
] as const;

export default function FabPosition() {
  const [position, setPosition] = useState<(typeof options)[number]["value"]>("bottom-right");
  return (
    <>
      <MpRadioGroup
        aria-label="Position"
        options={[...options]}
        value={position}
        onValueChange={(value) => setPosition(value as typeof position)}
      />
      <div
        style={
          {
            position: "relative",
            minHeight: 210,
            overflow: "hidden",
            border: "1px dashed var(--mp-sys-color-border-default)",
            borderRadius: 8,
            marginTop: 16,
            boxSizing: "content-box",
            "--mp-fab-top": "16px",
          } as CSSProperties
        }
      >
        <MpFab fixed={false} popupContainer={false} position={position} />
      </div>
    </>
  );
}
