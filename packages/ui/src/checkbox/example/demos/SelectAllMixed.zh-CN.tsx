import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const methods = [
  { value: "courier", label: "上门配送" },
  { value: "pickup", label: "到店自提" },
  { value: "locker", label: "自助柜" },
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
      全选发货方式
    </MpCheckbox>
    <MpCheckbox.Group editMode="direct" aria-label="发货方式" value={selected} options={methods}
      onValueChange={next => setSelected(next ?? [])} />
    <output aria-label="当前已选">{JSON.stringify(selected)}</output>
  </div>;
}
