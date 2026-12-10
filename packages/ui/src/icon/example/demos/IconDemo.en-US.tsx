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
        name is a registered icon name. This example provides arrow-left, arrow-right, check-circle, info-circle, refresh, search; children take priority over name.
      </p>
      <MpSpace wrap align="center" size={24}>
        <MpButton onClick={() => setIconName(value => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          Change icon
        </MpButton>
        <MpIcon name={iconName} size={32} transition={300} />
      </MpSpace>
    </IconProvider>
  );
}
