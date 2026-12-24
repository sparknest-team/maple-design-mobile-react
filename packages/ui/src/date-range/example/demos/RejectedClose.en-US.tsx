import { useState } from "react";

export default function RejectedClose() {
  const [value, setValue] = useState(["2026-09-22", "2026-09-24"]);
  const [open, setOpen] = useState(false);
  const [closeRequests, setCloseRequests] = useState(0);
  const [commits, setCommits] = useState(0);

  return (
    <MpSpace direction="column" size={12}>
      <p>
        The parent rejects close requests. Changing the range starts a new confirmation; repeated confirmation does not
        submit twice.
      </p>
      <MpDateRange
        editMode="popup"
        aria-label="Select date range"
        value={value}
        open={open}
        onOpenChange={(next) => {
          if (next) setOpen(true);
          else setCloseRequests((count) => count + 1);
        }}
        onValueChange={(next) => {
          if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) {
            setValue(next);
          }
        }}
        onChange={() => setCommits((count) => count + 1)}
        renderExtra={() => <MpButton onClick={() => setOpen(false)}>Allow close</MpButton>}
      />
      <span data-test="date-range-transaction-state">
        Value: {value.join(" ~ ")}; commits: {commits}; rejected closes: {closeRequests}
      </span>
    </MpSpace>
  );
}
