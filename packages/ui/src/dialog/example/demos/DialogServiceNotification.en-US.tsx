import { useRef, useState } from "react";
import type { DialogAction } from "@maple-design/ui-react/dialog";

const results: Record<DialogAction, string> = {
  confirm: "Confirmed",
  cancel: "Cancelled",
  close: "Closed",
};

export default function DialogServiceNotification() {
  const [result, setResult] = useState("");
  const [notification, setNotification] = useState("");
  const complete = useRef<(() => void) | null>(null);

  async function openReview() {
    setResult("");
    setNotification("");
    const action = await MpDialog.confirm({
      title: "Confirm dispatch",
      message: "Confirmation starts sending a notification.",
      confirmButtonText: "Confirm dispatch",
      cancelButtonText: "Cancel",
      onConfirm: async () => {
        setNotification("Sending notification");
        await new Promise<void>(resolve => { complete.current = resolve; });
        setNotification("Notification sent");
      },
    });
    if (action) setResult(results[action]);
  }

  return (
    <section aria-label="Imperative confirmation notification">
      <button type="button" disabled={notification === "Sending notification"} onClick={() => void openReview()}>Open dispatch dialog</button>{" "}
      <button type="button" disabled={notification !== "Sending notification"} onClick={() => {
        complete.current?.();
        complete.current = null;
      }}>Complete notification</button>
      <p role="status">{[result, notification].filter(Boolean).join(" · ")}</p>
    </section>
  );
}
