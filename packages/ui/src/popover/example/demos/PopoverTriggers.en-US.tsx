import { useState } from "react";

const modes = ["click", "hover", "contextMenu"] as const;

export default function PopoverTriggers() {
  const [trigger, setTrigger] = useState<(typeof modes)[number]>("click");
  return (
    <>
      <MpFormItem layout="vertical" size="sm" label="trigger">
        <MpRadioGroup aria-label="trigger" value={trigger} options={[...modes]}
          onValueChange={value => setTrigger(value as typeof trigger)} variant="enclosed" size="sm" />
      </MpFormItem>
      <MpPopover trigger={trigger} popupStyle={{ marginTop: 15 }} content={
        <>
          <MpCell>Item</MpCell>
          <MpCell>Item</MpCell>
          <MpCell>Item</MpCell>
        </>
      }>
        <MpButton status="primary">Trigger</MpButton>
      </MpPopover>
    </>
  );
}
