import { useId, useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";
import { presentations } from "@maple-design/ui-react/cascader/presentations";

const options = [{ value: "north", label: "North", children: [
  { value: "depot", label: "Pickup depot" },
  { value: "closed", label: "Closed depot", disabled: true },
] }];
const InlineMenu = presentations.inline.component;

export default function CascaderInlineMenu() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<CascaderModel>();

  return (
    <section aria-label="Open a cascader menu from a custom button" style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <InlineMenu controller={{ props: { autoFitPopupWidth: false }, computedOpen: open, handleOpenChange: setOpen }}
        content={<div id={id} role="dialog" aria-label="Delivery region">
          <MpCascaderPanel options={options} value={value} pathMode
            onValueChange={next => { setValue(next); setOpen(false); }} />
        </div>}>
        <button type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined}>Choose a delivery region</button>
      </InlineMenu>
      <p>Selection <output>{Array.isArray(value) ? value.join(" / ") : "No selection"}</output></p>
    </section>
  );
}
