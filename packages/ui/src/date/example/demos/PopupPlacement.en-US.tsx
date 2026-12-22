import { useState } from "react";
import type { DatePopupOptions } from "@maple-design/ui-react/date";

const popupOptions: DatePopupOptions = {
  placement: "top-start",
  popupTranslate: [0, -8],
  popupContainer: false,
};

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);

  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpButton onClick={() => setOpen((prev) => !prev)}>
        {open ? "Close panel" : "Open panel"}
      </MpButton>
      <MpDate
        editMode="direct"
        open={open}
        onOpenChange={setOpen}
        popupProps={popupOptions}
        aria-label="Popup placement"
      />
      <p role="status">Top level open: {String(open)}; Nested settings: open upwards with an offset.</p>
    </MpSpace>
  );
}
