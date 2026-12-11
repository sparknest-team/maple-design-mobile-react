import { useState } from "react";
import { showActionSheet } from "@maple-design/ui-react/action-sheet";
import "@maple-design/ui-react/action-sheet/style";

const actions = [{ name: "查看派送状态" }];

export default function GuardedDeliveryActions() {
  const [status, setStatus] = useState("等待操作");
  const [source, setSource] = useState("");
  async function open() {
    setStatus("面板已打开");
    setSource("");
    let attempted = false;
    const result = await showActionSheet({
      title: "配送操作",
      actions,
      swipeToClose: true,
      swipeThreshold: 60,
      async beforeClose({ reason }) {
        const allowed = attempted;
        setSource(reason);
        attempted = true;
        setStatus(allowed ? "允许关闭" : "已拒绝第一次关闭");
        return allowed;
      },
      onClosed: () => setStatus("面板已关闭"),
    });
    if (result && result !== "close") setStatus(result.name);
  }
  return <div>
    <button type="button" onClick={open}>打开配送操作</button>
    <output>{status}</output>
    {source && <p>关闭原因 <code>{source}</code></p>}
  </div>;
}
