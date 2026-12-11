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
      <p style={{ margin: 0 }}>非受控初始值，无需绑定受控属性</p>
      <MpTimeRange editMode="direct" defaultValue={["09:00", "10:00"]} format="HH:mm" clearable />
      <p style={{ margin: 0 }}>受控值与展开状态</p>
      <MpCheckbox checked={acceptValue} onValueChange={v => setAcceptValue(v === true)}>接受值更新</MpCheckbox>
      <MpCheckbox checked={acceptOpen} onValueChange={v => setAcceptOpen(v === true)}>接受展开更新</MpCheckbox>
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
      <MpCheckbox checked={acceptClose} onValueChange={v => setAcceptClose(v === true)}>接受关闭请求</MpCheckbox>
      <output aria-label="提交次数">{commits}</output>
      <output aria-label="受控请求">{JSON.stringify({ value: proposal, open: openProposal })}</output>
    </MpSpace>
  );
}
