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
    <section aria-label="Clear from the date range field">
      <MpSwitch editMode="direct" aria-label="Allow commit" value={allowed}
        onValueChange={next => setAllowed(next === true)} />
      <p>Use Clear in the field to open an empty draft. Cancel preserves the range. Confirm runs the commit guard.</p>
      <MpDateRange aria-label="Delivery date range" value={value} onValueChange={setValue}
        editMode="popup" clearable emptyValue={null} valueFormat="YYYY-MM-DD" beforeCommit={beforeCommit}
        onClear={() => setStatus(0)} />
      <button type="button" onClick={() => { setValue(initial); setStatus(0); }}>Restore range</button>
      <p role="status">{["Waiting for confirmation", "Checking the draft", "Commit accepted", "Commit rejected. The range is preserved."][status]}</p>
      <p>Committed range <output>{JSON.stringify(value)}</output></p>
    </section>
  );
}
