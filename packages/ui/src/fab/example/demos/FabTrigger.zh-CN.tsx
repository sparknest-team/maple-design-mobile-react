import { useState } from "react";

const options = [
  { value: "click", label: "click" },
  { value: "hover", label: "hover" },
] as const;

export default function FabTrigger() {
  const [trigger, setTrigger] = useState<(typeof options)[number]["value"]>("click");
  return (
    <>
      <MpRadioGroup
        aria-label="触发方式"
        options={[...options]}
        value={trigger}
        onValueChange={(value) => setTrigger(value as typeof trigger)}
      />
      <div
        style={{
          position: "relative",
          minHeight: 210,
          overflow: "hidden",
          border: "1px dashed var(--mp-sys-color-border-default)",
          borderRadius: 8,
          marginTop: 16,
          boxSizing: "content-box",
        }}
      >
        <MpFab fixed={false} popupContainer={false} trigger={trigger} status="primary">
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
