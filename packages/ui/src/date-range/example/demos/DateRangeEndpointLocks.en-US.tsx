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
    <section aria-label="Lock date range endpoints" style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <label><input type="checkbox" checked={lockStart} onChange={event => setLockStart(event.target.checked)} /> Lock the start date</label>
      <label><input type="checkbox" checked={lockEnd} onChange={event => setLockEnd(event.target.checked)} /> Lock the end date</label>
      <p>You can edit either unlocked endpoint. Locking both endpoints closes the panel and discards unconfirmed changes.</p>
      <MpDateRange value={value} onValueChange={setValue} placeholder={["Start date", "End date"]}
        editMode="direct" disabled={[lockStart, lockEnd]} rangeGrouping="endpoint" valueFormat="YYYY-MM-DD"
        popupProps={popupProps} onOpenChange={open => { if (!open) setCloseRequests(count => count + 1); }} />
      <p>Close requests <output>{closeRequests}</output></p>
      <p>Committed date range <output>{JSON.stringify(value)}</output></p>
    </section>
  );
}
