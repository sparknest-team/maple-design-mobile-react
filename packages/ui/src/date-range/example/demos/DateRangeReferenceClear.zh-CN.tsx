import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const initial = ["2026-10-19", "2026-10-22"];

export default function DateRangeReferenceClear() {
  const [value, setValue] = useState<CalendarSelection>(initial);
  const [allowed, setAllowed] = useState(true);
  const [status, setStatus] = useState(0);
  const beforeCommit = (_draft: unknown, _done: unknown, { signal }: { signal: AbortSignal }) => {
    setStatus(1);
    return new Promise<boolean>(resolve => {
      function finish(accept: boolean) {
        clearTimeout(timer);
        signal.removeEventListener("abort", cancel);
        resolve(accept);
      }
      function cancel() {
        finish(false);
      }
      const timer = setTimeout(() => {
        setStatus(allowed ? 2 : 3);
        finish(allowed);
      }, 350);
      if (signal.aborted) cancel();
      else signal.addEventListener("abort", cancel, { once: true });
    });
  };
  return (
    <section aria-label="从日期范围字段清空">
      <MpSwitch editMode="direct" aria-label="允许提交" value={allowed}
        onValueChange={next => setAllowed(next === true)} />
      <p>点击字段内的清空按钮打开空草稿。取消会保留原范围，确认后才执行提交检查。</p>
      <MpDateRange aria-label="配送日期范围" value={value} onValueChange={setValue}
        editMode="popup" clearable emptyValue={null} valueFormat="YYYY-MM-DD" beforeCommit={beforeCommit}
        onClear={() => setStatus(0)} />
      <button type="button" onClick={() => { setValue(initial); setStatus(0); }}>恢复范围</button>
      <p role="status">{["等待确认", "正在检查提交", "已接受提交", "提交已拒绝，保留原范围"][status]}</p>
      <p>已提交的范围 <output>{JSON.stringify(value)}</output></p>
    </section>
  );
}
