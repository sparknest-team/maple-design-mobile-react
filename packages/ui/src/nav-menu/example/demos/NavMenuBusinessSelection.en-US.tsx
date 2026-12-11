import { useState } from "react";
import type { NavMenuKey } from "@maple-design/ui-react/nav-menu";

const channels = [
  { key: "air", label: "Air" },
  { key: "ground", label: "Ground" },
];

export default function NavMenuBusinessSelection() {
  const [active, setActive] = useState<NavMenuKey | null>(null);
  const [value, setValue] = useState<NavMenuKey | null>("air");

  return (
    <MpSpace direction="column" size={8} style={{ width: "100%", maxWidth: 400 }}>
      <MpNavMenu activeItem={active} onActiveItemChange={setActive}>
        <MpNavMenuItem
          name="delivery"
          label="Delivery"
          value={value}
          onChange={setValue}
          renderContent={({ select, close }) => (
            <MpSpace direction="column" size={8} style={{ width: "100%", padding: 12 }}>
              {channels.map(channel => (
                <MpButton key={channel.key} onClick={() => select(channel.key)}>
                  {channel.label}
                </MpButton>
              ))}
              <MpButton variant="outline" onClick={close}>Close without applying</MpButton>
            </MpSpace>
          )}
        />
        <MpNavMenuItem name="status" label="Status" />
      </MpNavMenu>
      <output>
        Current entry {active === "delivery" ? "Delivery" : active === "status" ? "Status" : "None"} · Delivery {value === "air" ? "Air" : "Ground"}
      </output>
    </MpSpace>
  );
}
