import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const options = Array.from({ length: 120 }, (_, index) => ({ value: index + 1, label: "Stop " + (index + 1) }));

export default function SelectScrollLifecycle() {
  const [mounted, setMounted] = useState(true);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(0);
  const [reports, setReports] = useState(0);
  const [bottom, setBottom] = useState(0);

  function changeOpen(next: boolean) {
    setOpen(next);
    setPosition(0);
    setReports(0);
    setBottom(0);
  }

  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <div style={{ display: "grid", gap: 8, maxWidth: 400 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <MpButton size="sm" disabled={!mounted} onClick={() => changeOpen(!open)}>{open ? "Close the list" : "Open the list"}</MpButton>
        <MpButton size="sm" onClick={() => {
          changeOpen(false);
          setMounted(current => !current);
        }}>{mounted ? "Unmount the field" : "Mount the field"}</MpButton>
      </div>
      <output>{"Scroll position"} {position}px · {"Scroll reports"} {reports} · {"Reached bottom"} {bottom}</output>
      {mounted && <MpSelect editMode="direct" aria-label="Scroll lifecycle field" options={options} defaultValue={1}
        open={open} onOpenChange={changeOpen} scrollbar={{ type: "track" }}
        triggerProps={{ autoFitPosition: false, clickOutsideToClose: false }}
        onDropdownScroll={event => {
          if (!(event.target instanceof HTMLElement)) return;
          setPosition(Math.round(event.target.scrollTop));
          setReports(current => current + 1);
        }}
        onDropdownReachBottom={() => setBottom(current => current + 1)} />}
    </div>
  </MpLocaleProvider>;
}
