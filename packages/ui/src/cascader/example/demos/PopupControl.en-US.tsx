import { useState } from "react";

const options = [{ value: "fruit", label: "Fruit", children: [{ value: "apple", label: "Apple" }] }];

export default function PopupControl() {
  const [open, setOpen] = useState(false);
  return (
    <MpSpace direction="column">
      <MpButton onClick={() => setOpen(current => !current)}>{open ? "Close panel" : "Open panel"}</MpButton>
      <MpCascader editMode="direct" options={options} open={open} onOpenChange={setOpen}
        triggerProps={{ placement: "top-start", popupOffset: 8, popupContainer: false }} aria-label="Popup placement" />
      <p role="status">Open: {String(open)}. The popup opens above the field with an offset.</p>
    </MpSpace>
  );
}
