import { useRef, useState } from "react";
import type { CheckboxGroupInstance, CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { value: "a", label: "Task A" },
  { value: "b", label: "Task B" },
  { value: "c", label: "Task C" },
  { value: "locked", label: "Read-only, selection preserved", readonly: true },
  { value: "disabled", label: "Disabled, excluded from bulk changes", disabled: true },
];

export default function GroupMethods() {
  const group = useRef<CheckboxGroupInstance>(null);
  const [selected, setSelected] = useState<CheckboxValue[] | null>(["remote", "locked", "a"]);
  const [proposal, setProposal] = useState<CheckboxValue[]>([]);
  const [reverse, setReverse] = useState(false);

  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Select up to 4 values, including the unloaded remote value. Bulk operations preserve read-only and unloaded selections.</p>
    <MpCheckbox.Group ref={group} value={selected} onValueChange={setSelected} max={4}
      orientation="vertical" options={reverse ? [...options].reverse() : options} />
    <MpSpace wrap>
      <MpButton onClick={() => setProposal(group.current?.checkAll() ?? [])}>Check all</MpButton>
      <MpButton onClick={() => setProposal(group.current?.inverseAll() ?? [])}>Invert</MpButton>
      <MpButton onClick={() => setReverse(previous => !previous)}>Reverse option order</MpButton>
    </MpSpace>
    <p style={{ margin: 0 }}>Current value: {JSON.stringify(selected)}</p>
    <p style={{ margin: 0 }}>Returned proposal: {JSON.stringify(proposal)}</p>
  </section>;
}
