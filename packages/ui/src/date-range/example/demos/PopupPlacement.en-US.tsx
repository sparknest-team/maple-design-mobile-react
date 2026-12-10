import { useId, useState } from "react";
import type { DateRangePopupOptions } from "@maple-design/ui-react/date-range";

const popupProps: DateRangePopupOptions = {
  placement: "top-start",
  popupTranslate: [0, -8],
  popupContainer: false,
  clickOutsideToClose: false,
};

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  return (
    <section aria-label="Delivery date range">
      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <MpDateRange
          placeholder={["Start date", "End date"]}
          defaultValue={["2026-12-04", "2026-12-05"]}
          editMode="direct"
          open={open}
          onOpenChange={setOpen}
          popupProps={popupProps}
        />
        <button type="button" aria-describedby={noteId} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close panel" : "Open panel"}
        </button>
      </div>
      <p id={noteId}>When there is enough space, the panel opens 8 pixels above the field and mounts inside this example.</p>
      <p role="status">{open ? "Open" : "Closed"}</p>
    </section>
  );
}
