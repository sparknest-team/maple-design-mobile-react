import { useState } from "react";
import { showActionSheet } from "@maple-design/ui-react/action-sheet";

const actions = [
  { name: "Copy link" },
  { name: "Send email" },
  { name: "Nearby devices", disabled: true },
];

export default function ShareOptions() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("No selection");
  async function quickShare() {
    const selected = await showActionSheet({ title: "Share options", actions });
    if (selected && selected !== "close") setChoice(selected.name);
  }
  return (
    <div>
      <MpButton onClick={() => setOpen(true)}>Open sharing menu</MpButton>
      <MpButton onClick={quickShare}>Quick share</MpButton>
      <MpActionSheet open={open} onOpenChange={setOpen} title="Share options" actions={actions}
        safeArea swipeToClose onSelect={action => setChoice(action.name)} />
      <output>{choice}</output>
    </div>
  );
}
