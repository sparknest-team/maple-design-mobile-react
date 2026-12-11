import { useRef, useState } from "react";
import type { CheckboxGroupInstance, CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { value: "a", label: "任务 A" },
  { value: "b", label: "任务 B" },
  { value: "c", label: "任务 C" },
  { value: "locked", label: "只读，保留选择", readonly: true },
  { value: "disabled", label: "禁用，不参与操作", disabled: true },
];

export default function GroupMethods() {
  const group = useRef<CheckboxGroupInstance>(null);
  const [selected, setSelected] = useState<CheckboxValue[] | null>(["remote", "locked", "a"]);
  const [proposal, setProposal] = useState<CheckboxValue[]>([]);
  const [reverse, setReverse] = useState(false);

  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>最多选择 4 项（包含未加载的 remote）。全选/反选保留只读和未加载的已选值。</p>
    <MpCheckbox.Group ref={group} value={selected} onValueChange={setSelected} max={4}
      orientation="vertical" options={reverse ? [...options].reverse() : options} />
    <MpSpace wrap>
      <MpButton onClick={() => setProposal(group.current?.checkAll() ?? [])}>全选</MpButton>
      <MpButton onClick={() => setProposal(group.current?.inverseAll() ?? [])}>反选</MpButton>
      <MpButton onClick={() => setReverse(previous => !previous)}>调整选项顺序</MpButton>
    </MpSpace>
    <p style={{ margin: 0 }}>当前值：{JSON.stringify(selected)}</p>
    <p style={{ margin: 0 }}>方法返回值：{JSON.stringify(proposal)}</p>
  </section>;
}
