import { useState } from "react";
import { IconProvider } from "@maple-design/ui-react/icon";

const icons = {
  IconArrowLeft: MIconArrowLeft,
  IconArrowRight: MIconArrowRight,
  IconCheckCircle: MIconCheckCircle,
  IconInfoCircle: MIconInfoCircle,
  IconRefresh: MIconRefresh,
  IconSearch: MIconSearch,
};

export default function IconDynamicName() {
  const [iconName, setIconName] = useState("arrow-left");

  return (
    <IconProvider icons={icons}>
      <p style={{ margin: "0 0 12px" }}>
        name 是已注册图标的名称。本例提供 arrow-left、arrow-right、check-circle、info-circle、refresh、search；默认插槽存在时优先显示插槽内容。
      </p>
      <MpSpace wrap align="center" size={24}>
        <MpButton onClick={() => setIconName(value => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          切换图标
        </MpButton>
        <MpIcon name={iconName} size={32} transition={300} />
      </MpSpace>
    </IconProvider>
  );
}
