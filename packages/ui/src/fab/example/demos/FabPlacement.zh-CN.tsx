import { useState } from "react";
import type { CSSProperties } from "react";

const options = [
  { value: "top", label: "top" },
  { value: "right", label: "right" },
  { value: "bottom", label: "bottom" },
  { value: "left", label: "left" },
] as const;

const positions = {
  top: "bottom-right",
  right: "bottom-left",
  bottom: "top-right",
  left: "bottom-right",
} as const;

export default function FabPlacement() {
  const [placement, setPlacement] = useState<(typeof options)[number]["value"]>("top");
  return (
    <>
      <MpRadioGroup
        aria-label="菜单方向"
        options={[...options]}
        value={placement}
        onValueChange={(value) => setPlacement(value as typeof placement)}
      />
      <div
        style={
          {
            position: "relative",
            minHeight: 230,
            overflow: "hidden",
            border: "1px dashed var(--mp-sys-color-border-default)",
            borderRadius: 8,
            marginTop: 16,
            boxSizing: "content-box",
            "--mp-fab-top": "16px",
          } as CSSProperties
        }
      >
        <MpFab
          fixed={false}
          popupContainer={false}
          placement={placement}
          status="primary"
          position={positions[placement]}
        >
          <MpButton
            status="info"
            variant="tonal"
            elevation={false}
            aria-label="查看用户"
            icon={<MIconUserCircleFill />}
          />
          <MpButton
            status="success"
            variant="tonal"
            elevation={false}
            aria-label="标记完成"
            icon={<MIconCheckboxMarkedCircleFill />}
          />
        </MpFab>
      </div>
    </>
  );
}
