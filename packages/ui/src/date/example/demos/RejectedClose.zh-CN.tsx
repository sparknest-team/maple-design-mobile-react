import { useState } from "react";

export default function RejectedClose() {
  const [value, setValue] = useState("2026-09-22");
  const [open, setOpen] = useState(false);
  const [closeRequests, setCloseRequests] = useState(0);
  const [commits, setCommits] = useState(0);

  return (
    <MpSpace direction="column" size={12}>
      <p>关闭请求会被父级拒绝；选择新日期后可再次确认，重复确认不应重复提交。</p>
      <MpDate
        editMode="popup"
        aria-label="选择日期"
        value={value}
        open={open}
        onOpenChange={(next) => {
          if (next) setOpen(true);
          else setCloseRequests((count) => count + 1);
        }}
        onValueChange={(next) => {
          if (typeof next === "string") setValue(next);
        }}
        onChange={() => setCommits((count) => count + 1)}
        renderExtra={() => <MpButton onClick={() => setOpen(false)}>允许关闭</MpButton>}
      />
      <span data-test="date-transaction-state">
        值：{value}；提交：{commits}；拒绝关闭：{closeRequests}
      </span>
    </MpSpace>
  );
}
