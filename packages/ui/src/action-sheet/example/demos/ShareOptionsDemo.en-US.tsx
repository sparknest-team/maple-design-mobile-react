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
      <button type="button" onClick={() => setOpen(true)}>Open sharing menu</button>
      <button type="button" onClick={quickShare}>Quick share</button>
      <MpActionSheet open={open} onOpenChange={setOpen} title="Share options" actions={actions}
        safeArea swipeToClose onSelect={action => setChoice(action.name)} />
      <output>{choice}</output>
    </div>
  );
}
