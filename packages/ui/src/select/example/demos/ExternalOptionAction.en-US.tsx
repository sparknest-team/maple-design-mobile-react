import { useState } from "react";
import { createPortal } from "react-dom";

const options = [
  { value: "north", label: "North shop" },
  ...Array.from({ length: 59 }, (_, index) => ({
    value: index + 1, label: "Pickup location " + (index + 1),
  })),
];

export default function ExternalOptionAction() {
  const [value, setValue] = useState<string | number>();
  const [open, setOpen] = useState(false);
  const [showHours, setShowHours] = useState(false);
  const [actionHost, setActionHost] = useState<HTMLDivElement | null>(null);

  return <div style={{ display: "grid", justifyItems: "start", gap: 8, maxWidth: 360 }}>
    <div ref={setActionHost} />
    <MpSelect editMode="direct" aria-label="Choose pickup location" placeholder="Choose pickup location" options={options}
      open={open} onOpenChange={setOpen} value={value} onValueChange={next => setValue(typeof next === "number" || typeof next === "string" ? next : "")}
      virtualListProps={{ height: 120, estimatedSize: 32, buffer: 0, fixedSize: true }}
      triggerProps={{ clickOutsideToClose: false, preventFocus: true }}
      renderOption={option => <>{option.label}{open && actionHost && option.value === "north" && createPortal(
        <MpButton size="sm" aria-expanded={showHours} onClick={() => setShowHours(shown => !shown)}>View North shop hours</MpButton>,
        actionHost,
      )}</>} />
    {showHours && <p>The North shop is open from 09:00 to 18:00.</p>}
    <output aria-label="Selected pickup location">{JSON.stringify(value ?? null)}</output>
  </div>;
}
