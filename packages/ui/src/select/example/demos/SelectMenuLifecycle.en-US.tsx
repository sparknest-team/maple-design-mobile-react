import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = Array.from(
  { length: 200 },
  (_, index) => "Item " + (index + 1),
);
export default function SelectMenuLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("Item 101");
  return (
    <div>
      <MpButton onClick={() => setOpen((previous) => !previous)}>
        Open / close
      </MpButton>
      <MpButton onClick={() => setActive((previous) => !previous)}>
        Activate / deactivate
      </MpButton>
      <p>
        Open the menu, navigate with Arrow keys, then close or deactivate. Old
        scrolling must not replay.
      </p>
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
        />
      </div>
    </div>
  );
}
