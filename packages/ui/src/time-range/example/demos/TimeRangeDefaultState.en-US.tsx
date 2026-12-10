import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeRangeDefaultState() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "10:00"]);
  const [open, setOpen] = useState(false);
  const [acceptValue, setAcceptValue] = useState(true);
  const [acceptOpen, setAcceptOpen] = useState(true);
  const [acceptClose, setAcceptClose] = useState(true);
  const [commits, setCommits] = useState(0);
  const [proposal, setProposal] = useState<TimeRangeModelValue>();
  const [openProposal, setOpenProposal] = useState<boolean>();

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>Uncontrolled initial value</p>
      <MpTimeRange editMode="direct" defaultValue={["09:00", "10:00"]} format="HH:mm" clearable />
      <p style={{ margin: 0 }}>Controlled value and visibility</p>
      <MpCheckbox checked={acceptValue} onValueChange={v => setAcceptValue(v === true)}>Accept value updates</MpCheckbox>
      <MpCheckbox checked={acceptOpen} onValueChange={v => setAcceptOpen(v === true)}>Accept visibility updates</MpCheckbox>
      <MpTimeRange
        editMode="direct"
        value={value}
        open={open}
        format="HH:mm"
        clearable
        onValueChange={next => {
          setProposal(next);
          if (acceptValue) setValue(next);
        }}
        onOpenChange={next => {
          setOpenProposal(next);
          if (acceptOpen && (next || acceptClose)) setOpen(next);
        }}
        onChange={() => setCommits(count => count + 1)}
      />
      <span>{JSON.stringify(value)} / {String(open)}</span>
      <MpCheckbox checked={acceptClose} onValueChange={v => setAcceptClose(v === true)}>Accept close requests</MpCheckbox>
      <output aria-label="Commit count">{commits}</output>
      <output aria-label="Controlled proposals">{JSON.stringify({ value: proposal, open: openProposal })}</output>
    </MpSpace>
  );
}
