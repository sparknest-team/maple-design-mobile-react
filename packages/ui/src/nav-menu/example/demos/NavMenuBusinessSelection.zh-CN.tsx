import { useState } from "react";
import type { NavMenuKey } from "@maple-design/ui-react/nav-menu";

const channels = [
  { key: "air", label: "航空配送" },
  { key: "ground", label: "陆运配送" },
];

export default function NavMenuBusinessSelection() {
  const [active, setActive] = useState<NavMenuKey | null>(null);
  const [value, setValue] = useState<NavMenuKey | null>("air");

  return (
    <MpSpace direction="column" size={8} style={{ width: "100%", maxWidth: 400 }}>
      <MpNavMenu activeItem={active} onActiveItemChange={setActive}>
        <MpNavMenuItem
          name="delivery"
          label="配送方式"
          value={value}
          onChange={setValue}
          renderContent={({ select, close }) => (
            <MpSpace direction="column" size={8} style={{ width: "100%", padding: 12 }}>
              {channels.map(channel => (
                <MpButton key={channel.key} onClick={() => select(channel.key)}>
                  {channel.label}
                </MpButton>
              ))}
              <MpButton variant="outline" onClick={close}>关闭且不应用</MpButton>
            </MpSpace>
          )}
        />
        <MpNavMenuItem name="status" label="订单状态" />
      </MpNavMenu>
      <output>
        当前入口 {active === "delivery" ? "配送方式" : active === "status" ? "订单状态" : "无"} · 配送方式 {value === "air" ? "航空配送" : "陆运配送"}
      </output>
    </MpSpace>
  );
}
