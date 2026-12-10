import { useState } from "react";
import { showActionSheet } from "@maple-design/ui-react/action-sheet";

const actions = [
  { name: "复制链接" },
  { name: "发送邮件" },
  { name: "附近设备", disabled: true },
];

export default function ShareOptions() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("尚未选择");
  async function quickShare() {
    const selected = await showActionSheet({ title: "分享方式", actions });
    if (selected && selected !== "close") setChoice(selected.name);
  }
  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>打开分享菜单</button>
      <button type="button" onClick={quickShare}>快速分享</button>
      <MpActionSheet open={open} onOpenChange={setOpen} title="分享方式" actions={actions}
        safeArea swipeToClose onSelect={action => setChoice(action.name)} />
      <output>{choice}</output>
    </div>
  );
}
