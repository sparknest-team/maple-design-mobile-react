import { useState } from "react";

export default function TooltipTriggers() {
  const [trigger, setTrigger] = useState<"click" | "hover">("click");
  return (
    <>
      <MpFormItem layout="vertical" size="sm" label="trigger">
        <MpRadioGroup aria-label="trigger" value={trigger} options={["click", "hover"]}
          onValueChange={value => setTrigger(value === "hover" ? "hover" : "click")}
          variant="enclosed" size="sm" />
      </MpFormItem>
      <MpTooltip content="Tooltip" trigger={trigger} popupStyle={{ marginTop: 15 }}>
        <MpButton status="primary">Trigger</MpButton>
      </MpTooltip>
    </>
  );
}
