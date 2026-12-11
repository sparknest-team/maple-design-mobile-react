import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = Array.from(
  { length: 200 },
  (_, index) => "Item " + (index + 1),
);
export default function SelectThumbLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("Item 101");
  const [mounted, setMounted] = useState(true);
  return (
    <div>
      <MpButton onClick={() => setOpen((previous) => !previous)}>
        {open ? "Close menu" : "Open menu"}
      </MpButton>
      <MpButton onClick={() => setActive((previous) => !previous)}>
        {active ? "Deactivate Select" : "Activate Select"}
      </MpButton>
      <MpButton onClick={() => setMounted((previous) => !previous)}>
        {mounted ? "Unmount Select" : "Mount Select"}
      </MpButton>
      <p>
        Drag the thumb and release it, then move the pointer again. The list
        should stay where you left it. Hover over the footer button to deactivate
        Select. Activate it again to start a new drag.
      </p>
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
            footer={
              <MpButton onMouseEnter={() => setActive(false)}>
                Hover here to deactivate Select
              </MpButton>
            }
          />
        </div>
      )}
    </div>
  );
}
