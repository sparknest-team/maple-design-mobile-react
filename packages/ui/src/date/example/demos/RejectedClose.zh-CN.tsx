import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function RejectedClose() {
  const [date, setDate] = useState("2026-09-22");
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);

  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <p>父组件拒绝关闭时，每次新选日期只提交一次。</p>
    <MpDate aria-label="送达日期" value={date} editMode="popup" open={open}
      onOpenChange={next => {
        if (next) setOpen(true);
        else setCloseRequests(count => count + 1);
      }}
      onValueChange={next => { if (typeof next === "string") setDate(next); }}
      onChange={() => setSubmissions(count => count + 1)}
      renderExtra={() => <MpButton onClick={() => setOpen(false)}>关闭面板</MpButton>} />
    <p role="status">日期：{date} · 提交次数：{submissions} · 被拒绝的关闭请求：{closeRequests}</p>
  </MpLocaleProvider>;
}
