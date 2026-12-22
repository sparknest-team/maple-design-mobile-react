import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const initial = ["2026-10-19", "2026-10-22"];

export default function DateRangeReferenceClear() {
  const [value, setValue] = useState<CalendarSelection>(initial);
  const [allowed, setAllowed] = useState(true);
  const [status, setStatus] = useState("Clear, review the draft, then confirm");

  const beforeCommit = ({ value: next }: { value: unknown }, _done: unknown, { signal }: { signal: AbortSignal }) => {
    setStatus("Waiting for beforeCommit");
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
        setStatus(allowed ? `Committed: ${JSON.stringify(next)}` : "Rejected; model preserved");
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
        aria-label="Allow commit"
        value={allowed}
        onValueChange={(next) => setAllowed(next === true)}
      />
      <p>Allow commits with the switch; otherwise confirmation is rejected.</p>
      <MpDateRange
        aria-label="Delivery date range"
        value={value}
        onValueChange={setValue}
        editMode="popup"
        clearable
        emptyValue={null}
        valueFormat="YYYY-MM-DD"
        beforeCommit={beforeCommit}
      />
      <MpButton onClick={() => setValue(initial)}>Restore range</MpButton>
      <p role="status">{status}</p>
      <p>
        Committed model: <output>{JSON.stringify(value)}</output>
      </p>
      <p>Clearing opens an empty draft; cancel restores the range and confirm runs the guard before committing null.</p>
    </MpSpace>
  );
}
