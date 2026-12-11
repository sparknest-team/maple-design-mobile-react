import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const initial = ["2026-12-01", "2026-12-02"];
const popupProps = { clickOutsideToClose: false };

export default function DateRangeEndpointLocks() {
  const [lockStart, setLockStart] = useState(false);
  const [lockEnd, setLockEnd] = useState(false);
  const [value, setValue] = useState<CalendarSelection>(initial);
  const [closeRequests, setCloseRequests] = useState(0);

  return (
    <section aria-label="锁定日期范围端点" style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <label><input type="checkbox" checked={lockStart} onChange={event => setLockStart(event.target.checked)} /> 锁定开始日期</label>
      <label><input type="checkbox" checked={lockEnd} onChange={event => setLockEnd(event.target.checked)} /> 锁定结束日期</label>
      <p>锁定一端仍可编辑另一端。锁定两端会关闭面板并丢弃未确认的选取。</p>
      <MpDateRange value={value} onValueChange={setValue} placeholder={["开始日期", "结束日期"]}
        editMode="direct" disabled={[lockStart, lockEnd]} rangeGrouping="endpoint" valueFormat="YYYY-MM-DD"
        popupProps={popupProps} onOpenChange={open => { if (!open) setCloseRequests(count => count + 1); }} />
      <p>关闭请求数 <output>{closeRequests}</output></p>
      <p>已提交的日期范围 <output>{JSON.stringify(value)}</output></p>
    </section>
  );
}
