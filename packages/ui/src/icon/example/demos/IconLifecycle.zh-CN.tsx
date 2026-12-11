import { Activity, useState } from "react";
import { IconProvider } from "@maple-design/ui-react/icon";

const icons = {
  IconArrowLeft: MIconArrowLeft,
  IconArrowRight: MIconArrowRight,
};

export default function IconLifecycle() {
  const [active, setActive] = useState(true);
  const [name, setName] = useState("arrow-left");
  const [duration, setDuration] = useState(300);

  return (
    <IconProvider icons={icons}>
      <MpSpace wrap align="center" size={12}>
        <MpButton onClick={() => setName(value => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          切换名称
        </MpButton>
        <MpButton onClick={() => setName("unregistered")}>未注册名称</MpButton>
        <MpButton onClick={() => setActive(value => !value)}>切换激活</MpButton>
        <MpButton onClick={() => setDuration(value => (value ? 0 : 300))}>切换时长 {duration}ms</MpButton>
        <Activity mode={active ? "visible" : "hidden"}>
          <MpIcon name={name} transition={duration} size={32} aria-hidden="true" />
        </Activity>
      </MpSpace>
      <p style={{ margin: "12px 0 0" }}>
        隐藏时切换名称，恢复后直接显示最新图标，不重放旧动画；未注册名称显示为空。
      </p>
    </IconProvider>
  );
}
