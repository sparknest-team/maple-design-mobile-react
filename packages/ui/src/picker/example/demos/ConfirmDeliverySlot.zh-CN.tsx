import { useRef, useState } from "react";
import type { PickerInstance, PickerValue } from "@maple-design/ui-react/picker";
import { zhCN } from "@maple-design/ui-react/locale";

const slots = [
  { text: "上午", value: "morning" },
  { text: "中午（不可选）", value: "noon", disabled: true },
  { text: "下午", value: "afternoon" },
];

export default function ConfirmDeliverySlot() {
  const picker = useRef<PickerInstance>(null);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<PickerValue[]>(["morning"]);
  const [candidate, setCandidate] = useState<PickerValue[]>(saved);
  const label = slots.find(slot => slot.value === saved[0])?.text;

  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <MpButton size="sm" onClick={() => {
      setCandidate([...saved]);
      setOpen(true);
    }}>编辑配送时段</MpButton>
    <output aria-label="已保存时段"> {label}</output>
    <MpPicker ref={picker} title="配送时段" dynamic open={open} onOpenChange={setOpen}
      columns={slots} columnLabels={["配送时段"]} value={candidate} onValueChange={setCandidate}
      selectedValues={saved} safeArea
      renderConfirm={() => <MpButton size="xs" variant="text" onClick={() => picker.current?.confirm()}>保存时段</MpButton>}
      renderCancel={() => <MpButton size="xs" variant="text" onClick={() => picker.current?.cancel()}>放弃修改</MpButton>}
      onConfirm={values => { setSaved(values); setOpen(false); }} onCancel={() => setOpen(false)} />
  </MpLocaleProvider>;
}
