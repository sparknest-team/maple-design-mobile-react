import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const initial = ["2026-10-19", "2026-10-22"];

export default function DateRangeReferenceClear() {
  const [value, setValue] = useState<CalendarSelection>(initial);
  const [allowed, setAllowed] = useState(true);
  const [status, setStatus] = useState("清空后先检查草稿，再确认");

  const beforeCommit = ({ value: next }: { value: unknown }, _done: unknown, { signal }: { signal: AbortSignal }) => {
    setStatus("等待 beforeCommit");
    return new Promise<boolean>((resolve) => {
      function finish(accept: boolean) {
        clearTimeout(timer);
        signal.removeEventListener("abort", cancel);
        resolve(accept);
      }
      function cancel() {
        finish(false);
      }
      const timer = setTimeout(() => {
        setStatus(allowed ? `已确认：${JSON.stringify(next)}` : "已拒绝，模型不变");
        finish(allowed);
      }, 600);
      if (signal.aborted) cancel();
      else signal.addEventListener("abort", cancel, { once: true });
    });
  };

  return (
    <MpSpace direction="column" size={16}>
      <MpSwitch
        editMode="direct"
        aria-label="允许提交"
        value={allowed}
        onValueChange={(next) => setAllowed(next === true)}
      />
      <p>开启允许提交；关闭后确认会被拒绝。</p>
      <MpDateRange
        aria-label="配送日期范围"
        value={value}
        onValueChange={setValue}
        editMode="popup"
        clearable
        emptyValue={null}
        valueFormat="YYYY-MM-DD"
        beforeCommit={beforeCommit}
      />
      <MpButton onClick={() => setValue(initial)}>恢复日期</MpButton>
      <p role="status">{status}</p>
      <p>
        已提交模型：<output>{JSON.stringify(value)}</output>
      </p>
      <p>引用区清空只打开空草稿。取消会恢复原范围，确认后才执行守卫并提交 null。</p>
    </MpSpace>
  );
}
