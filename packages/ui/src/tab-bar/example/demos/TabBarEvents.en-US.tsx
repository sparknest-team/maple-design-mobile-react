import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function TabBarEvents() {
  const [change, setChange] = useState<string | number>(0);
  const [click, setClick] = useState<string | number>(0);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="change-event" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Change Event</h4>
        <MpTabBar
          value={change}
          onChange={(value) => {
            setChange(value);
            Message.info({ content: `changed to ${value}` });
          }}
        >
          <MpTabBar.Item
            label="Home"
            renderIcon={
              <MpIcon size={22}>
                <MIconHomeFill />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="Discover"
            renderIcon={
              <MpIcon size={22}>
                <MIconSearch />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="Favorite"
            renderIcon={
              <MpIcon size={22}>
                <MIconHeartFill />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="Profile"
            renderIcon={
              <MpIcon size={22}>
                <MIconUserCircleFill />
              </MpIcon>
            }
          />
        </MpTabBar>
      </section>
      <section data-comparison-scene="click-event" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Click Event</h4>
        <MpTabBar value={click} onChange={setClick}>
          <MpTabBar.Item
            label="Home"
            onClick={(value) => Message.success({ content: `clicked ${value}` })}
            renderIcon={
              <MpIcon size={22}>
                <MIconHomeFill />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="Discover"
            onClick={(value) => Message.success({ content: `clicked ${value}` })}
            renderIcon={
              <MpIcon size={22}>
                <MIconSearch />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="Favorite"
            onClick={(value) => Message.success({ content: `clicked ${value}` })}
            renderIcon={
              <MpIcon size={22}>
                <MIconHeartFill />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="Profile"
            onClick={(value) => Message.success({ content: `clicked ${value}` })}
            renderIcon={
              <MpIcon size={22}>
                <MIconUserCircleFill />
              </MpIcon>
            }
          />
        </MpTabBar>
      </section>
    </div>
  );
}
