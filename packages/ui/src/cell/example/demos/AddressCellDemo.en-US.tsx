import { useState } from "react";

export default function AddressCell() {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [spaceOnly, setSpaceOnly] = useState(false);
  return (
    <div>
      <MpCheckbox
        checked={spaceOnly}
        onValueChange={(next) => setSpaceOnly(next === true)}
      >
        Use Space for keyboard activation
      </MpCheckbox>
      <MpCell
        title="Delivery address"
        description="North entrance"
        clickable
        ripple
        border
        borderOffset={16}
        actionAriaLabel="View delivery address"
        onKeyDown={(event) => {
          if (spaceOnly && event.key === "Enter") event.preventDefault();
        }}
        onClick={() => setOpen((value) => !value)}
        extra={
          <MpCheckbox
            size="sm"
            variant="outline"
            checked={pinned}
            onValueChange={(next) => setPinned(next === true)}
            onKeyDown={(event) => event.stopPropagation()}
            onClick={(event) => event.stopPropagation()}
          >
            Pin address
          </MpCheckbox>
        }
      />
      <MpCell title="Scheduled delivery" description="Weekdays, 9:00–18:00" />
      {open && <p>Use the north entrance for deliveries.</p>}
    </div>
  );
}
