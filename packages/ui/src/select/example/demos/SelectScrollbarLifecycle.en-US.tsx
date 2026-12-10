import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = Array.from(
  { length: 200 },
  (_, index) => "Item " + (index + 1),
);
export default function SelectScrollbarLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("Item 101");
  const [mounted, setMounted] = useState(true);
  return (
    <div>
      <MpButton disabled={!active || !mounted} onClick={() => setOpen(previous => !previous)}>{open ? "Close menu" : "Open menu"}</MpButton>
      <MpButton disabled={!mounted} onClick={() => {
        setOpen(false);
        setActive(previous => !previous);
      }}>{active ? "Deactivate Select" : "Activate Select"}</MpButton>
      <MpButton onClick={() => {
        setOpen(false);
        setMounted(previous => !previous);
      }}>{mounted ? "Unmount Select" : "Mount Select"}</MpButton>
      <p>Scroll the menu with the wheel or drag the scrollbar thumb. Deactivate or unmount Select, then activate or mount it and reopen the menu. Earlier scroll actions should leave the reopened list in place.</p>
      {mounted && (
        <div hidden={!active} style={{ display: active ? "contents" : "none" }}>
          <MpSelect
            value={value}
            onValueChange={setValue}
            open={active && open}
            onOpenChange={(next) => {
              if (active) setOpen(next);
            }}
            options={options}
            style={{ width: 240 }}
            aria-label="Select an item"
            editMode="popup"
            scrollbar
          />
        </div>
      )}
    </div>
  );
}
