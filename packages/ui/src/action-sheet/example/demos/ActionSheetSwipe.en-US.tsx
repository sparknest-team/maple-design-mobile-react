import { useState } from "react";
import { showActionSheet } from "@maple-design/ui-react/action-sheet";
import "@maple-design/ui-react/action-sheet/style";

const actions = [{ name: "View dispatch status" }];

export default function GuardedDeliveryActions() {
  const [status, setStatus] = useState("Awaiting action");
  const [source, setSource] = useState("");
  async function open() {
    setStatus("Sheet opened");
    setSource("");
    let attempted = false;
    const result = await showActionSheet({
      title: "Delivery actions",
      actions,
      swipeToClose: true,
      swipeThreshold: 60,
      async beforeClose({ reason }) {
        const allowed = attempted;
        setSource(reason);
        attempted = true;
        setStatus(allowed ? "Close approved" : "First close denied");
        return allowed;
      },
      onClosed: () => setStatus("Sheet closed"),
    });
    if (result && result !== "close") setStatus(result.name);
  }
  return <div>
    <button type="button" onClick={open}>Open delivery actions</button>
    <output>{status}</output>
    {source && <p>Close reason <code>{source}</code></p>}
  </div>;
}
