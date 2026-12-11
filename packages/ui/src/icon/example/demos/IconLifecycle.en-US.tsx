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
          Switch name
        </MpButton>
        <MpButton onClick={() => setName("unregistered")}>Unregistered name</MpButton>
        <MpButton onClick={() => setActive(value => !value)}>Toggle active</MpButton>
        <MpButton onClick={() => setDuration(value => (value ? 0 : 300))}>Toggle duration {duration}ms</MpButton>
        <Activity mode={active ? "visible" : "hidden"}>
          <MpIcon name={name} transition={duration} size={32} aria-hidden="true" />
        </Activity>
      </MpSpace>
      <p style={{ margin: "12px 0 0" }}>
        Hidden changes commit on reveal without replaying old animations; unregistered names render no glyph.
      </p>
    </IconProvider>
  );
}
