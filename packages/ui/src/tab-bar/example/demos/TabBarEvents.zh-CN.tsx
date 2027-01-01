import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function TabBarEvents() {
  const [change, setChange] = useState<string | number>(0);
  const [click, setClick] = useState<string | number>(0);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="change-event" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>监听切换事件</h4>
        <MpTabBar
          value={change}
          onChange={(value) => {
            setChange(value);
            Message.info({ content: `切换到 ${value}` });
          }}
        >
          <MpTabBar.Item
            label="首页"
            renderIcon={
              <MpIcon size={22}>
                <MIconHomeFill />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="发现"
            renderIcon={
              <MpIcon size={22}>
                <MIconSearch />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="收藏"
            renderIcon={
              <MpIcon size={22}>
                <MIconHeartFill />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="我的"
            renderIcon={
              <MpIcon size={22}>
                <MIconUserCircleFill />
              </MpIcon>
            }
          />
        </MpTabBar>
      </section>
      <section data-comparison-scene="click-event" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>监听点击事件</h4>
        <MpTabBar value={click} onChange={setClick}>
          <MpTabBar.Item
            label="首页"
            onClick={(value) => Message.success({ content: `点击了 ${value}` })}
            renderIcon={
              <MpIcon size={22}>
                <MIconHomeFill />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="发现"
            onClick={(value) => Message.success({ content: `点击了 ${value}` })}
            renderIcon={
              <MpIcon size={22}>
                <MIconSearch />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="收藏"
            onClick={(value) => Message.success({ content: `点击了 ${value}` })}
            renderIcon={
              <MpIcon size={22}>
                <MIconHeartFill />
              </MpIcon>
            }
          />
          <MpTabBar.Item
            label="我的"
            onClick={(value) => Message.success({ content: `点击了 ${value}` })}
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
