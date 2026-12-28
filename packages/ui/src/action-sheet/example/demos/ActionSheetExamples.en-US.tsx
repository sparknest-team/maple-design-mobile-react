import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const actions = [
  { name: "Item 01", icon: "user-circle-fill" },
  { name: "Item 02", icon: "notebook" },
  { name: "Item 03", icon: "wifi" },
];
const colors = ["var(--mp-sys-color-status-success)", "var(--mp-sys-color-status-warning)", "var(--mp-sys-color-status-info)"];
const disabledActions = actions.map((action, index) => ({ ...action, disabled: index === 2 }));
const coloredActions = actions.map((action, index) => ({ ...action, color: colors[index] }));

function handleSelect(action: { name: string }) {
  Message("Selected: " + action.name);
}

export default function ActionSheetExamples() {
  const [open, setOpen] = useState(false);
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);
  const [show4, setShow4] = useState(false);

  return (
    <>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="warning" block onClick={() => setOpen(true)}>Open sheet</MpButton>
        <MpButton status="warning" block onClick={() => setShow1(true)}>Custom title</MpButton>
        <MpButton status="warning" block onClick={() => setShow2(true)}>Disabled item</MpButton>
        <MpButton status="warning" block onClick={() => setShow3(true)}>Keep the sheet open after selecting</MpButton>
        <MpButton status="warning" block onClick={() => setShow4(true)}>Custom item styles</MpButton>
      </MpSpace>
      <MpActionSheet open={open} onOpenChange={setOpen} actions={actions} onSelect={handleSelect} />
      <MpActionSheet open={show1} onOpenChange={setShow1} title="Choose an item" actions={actions} onSelect={handleSelect} />
      <MpActionSheet open={show2} onOpenChange={setShow2} actions={disabledActions} onSelect={handleSelect} />
      <MpActionSheet open={show3} onOpenChange={setShow3} closeOnClickAction={false} actions={actions} onSelect={handleSelect} />
      <MpActionSheet open={show4} onOpenChange={setShow4} actions={coloredActions} onSelect={handleSelect} />
    </>
  );
}
