import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const locations = Array.from({ length: 200 }, (_, index) => ({ value: index + 1, label: "Stop " + (index + 1) }));

export default function SelectSchedulerLifecycle() {
  const [mounted, setMounted] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string | number>(101);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <MpButton size="sm" disabled={!mounted} onClick={() => setOpen(previous => !previous)}>{open ? "Close the list" : "Open the list"}</MpButton>
          <MpButton size="sm" onClick={() => {
            setOpen(false);
            setMounted(previous => !previous);
          }}>{mounted ? "Deactivate the field" : "Activate the field"}</MpButton>
        </div>
        {mounted && <MpSelect editMode="direct" aria-label="Delivery stop lifecycle" open={open} onOpenChange={setOpen}
          options={locations} value={value} onValueChange={next => setValue(typeof next === "number" || typeof next === "string" ? next : "")}
          triggerProps={{ placement: "bottom-start", autoFitPosition: false, clickOutsideToClose: false }} />}
        <output>{"Saved stop"} {String(value)}</output>
      </div>
    </MpLocaleProvider>
  );
}
