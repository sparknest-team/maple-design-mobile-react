import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const methods = [
  { value: "courier", label: "Courier" },
  { value: "pickup", label: "Store pickup" },
  { value: "locker", label: "Parcel locker" },
];

export default function SelectAllMixed() {
  const [selected, setSelected] = useState<CheckboxValue[]>(["courier"]);
  const all = selected.length === methods.length;
  const mixed = selected.length > 0 && !all;
  return <div style={{ display: "grid", gap: 8 }}>
    <MpCheckbox editMode="direct" checked={all} indeterminate={mixed} onClick={event => {
      if (!mixed) return;
      event.preventDefault();
      setSelected([]);
    }} onChange={next => setSelected(next === true ? methods.map(method => method.value) : [])}>
      Select all delivery methods
    </MpCheckbox>
    <MpCheckbox.Group editMode="direct" aria-label="Delivery methods" value={selected} options={methods}
      onValueChange={next => setSelected(next ?? [])} />
    <output aria-label="Selected delivery methods">{JSON.stringify(selected)}</output>
  </div>;
}
