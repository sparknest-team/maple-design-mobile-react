import { useRef, useState } from "react";
import type { DialogAction } from "@maple-design/ui-react/dialog";

const results: Record<DialogAction, string> = {
  confirm: "已确认",
  cancel: "已取消",
  close: "已关闭",
};

export default function DialogServiceNotification() {
  const [result, setResult] = useState("");
  const [notification, setNotification] = useState("");
  const complete = useRef<(() => void) | null>(null);

  async function openReview() {
    setResult("");
    setNotification("");
    const action = await MpDialog.confirm({
      title: "确认发货",
      message: "确认后将发送通知。",
      confirmButtonText: "确认发货",
      cancelButtonText: "取消",
      onConfirm: async () => {
        setNotification("通知仍在发送");
        await new Promise<void>(resolve => { complete.current = resolve; });
        setNotification("通知已发送");
      },
    });
    if (action) setResult(results[action]);
  }

  return (
    <section aria-label="命令式确认通知">
      <button type="button" disabled={notification === "通知仍在发送"} onClick={() => void openReview()}>打开确认发货对话框</button>{" "}
      <button type="button" disabled={notification !== "通知仍在发送"} onClick={() => {
        complete.current?.();
        complete.current = null;
      }}>完成发送通知</button>
      <p role="status">{[result, notification].filter(Boolean).join(" · ")}</p>
    </section>
  );
}
