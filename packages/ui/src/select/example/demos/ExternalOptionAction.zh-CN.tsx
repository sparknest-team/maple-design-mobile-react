import { useState } from "react";
import { createPortal } from "react-dom";

const options = [
  { value: "north", label: "北区门店" },
  ...Array.from({ length: 59 }, (_, index) => ({
    value: index + 1, label: "取货点 " + (index + 1),
  })),
];

export default function ExternalOptionAction() {
  const [value, setValue] = useState<string | number>();
  const [open, setOpen] = useState(false);
  const [showHours, setShowHours] = useState(false);
  const [actionHost, setActionHost] = useState<HTMLDivElement | null>(null);

  return <div style={{ display: "grid", justifyItems: "start", gap: 8, maxWidth: 360 }}>
    <div ref={setActionHost} />
    <MpSelect editMode="direct" aria-label="选择取货点" placeholder="选择取货点" options={options}
      open={open} onOpenChange={setOpen} value={value} onValueChange={next => setValue(typeof next === "number" || typeof next === "string" ? next : "")}
      virtualListProps={{ height: 120, estimatedSize: 32, buffer: 0, fixedSize: true }}
      triggerProps={{ clickOutsideToClose: false, preventFocus: true }}
      renderOption={option => <>{option.label}{open && actionHost && option.value === "north" && createPortal(
        <MpButton size="sm" aria-expanded={showHours} onClick={() => setShowHours(shown => !shown)}>查看北区营业时间</MpButton>,
        actionHost,
      )}</>} />
    {showHours && <p>北区门店 09:00 至 18:00 营业。</p>}
    <output aria-label="已选取货点">{JSON.stringify(value ?? null)}</output>
  </div>;
}
