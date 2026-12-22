import { useRef, useState } from "react";
import type { PickerInstance, PickerValue } from "@maple-design/ui-react/picker";
import { enUS } from "@maple-design/ui-react/locale";

const slots = [
  { text: "Morning", value: "morning" },
  { text: "Midday (unavailable)", value: "noon", disabled: true },
  { text: "Afternoon", value: "afternoon" },
];

export default function ConfirmDeliverySlot() {
  const picker = useRef<PickerInstance>(null);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<PickerValue[]>(["morning"]);
  const [candidate, setCandidate] = useState<PickerValue[]>(saved);
  const label = slots.find(slot => slot.value === saved[0])?.text;

  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <MpButton size="sm" onClick={() => {
      setCandidate([...saved]);
      setOpen(true);
    }}>Edit delivery slot</MpButton>
    <output aria-label="Saved slot"> {label}</output>
    <MpPicker ref={picker} title="Delivery slot" dynamic open={open} onOpenChange={setOpen}
      columns={slots} columnLabels={["Delivery slot"]} value={candidate} onValueChange={setCandidate}
      selectedValues={saved} safeArea
      renderConfirm={() => <MpButton size="xs" variant="text" onClick={() => picker.current?.confirm()}>Save slot</MpButton>}
      renderCancel={() => <MpButton size="xs" variant="text" onClick={() => picker.current?.cancel()}>Discard changes</MpButton>}
      onConfirm={values => { setSaved(values); setOpen(false); }} onCancel={() => setOpen(false)} />
  </MpLocaleProvider>;
}
