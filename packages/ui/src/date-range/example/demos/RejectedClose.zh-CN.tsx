import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function RejectedClose() {
  const [range, setRange] = useState(["2026-09-12", "2026-09-15"]);
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);

  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <p>父组件拒绝关闭时，每组选中的起止日期只提交一次。</p>
    <MpDateRange aria-label="送达日期范围" value={range} rangeGrouping="part" editMode="popup" open={open}
      onOpenChange={next => {
        if (next) setOpen(true);
        else setCloseRequests(count => count + 1);
      }}
      onValueChange={next => {
        if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setRange(next);
      }}
      onChange={() => setSubmissions(count => count + 1)}
      renderExtra={() => <MpButton onClick={() => setOpen(false)}>关闭面板</MpButton>} />
    <p role="status">日期范围：{range.join(" – ")} · 提交次数：{submissions} · 被拒绝的关闭请求：{closeRequests}</p>
  </MpLocaleProvider>;
}
