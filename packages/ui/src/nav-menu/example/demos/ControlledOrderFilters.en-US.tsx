import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@maple-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "Any" },
  { key: "design", label: "Design" },
  { key: "disabled", label: "Disabled item", disabled: true },
];

export default function ControlledOrderFilters() {
  const [accepted, setAccepted] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<NavMenuKey | null>(null);

  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpButton onClick={() => setAccepted(current => !current)}>
        {accepted ? "Updates are accepted. Click to block." : "Updates are blocked. Click to accept."}
      </MpButton>
      <MpNavMenu aria-label="Controlled filter menu">
        <MpNavMenuItem
          open={open}
          value={value}
          options={options}
          label="Controlled filtering"
          onOpenChange={next => {
            if (accepted) setOpen(next);
          }}
          onValueChange={next => {
            if (accepted) setValue(next);
          }}
        />
        <MpNavMenuItem label="Disabled entry" disabled options={options} />
      </MpNavMenu>
      <p style={{ margin: 0 }}>
        Selected: {value ?? "Not selected"}; Open: {String(open)}
      </p>
    </MpSpace>
  );
}
