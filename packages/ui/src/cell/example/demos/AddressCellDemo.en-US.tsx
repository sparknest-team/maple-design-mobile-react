import { useState } from "react";

export default function AddressCell() {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [spaceOnly, setSpaceOnly] = useState(false);
  return (
    <div>
      <label><input type="checkbox" checked={spaceOnly} onChange={event => setSpaceOnly(event.target.checked)} /> Use Space for keyboard activation</label>
      <MpCell title="Delivery address" description="North entrance"
        clickable ripple border borderOffset={16} actionAriaLabel="View delivery address"
        onKeyDown={event => { if (spaceOnly && event.key === "Enter") event.preventDefault(); }}
        onClick={() => setOpen(value => !value)}
        extra={<button type="button" aria-pressed={pinned} onKeyDown={event => event.stopPropagation()} onClick={event => {
          event.stopPropagation();
          setPinned(value => !value);
        }}>Pin address</button>}
      />
      <MpCell title="Scheduled delivery" description="Weekdays, 9:00–18:00" />
      {open && <p>Use the north entrance for deliveries.</p>}
    </div>
  );
}
